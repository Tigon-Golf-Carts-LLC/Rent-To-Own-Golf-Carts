import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Phone, Filter, X, MapPin, Zap, Fuel, Shield, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import type { DmsCart, DmsStore } from "@shared/schema";
import { S3_CARTS_URL, COMING_SOON_IMAGE, APPLY_NOW_URL, PHONE_TEL } from "@shared/schema";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

const formatPrice = (price: number | null | undefined) => {
  if (!price) return "Call for Price";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(price);
};

const getCartImage = (cart: DmsCart) => {
  if (cart.imageUrls && cart.imageUrls.length > 0) {
    const img = cart.imageUrls[0];
    if (img.startsWith("http")) return img;
    return `${S3_CARTS_URL}${img}`;
  }
  return COMING_SOON_IMAGE;
};

const getCartTitle = (cart: DmsCart) => {
  const make = cart.cartType?.make || "";
  const model = cart.cartType?.model || "";
  const color = cart.cartAttributes?.cartColor || "";
  return [make, model, color].filter(Boolean).join(" ") || "Golf Cart";
};

function InventoryCartCard({ cart, slug }: { cart: DmsCart; slug?: string }) {
  const detailUrl = slug ? `/golfcart/${slug}` : `/golfcart/${cart._id}`;

  return (
    <Card className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
      <div className="relative overflow-hidden">
        <img
          src={getCartImage(cart)}
          alt={getCartTitle(cart)}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => { (e.target as HTMLImageElement).src = COMING_SOON_IMAGE; }}
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {!cart.isUsed && (
            <Badge className="bg-emerald-500 text-white text-xs font-semibold">NEW</Badge>
          )}
          {cart.isUsed && (
            <Badge className="bg-amber-500 text-white text-xs font-semibold">USED</Badge>
          )}
          {cart.isElectric && (
            <Badge className="bg-blue-500 text-white text-xs font-semibold flex items-center gap-1">
              <Zap className="w-3 h-3" /> Electric
            </Badge>
          )}
          {cart.title?.isStreetLegal && (
            <Badge className="bg-purple-500 text-white text-xs font-semibold flex items-center gap-1">
              <Shield className="w-3 h-3" /> Street Legal
            </Badge>
          )}
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">
          {getCartTitle(cart)}
        </h3>
        {cart.cartType?.year && (
          <p className="text-sm text-gray-500 mb-2">{cart.cartType.year}</p>
        )}
        <div className="flex flex-wrap gap-2 mb-3 text-xs text-gray-600">
          {cart.cartAttributes?.passengers && (
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" /> {cart.cartAttributes.passengers} Seats
            </span>
          )}
          {cart.cartAttributes?.driveTrain && (
            <span>{cart.cartAttributes.driveTrain}</span>
          )}
          {cart.cartLocation?.locationDescription && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {cart.cartLocation.locationDescription}
            </span>
          )}
        </div>
        <div className="flex justify-between items-center mb-3">
          <span className="text-2xl font-bold text-[#0e2e55]">
            {formatPrice(cart.retailPrice)}
          </span>
        </div>
        <div className="flex gap-2">
          <Link href={detailUrl} className="flex-1">
            <Button className="w-full bg-theme-orange hover:bg-orange-600 text-white font-semibold">
              View Details
            </Button>
          </Link>
          <a href={APPLY_NOW_URL} target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold">
              Apply Now
            </Button>
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

export default function NewInventoryPage() {
  const [page, setPage] = useState(0);
  const [pageSize] = useState(20);
  const [searchText, setSearchText] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [selectedMake, setSelectedMake] = useState("");
  const [selectedCondition, setSelectedCondition] = useState("");
  const [selectedPower, setSelectedPower] = useState("");
  const [selectedStore, setSelectedStore] = useState("");
  const [sortPrice, setSortPrice] = useState<string>("");
  const [showFilters, setShowFilters] = useState(false);

  const queryParams: Record<string, string> = {
    pageNumber: String(page),
    pageSize: String(pageSize),
  };
  if (searchText) queryParams.searchText = searchText;
  if (sortPrice === "asc") queryParams.priceSortASC = "true";
  if (sortPrice === "desc") queryParams.priceSortASC = "false";
  if (selectedCondition === "new") queryParams.isNew = "true";
  if (selectedCondition === "used") queryParams.isUsed = "true";
  if (selectedPower === "electric") queryParams.isElectric = "true";
  if (selectedPower === "gas") queryParams.isGas = "true";
  if (selectedMake) queryParams.makes = selectedMake;
  if (selectedStore) queryParams.storeIds = selectedStore;

  const queryString = new URLSearchParams(queryParams).toString();

  const { data: cartsData, isLoading } = useQuery<{ carts: DmsCart[]; totalCarts: number }>({
    queryKey: ["/api/dms/carts", queryString],
    queryFn: async () => {
      const res = await fetch(`/api/dms/carts?${queryString}`);
      if (!res.ok) throw new Error("Failed to fetch inventory");
      return res.json();
    },
  });

  const { data: brands } = useQuery<{ key: string; label: string }[]>({
    queryKey: ["/api/dms/brands"],
    queryFn: async () => {
      const res = await fetch("/api/dms/brands");
      if (!res.ok) throw new Error("Failed to fetch brands");
      return res.json();
    },
  });

  const { data: stores } = useQuery<DmsStore[]>({
    queryKey: ["/api/dms/stores"],
    queryFn: async () => {
      const res = await fetch("/api/dms/stores");
      if (!res.ok) throw new Error("Failed to fetch stores");
      return res.json();
    },
  });

  const { data: slugMap } = useQuery<{ slugToId: Record<string, string>; idToSlug: Record<string, string> }>({
    queryKey: ["/api/dms/slug-map"],
    queryFn: async () => {
      const res = await fetch("/api/dms/slug-map");
      if (!res.ok) throw new Error("Failed to fetch slug map");
      return res.json();
    },
  });

  const totalCarts = cartsData?.totalCarts || 0;
  const carts = cartsData?.carts || [];
  const totalPages = Math.ceil(totalCarts / pageSize);

  const handleSearch = () => {
    setSearchText(searchInput);
    setPage(0);
  };

  const clearFilters = () => {
    setSearchText("");
    setSearchInput("");
    setSelectedMake("");
    setSelectedCondition("");
    setSelectedPower("");
    setSelectedStore("");
    setSortPrice("");
    setPage(0);
  };

  const hasActiveFilters = searchText || selectedMake || selectedCondition || selectedPower || selectedStore || sortPrice;

  return (
    <>
      <SEOHead
        title="Golf Cart Inventory - New & Used | Rent To Own Golf Carts"
        description="Browse 800+ new and used golf carts from top brands. Rent-to-own with flexible monthly payments that build equity toward ownership. Serving all 50 states nationwide."
        keywords="golf cart inventory, new golf carts, used golf carts, rent to own golf carts, DENAGO, EVOLUTION, Club Car, Yamaha, EZGO, nationwide golf carts"
        canonicalUrl="https://renttoowngolfcarts.com/inventory"
        ogImage="/attached_assets/a-photograph-of-a-bright-modern-golf-car_iofSws5mRiCxoMwQwuXw4A_Yv-NWBaTQQ6ofRhClJiiIw_1753454023367.png"
        ogType="website"
      />

      <div className="min-h-screen bg-gray-50">
        <section
          className="relative py-20 px-4 bg-gradient-to-r from-theme-primary to-blue-700 text-white bg-cover bg-center bg-no-repeat"
          style={getHeroBackgroundStyle("inventory")}
        >
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Golf Cart Inventory
            </h1>
            <p className="text-lg md:text-xl mb-6 max-w-3xl mx-auto opacity-90">
              Browse {totalCarts > 0 ? `${totalCarts}+` : "our"} available golf carts from locations nationwide.
              Rent-to-own with flexible monthly payments that build equity toward ownership.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={PHONE_TEL}>
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white font-semibold">
                  <Phone className="w-5 h-5 mr-2" /> Call 1-844-844-6638
                </Button>
              </a>
              <a href={APPLY_NOW_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-semibold">
                  Apply Now
                </Button>
              </a>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow-md p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search inventory..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-10"
                />
              </div>
              <Button onClick={handleSearch} className="bg-[#0e2e55] hover:bg-[#0a1f3d] text-white">
                Search
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                {showFilters ? "Hide Filters" : "Show Filters"}
              </Button>
              {hasActiveFilters && (
                <Button variant="ghost" onClick={clearFilters} className="text-red-600 flex items-center gap-1">
                  <X className="w-4 h-4" /> Clear All
                </Button>
              )}
            </div>

            {showFilters && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-4 pt-4 border-t">
                <Select value={selectedMake} onValueChange={(v) => { setSelectedMake(v === "all" ? "" : v); setPage(0); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Brands" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Brands</SelectItem>
                    {brands?.map((b) => (
                      <SelectItem key={b.key} value={b.key}>{b.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedCondition} onValueChange={(v) => { setSelectedCondition(v === "all" ? "" : v); setPage(0); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Conditions</SelectItem>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="used">Used</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedPower} onValueChange={(v) => { setSelectedPower(v === "all" ? "" : v); setPage(0); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Power Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Power Types</SelectItem>
                    <SelectItem value="electric">Electric</SelectItem>
                    <SelectItem value="gas">Gas</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedStore} onValueChange={(v) => { setSelectedStore(v === "all" ? "" : v); setPage(0); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Locations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {stores?.map((s) => (
                      <SelectItem key={s.storeId} value={s.storeId}>
                        {s.address?.city}, {s.address?.state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={sortPrice} onValueChange={(v) => { setSortPrice(v === "none" ? "" : v); setPage(0); }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort by Price" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Default Sort</SelectItem>
                    <SelectItem value="asc">Price: Low to High</SelectItem>
                    <SelectItem value="desc">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center mb-4">
            <p className="text-gray-600">
              {totalCarts > 0 ? (
                <>Showing {page * pageSize + 1}-{Math.min((page + 1) * pageSize, totalCarts)} of {totalCarts} vehicles</>
              ) : (
                isLoading ? "Loading..." : "No vehicles found"
              )}
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="h-56 w-full" />
                  <CardContent className="p-4 space-y-3">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-8 w-1/3" />
                    <Skeleton className="h-10 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : carts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {carts.map((cart) => (
                <InventoryCartCard
                  key={cart._id}
                  cart={cart}
                  slug={slugMap?.idToSlug?.[cart._id]}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h2 className="text-2xl font-semibold text-gray-600 mb-4">No Vehicles Found</h2>
              <p className="text-gray-500 mb-6">
                No vehicles match your current filters. Try adjusting your search criteria.
              </p>
              <Button onClick={clearFilters} className="bg-theme-orange hover:bg-orange-600 text-white">
                Clear Filters
              </Button>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8">
              <Button
                variant="outline"
                onClick={() => setPage(Math.max(0, page - 1))}
                disabled={page === 0}
                className="flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </Button>
              <div className="flex items-center gap-2">
                {Array.from({ length: Math.min(totalPages, 7) }).map((_, i) => {
                  let pageNum: number;
                  if (totalPages <= 7) {
                    pageNum = i;
                  } else if (page < 3) {
                    pageNum = i;
                  } else if (page > totalPages - 4) {
                    pageNum = totalPages - 7 + i;
                  } else {
                    pageNum = page - 3 + i;
                  }
                  return (
                    <Button
                      key={pageNum}
                      variant={page === pageNum ? "default" : "outline"}
                      className={page === pageNum ? "bg-[#0e2e55] text-white" : ""}
                      size="sm"
                      onClick={() => setPage(pageNum)}
                    >
                      {pageNum + 1}
                    </Button>
                  );
                })}
              </div>
              <Button
                variant="outline"
                onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                disabled={page >= totalPages - 1}
                className="flex items-center gap-1"
              >
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          )}

          <div className="mt-12 bg-[#0e2e55] rounded-xl p-8 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Start Your Rent-to-Own Journey?
            </h2>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              Our rent-to-own program lets you build equity with every monthly payment.
              Perfect for those rebuilding credit, saving for a down payment, or needing flexible terms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={APPLY_NOW_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-semibold w-full sm:w-auto">
                  Apply Now - Get Pre-Qualified
                </Button>
              </a>
              <a href={PHONE_TEL}>
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white font-semibold w-full sm:w-auto">
                  <Phone className="w-5 h-5 mr-2" /> Call 1-844-844-6638
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
