import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Phone, ArrowLeft, Zap, Fuel, Shield, Users, MapPin, Battery, Gauge, ChevronLeft, ChevronRight } from "lucide-react";
import type { DmsCart, DmsStore } from "@shared/schema";
import { S3_CARTS_URL, COMING_SOON_IMAGE, APPLY_NOW_URL, PHONE_TEL } from "@shared/schema";

const formatPrice = (price: number | null | undefined) => {
  if (!price) return "Call for Price";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(price);
};

const getCartImages = (cart: DmsCart): string[] => {
  if (cart.imageUrls && cart.imageUrls.length > 0) {
    return cart.imageUrls.map((img) =>
      img.startsWith("http") ? img : `${S3_CARTS_URL}${img}`
    );
  }
  return [COMING_SOON_IMAGE];
};

const getCartTitle = (cart: DmsCart) => {
  const make = cart.cartType?.make || "";
  const model = cart.cartType?.model || "";
  const color = cart.cartAttributes?.cartColor || "";
  return [make, model, color].filter(Boolean).join(" ") || "Golf Cart";
};

export default function LiveCartDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { data: slugMap } = useQuery<{ slugToId: Record<string, string>; idToSlug: Record<string, string> }>({
    queryKey: ["/api/dms/slug-map"],
    queryFn: async () => {
      const res = await fetch("/api/dms/slug-map");
      if (!res.ok) throw new Error("Failed to fetch slug map");
      return res.json();
    },
  });

  const cartId = slugMap?.slugToId?.[slug || ""] || slug;

  const { data: cart, isLoading, error } = useQuery<DmsCart>({
    queryKey: ["/api/dms/cart", cartId],
    queryFn: async () => {
      const res = await fetch(`/api/dms/cart/${cartId}`);
      if (!res.ok) throw new Error("Cart not found");
      return res.json();
    },
    enabled: !!cartId,
  });

  const { data: stores } = useQuery<DmsStore[]>({
    queryKey: ["/api/dms/stores"],
    queryFn: async () => {
      const res = await fetch("/api/dms/stores");
      if (!res.ok) throw new Error("Failed to fetch stores");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Skeleton className="h-8 w-48 mb-6" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="h-96 rounded-xl" />
            <div className="space-y-4">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-12 w-1/3" />
              <Skeleton className="h-40 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !cart) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Vehicle Not Found</h1>
          <p className="text-gray-600 mb-6">The vehicle you're looking for may no longer be available.</p>
          <Link href="/live-inventory">
            <Button className="bg-[#0e2e55] hover:bg-[#0a1f3d] text-white">
              <ArrowLeft className="w-4 h-4 mr-2" /> Browse Live Inventory
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const images = getCartImages(cart);
  const title = getCartTitle(cart);
  const storeId = cart.cartLocation?.locationId || cart.cartLocation?.latestStoreId || "";
  const store = stores?.find((s) => s.storeId === storeId);
  const locationText = store
    ? `${store.address?.city}, ${store.address?.state}`
    : cart.cartLocation?.locationDescription || "Nationwide";

  const monthlyPayment = cart.retailPrice ? Math.round(cart.retailPrice / 48) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link href="/live-inventory">
          <Button variant="ghost" className="mb-4 text-[#0e2e55] hover:text-[#0a1f3d]">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Inventory
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="relative rounded-xl overflow-hidden bg-white shadow-lg">
              <img
                src={images[currentImageIndex]}
                alt={`${title} - Image ${currentImageIndex + 1}`}
                className="w-full h-[400px] md:h-[500px] object-cover"
                onError={(e) => { (e.target as HTMLImageElement).src = COMING_SOON_IMAGE; }}
              />
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((prev) => (prev + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/50 text-white text-sm px-3 py-1 rounded-full">
                    {currentImageIndex + 1} / {images.length}
                  </div>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImageIndex(i)}
                    className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      i === currentImageIndex ? "border-[#ff6100] shadow-md" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${i + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = COMING_SOON_IMAGE; }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              {!cart.isUsed && <Badge className="bg-emerald-500 text-white">NEW</Badge>}
              {cart.isUsed && <Badge className="bg-amber-500 text-white">USED</Badge>}
              {cart.isElectric && (
                <Badge className="bg-blue-500 text-white flex items-center gap-1">
                  <Zap className="w-3 h-3" /> Electric
                </Badge>
              )}
              {!cart.isElectric && cart.engine && (
                <Badge className="bg-gray-600 text-white flex items-center gap-1">
                  <Fuel className="w-3 h-3" /> Gas
                </Badge>
              )}
              {cart.title?.isStreetLegal && (
                <Badge className="bg-purple-500 text-white flex items-center gap-1">
                  <Shield className="w-3 h-3" /> Street Legal
                </Badge>
              )}
              {cart.cartAttributes?.isLifted && (
                <Badge className="bg-orange-500 text-white">Lifted</Badge>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{title}</h1>
            {cart.cartType?.year && (
              <p className="text-lg text-gray-500 mb-4">{cart.cartType.year} Model Year</p>
            )}

            <div className="flex items-center gap-2 text-gray-600 mb-4">
              <MapPin className="w-5 h-5 text-[#ff6100]" />
              <span className="text-lg">{locationText}</span>
            </div>

            <div className="bg-[#0e2e55] rounded-xl p-6 mb-6 text-white">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <p className="text-sm opacity-80">Rent-to-Own Price</p>
                  <p className="text-4xl font-bold">{formatPrice(cart.retailPrice)}</p>
                </div>
                {monthlyPayment && (
                  <div className="text-right">
                    <p className="text-sm opacity-80">Est. Monthly Payment</p>
                    <p className="text-2xl font-bold">${monthlyPayment}/mo</p>
                    <p className="text-xs opacity-70">48 months</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <a href={APPLY_NOW_URL} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button size="lg" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-lg">
                  Apply Now - Rent to Own
                </Button>
              </a>
              <a href={PHONE_TEL} className="flex-1">
                <Button size="lg" className="w-full bg-theme-orange hover:bg-orange-600 text-white font-bold text-lg">
                  <Phone className="w-5 h-5 mr-2" /> Call 1-844-844-6638
                </Button>
              </a>
            </div>

            <Card className="mb-6">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Specifications</h2>
                <div className="grid grid-cols-2 gap-4">
                  {cart.cartAttributes?.passengers && (
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#0e2e55]" />
                      <div>
                        <p className="text-xs text-gray-500">Passengers</p>
                        <p className="font-semibold">{cart.cartAttributes.passengers}</p>
                      </div>
                    </div>
                  )}
                  {cart.cartAttributes?.driveTrain && (
                    <div className="flex items-center gap-2">
                      <Gauge className="w-5 h-5 text-[#0e2e55]" />
                      <div>
                        <p className="text-xs text-gray-500">Drive Train</p>
                        <p className="font-semibold">{cart.cartAttributes.driveTrain}</p>
                      </div>
                    </div>
                  )}
                  {cart.cartAttributes?.cartColor && (
                    <div>
                      <p className="text-xs text-gray-500">Color</p>
                      <p className="font-semibold">{cart.cartAttributes.cartColor}</p>
                    </div>
                  )}
                  {cart.cartAttributes?.seatColor && (
                    <div>
                      <p className="text-xs text-gray-500">Seat Color</p>
                      <p className="font-semibold">{cart.cartAttributes.seatColor}</p>
                    </div>
                  )}
                  {cart.cartAttributes?.tireType && (
                    <div>
                      <p className="text-xs text-gray-500">Tire Type</p>
                      <p className="font-semibold">{cart.cartAttributes.tireType}</p>
                    </div>
                  )}
                  {cart.cartAttributes?.tireRimSize && (
                    <div>
                      <p className="text-xs text-gray-500">Tire/Rim Size</p>
                      <p className="font-semibold">{cart.cartAttributes.tireRimSize}"</p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  {cart.cartAttributes?.hasSoundSystem && (
                    <Badge variant="outline" className="justify-center py-2">Sound System</Badge>
                  )}
                  {cart.cartAttributes?.hasHitch && (
                    <Badge variant="outline" className="justify-center py-2">Hitch Included</Badge>
                  )}
                  {cart.cartAttributes?.hasExtendedTop && (
                    <Badge variant="outline" className="justify-center py-2">Extended Top</Badge>
                  )}
                  {cart.cartAttributes?.isLifted && (
                    <Badge variant="outline" className="justify-center py-2">Lifted</Badge>
                  )}
                </div>
              </CardContent>
            </Card>

            {cart.battery && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Battery className="w-5 h-5 text-[#0e2e55]" /> Battery Information
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    {cart.battery.brand && (
                      <div>
                        <p className="text-xs text-gray-500">Brand</p>
                        <p className="font-semibold">{cart.battery.brand}</p>
                      </div>
                    )}
                    {cart.battery.type && (
                      <div>
                        <p className="text-xs text-gray-500">Type</p>
                        <p className="font-semibold">{cart.battery.type}</p>
                      </div>
                    )}
                    {cart.battery.ampHours && (
                      <div>
                        <p className="text-xs text-gray-500">Amp Hours</p>
                        <p className="font-semibold">{cart.battery.ampHours} Ah</p>
                      </div>
                    )}
                    {cart.battery.batteryVoltage && (
                      <div>
                        <p className="text-xs text-gray-500">Battery Voltage</p>
                        <p className="font-semibold">{cart.battery.batteryVoltage}V</p>
                      </div>
                    )}
                    {cart.battery.packVoltage && (
                      <div>
                        <p className="text-xs text-gray-500">Pack Voltage</p>
                        <p className="font-semibold">{cart.battery.packVoltage}V</p>
                      </div>
                    )}
                    {cart.battery.warrantyLength && (
                      <div>
                        <p className="text-xs text-gray-500">Battery Warranty</p>
                        <p className="font-semibold">{cart.battery.warrantyLength}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {cart.engine && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Engine Information</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {cart.engine.make && (
                      <div>
                        <p className="text-xs text-gray-500">Engine Make</p>
                        <p className="font-semibold">{cart.engine.make}</p>
                      </div>
                    )}
                    {cart.engine.horsepower && (
                      <div>
                        <p className="text-xs text-gray-500">Horsepower</p>
                        <p className="font-semibold">{cart.engine.horsepower} HP</p>
                      </div>
                    )}
                    {cart.engine.stroke && (
                      <div>
                        <p className="text-xs text-gray-500">Stroke</p>
                        <p className="font-semibold">{cart.engine.stroke}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {cart.warrantyLength && (
              <Card className="mb-6">
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Warranty</h2>
                  <p className="text-lg font-semibold text-[#0e2e55]">{cart.warrantyLength}</p>
                </CardContent>
              </Card>
            )}

            <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-2">Rent-to-Own This Golf Cart</h3>
              <p className="opacity-90 mb-4">
                Build equity with every monthly payment. Our rent-to-own program is perfect for
                those rebuilding credit, saving for a down payment, or needing flexible terms.
              </p>
              <ul className="space-y-2 mb-4 text-sm">
                <li>Upfront option fee to lock in your purchase price</li>
                <li>Monthly payments with a portion going to rent credits</li>
                <li>Build your down payment while you drive</li>
                <li>Available nationwide - all 50 states</li>
              </ul>
              <a href={APPLY_NOW_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="w-full bg-white text-green-700 hover:bg-gray-100 font-bold">
                  Apply Now - Get Pre-Qualified
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
