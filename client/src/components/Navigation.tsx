import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ALL_50_STATES } from "@/data/all50States";

export default function Navigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/inventory", label: "Inventory" },
    { path: "/live-inventory", label: "Live Inventory" },
    { path: "/rentals", label: "Rentals" },
    { path: "/services", label: "Services" },
    { path: "/showroom", label: "Showroom" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location === "/";
    return location.startsWith(path);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-32">
          <div className="flex items-center space-x-3">
            <Link href="/">
              <div className="rounded-lg cursor-pointer">
                <img 
                  src="/attached_assets/RENT_TO_OWN_GOLF_CART_SITE_NAV_1767728883812.png" 
                  alt="Rent To Own Golf Carts Logo" 
                  className="h-56 w-56 object-contain"
                />
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-baseline space-x-6">
              {navItems.filter(item => item.path !== "/").map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.path)
                      ? "text-gray-900 font-semibold"
                      : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* States Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                  All States
                  <ChevronDown className="ml-1 h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="max-h-96 overflow-y-auto">
                  {ALL_50_STATES.map((state) => (
                    <DropdownMenuItem key={state.slug} asChild>
                      <Link href={`/${state.slug}-golf-carts`} className="w-full">
                        {state.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              
              {/* About Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                  About
                  <ChevronDown className="ml-1 h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/about" className="w-full">
                      About Us
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/financing" className="w-full">
                      Financing
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/eco-impact" className="w-full">
                      Eco-Impact Calculator
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/contact" className="w-full">
                      Contact
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex items-center space-x-4">
              <a href="https://app.hci.net/appxpress/qualify/rto?n=1&d=1342" target="_blank" rel="noopener noreferrer">
                <Button className="bg-theme-orange hover:bg-orange-600 text-white px-4 py-2 text-sm font-medium" data-testid="button-apply-nav">
                  APPLY NOW
                </Button>
              </a>
              <a href="tel:1-844-844-6638">
                <Button variant="outline" className="border-theme-primary text-theme-primary hover:bg-theme-primary hover:text-white px-4 py-2 text-sm font-medium">
                  Call 1-844-844-6638
                </Button>
              </a>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`px-3 py-2 text-base font-medium transition-colors ${
                        isActive(item.path)
                          ? "text-gray-900 font-semibold"
                          : "text-gray-700 hover:text-gray-900"
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                  
                  {/* Mobile All States Section */}
                  <div className="border-t pt-4">
                    <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      All States
                    </div>
                    <div className="max-h-40 overflow-y-auto">
                      <Link
                        href="/maine-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Maine
                      </Link>
                      <Link
                        href="/new-hampshire-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        New Hampshire
                      </Link>
                      <Link
                        href="/massachusetts-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Massachusetts
                      </Link>
                      <Link
                        href="/rhode-island-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Rhode Island
                      </Link>
                      <Link
                        href="/connecticut-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Connecticut
                      </Link>
                      <Link
                        href="/new-york-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        New York
                      </Link>
                      <Link
                        href="/new-jersey-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        New Jersey
                      </Link>
                      <Link
                        href="/delaware-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Delaware
                      </Link>
                      <Link
                        href="/maryland-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Maryland
                      </Link>
                      <Link
                        href="/virginia-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Virginia
                      </Link>
                      <Link
                        href="/north-carolina-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        North Carolina
                      </Link>
                      <Link
                        href="/south-carolina-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        South Carolina
                      </Link>
                      <Link
                        href="/georgia-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Georgia
                      </Link>
                      <Link
                        href="/florida-golf-carts"
                        className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Florida
                      </Link>
                    </div>
                  </div>
                  
                  {/* Mobile About Section */}
                  <div className="border-t pt-4">
                    <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      About
                    </div>
                    <Link
                      href="/about"
                      className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      About Us
                    </Link>
                    <Link
                      href="/financing"
                      className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Financing
                    </Link>
                    <Link
                      href="/eco-impact"
                      className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Eco-Impact Calculator
                    </Link>
                    <Link
                      href="/contact"
                      className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Contact
                    </Link>
                  </div>
                  
                  <div className="border-t pt-4 mt-4 space-y-3">
                    <a href="https://app.hci.net/appxpress/qualify/rto?n=1&d=1342" target="_blank" rel="noopener noreferrer">
                      <Button className="bg-theme-orange hover:bg-orange-600 text-white w-full" data-testid="button-apply-mobile">
                        APPLY NOW
                      </Button>
                    </a>
                    <a href="tel:1-844-844-6638">
                      <Button variant="outline" className="border-theme-primary text-theme-primary hover:bg-theme-primary hover:text-white w-full mt-2">
                        Call 1-844-844-6638
                      </Button>
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}