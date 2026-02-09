import type { DmsCart, DmsStore, DmsCartModel, DmsCartColor } from "@shared/schema";

const DMS_BASE_URL = "https://api.tigondms.com/wp-website";

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

const cache = new Map<string, CacheEntry<any>>();

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > entry.ttl) {
    cache.delete(key);
    return null;
  }
  return entry.data as T;
}

function setCache<T>(key: string, data: T, ttl: number): void {
  cache.set(key, { data, timestamp: Date.now(), ttl });
}

export function clearAllCaches(): void {
  cache.clear();
  console.log(`[DMS] All caches cleared at ${new Date().toISOString()}`);
}

const CACHE_TTL = {
  carts: 2 * 60 * 1000,
  stores: 60 * 60 * 1000,
  cartDetail: 5 * 60 * 1000,
  models: 10 * 60 * 1000,
  colors: 10 * 60 * 1000,
  brands: 10 * 60 * 1000,
  slugMap: 2 * 60 * 1000,
};

export async function fetchCarts(params: {
  pageNumber?: number;
  pageSize?: number;
  searchText?: string;
  priceSortASC?: boolean;
  isNew?: boolean;
  isUsed?: boolean;
  isElectric?: boolean;
  isGas?: boolean;
  isStreetLegal?: boolean;
  isLifted?: boolean;
  makes?: string[];
  models?: string[];
  colors?: string[];
  seats?: string[];
  driveTrain?: string[];
  storeIds?: string[];
}): Promise<{ carts: DmsCart[]; totalCarts: number }> {
  const cacheKey = `carts:${JSON.stringify(params)}`;
  const cached = getCached<{ carts: DmsCart[]; totalCarts: number }>(cacheKey);
  if (cached) return cached;

  const body: any = {
    pageNumber: params.pageNumber ?? 0,
    pageSize: params.pageSize ?? 20,
  };

  if (params.searchText) body.searchText = params.searchText;
  if (params.priceSortASC !== undefined) body.priceSortASC = params.priceSortASC;
  if (params.isNew !== undefined) body.isNew = params.isNew;
  if (params.isUsed !== undefined) body.isUsed = params.isUsed;
  if (params.isElectric !== undefined) body.isElectric = params.isElectric;
  if (params.isGas !== undefined) body.isGas = params.isGas;
  if (params.isStreetLegal !== undefined) body.isStreetLegal = params.isStreetLegal;
  if (params.isLifted !== undefined) body.isLifted = params.isLifted;
  if (params.makes?.length) body.makes = params.makes;
  if (params.models?.length) body.models = params.models;
  if (params.colors?.length) body.colors = params.colors;
  if (params.seats?.length) body.seats = params.seats;
  if (params.driveTrain?.length) body.driveTrain = params.driveTrain;
  if (params.storeIds?.length) body.storeIds = params.storeIds;

  const res = await fetch(`${DMS_BASE_URL}/get-carts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`DMS API error: ${res.status}`);
  const data = await res.json();
  const result = { carts: data.carts || [], totalCarts: data.totalCarts || 0 };
  setCache(cacheKey, result, CACHE_TTL.carts);
  return result;
}

export async function fetchCartById(cartId: string): Promise<DmsCart | null> {
  const cacheKey = `cart:${cartId}`;
  const cached = getCached<DmsCart>(cacheKey);
  if (cached) return cached;

  const res = await fetch(`${DMS_BASE_URL}/get-cart-by-id`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ cartId }),
  });

  if (!res.ok) return null;
  const data = await res.json();
  if (data) setCache(cacheKey, data, CACHE_TTL.cartDetail);
  return data;
}

export async function fetchStores(): Promise<DmsStore[]> {
  const cacheKey = "stores";
  const cached = getCached<DmsStore[]>(cacheKey);
  if (cached) return cached;

  const res = await fetch(`${DMS_BASE_URL}/tigon-stores`);
  if (!res.ok) throw new Error(`DMS API error: ${res.status}`);
  const data = await res.json();
  setCache(cacheKey, data, CACHE_TTL.stores);
  return data;
}

export async function fetchCartModels(makeKeys: string[]): Promise<DmsCartModel[]> {
  const cacheKey = `models:${makeKeys.join(",")}`;
  const cached = getCached<DmsCartModel[]>(cacheKey);
  if (cached) return cached;

  const res = await fetch(`${DMS_BASE_URL}/get-cart-models`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ makeKeys }),
  });

  if (!res.ok) throw new Error(`DMS API error: ${res.status}`);
  const data = await res.json();
  setCache(cacheKey, data, CACHE_TTL.models);
  return data;
}

export async function fetchCartColors(makeKeys: string[]): Promise<DmsCartColor[]> {
  const cacheKey = `colors:${makeKeys.join(",")}`;
  const cached = getCached<DmsCartColor[]>(cacheKey);
  if (cached) return cached;

  const res = await fetch(`${DMS_BASE_URL}/get-cart-colors`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ makeKeys }),
  });

  if (!res.ok) throw new Error(`DMS API error: ${res.status}`);
  const data = await res.json();
  setCache(cacheKey, data, CACHE_TTL.colors);
  return data;
}

export async function fetchBrands(): Promise<{ key: string; label: string }[]> {
  const cacheKey = "brands";
  const cached = getCached<{ key: string; label: string }[]>(cacheKey);
  if (cached) return cached;

  const { carts } = await fetchCarts({ pageNumber: 0, pageSize: 500 });
  const makeSet = new Map<string, string>();
  carts.forEach((cart) => {
    const make = cart.cartType?.make;
    if (make) {
      const key = make.toLowerCase().replace(/[^a-z0-9]+/g, "_");
      makeSet.set(key, make);
    }
  });

  const brands = Array.from(makeSet.entries()).map(([key, label]) => ({ key, label }));
  setCache(cacheKey, brands, CACHE_TTL.brands);
  return brands;
}

const toSlugPart = (str: string): string => {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

export async function buildSlugMap(): Promise<{
  slugToId: Record<string, string>;
  idToSlug: Record<string, string>;
}> {
  const cacheKey = "slugMap";
  const cached = getCached<{ slugToId: Record<string, string>; idToSlug: Record<string, string> }>(cacheKey);
  if (cached) return cached;

  const [{ carts }, stores] = await Promise.all([
    fetchCarts({ pageNumber: 0, pageSize: 1000 }),
    fetchStores(),
  ]);

  const storeMap = new Map<string, DmsStore>();
  stores.forEach((store) => {
    storeMap.set(store.storeId, store);
  });

  const slugToId: Record<string, string> = {};
  const idToSlug: Record<string, string> = {};
  const slugCount = new Map<string, number>();

  carts.forEach((cart) => {
    const make = cart.cartType?.make || "unknown";
    const model = cart.cartType?.model || "cart";
    const color = cart.cartAttributes?.cartColor || "standard";
    const storeId = cart.cartLocation?.locationId || cart.cartLocation?.latestStoreId || "";
    const store = storeMap.get(storeId);
    const city = store?.address?.city || "nationwide";
    const state = store?.address?.state || "us";
    const country = store?.address?.country || "usa";

    let baseSlug = [make, model, color, city, state, country].map(toSlugPart).join("-");

    if (!baseSlug || baseSlug === "-----") {
      baseSlug = `cart-${cart._id}`;
    }

    let finalSlug = baseSlug;
    const count = slugCount.get(baseSlug) || 0;
    if (count > 0) {
      finalSlug = `${baseSlug}-${String(count).padStart(2, "0")}`;
    }
    slugCount.set(baseSlug, count + 1);

    slugToId[finalSlug] = cart._id;
    idToSlug[cart._id] = finalSlug;
  });

  const result = { slugToId, idToSlug };
  setCache(cacheKey, result, CACHE_TTL.slugMap);
  return result;
}

export function setupScheduledRefresh(): void {
  const refreshAtEST = () => {
    const now = new Date();
    const estOffset = -5;
    const utcHour = now.getUTCHours();
    const estHour = (utcHour + estOffset + 24) % 24;

    let hoursUntilTarget: number;
    if (estHour < 22) {
      hoursUntilTarget = 22 - estHour;
    } else if (estHour === 22 && now.getUTCMinutes() === 0 && now.getUTCSeconds() === 0) {
      hoursUntilTarget = 0;
    } else {
      hoursUntilTarget = 24 - estHour + 22;
    }

    const targetTime = new Date(now.getTime() + hoursUntilTarget * 60 * 60 * 1000);
    targetTime.setUTCMinutes(0, 0, 0);

    const msUntilTarget = targetTime.getTime() - now.getTime();
    const adjustedMs = msUntilTarget <= 0 ? 24 * 60 * 60 * 1000 : msUntilTarget;

    console.log(`[DMS] Next scheduled refresh in ${(adjustedMs / 1000 / 60 / 60).toFixed(1)} hours`);

    setTimeout(async () => {
      console.log(`[DMS] Running scheduled 10 PM EST cache refresh...`);
      clearAllCaches();
      try {
        await Promise.all([
          fetchCarts({ pageNumber: 0, pageSize: 20 }),
          fetchStores(),
          fetchBrands(),
          buildSlugMap(),
        ]);
        console.log(`[DMS] Scheduled refresh completed successfully`);
      } catch (err) {
        console.error(`[DMS] Scheduled refresh failed:`, err);
      }
      refreshAtEST();
    }, adjustedMs);
  };

  refreshAtEST();
}
