import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import EnhancedSEOHead, { createPageSEOConfig } from "@/components/EnhancedSEOHead";
import { Check, Phone, Users, Car, DollarSign, Shield, Clock, Home, CreditCard, TrendingUp } from "lucide-react";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

export default function RentalsPage() {
  const rentToOwnBenefits = [
    "Build equity with every monthly payment",
    "Locked-in purchase price from day one",
    "Portion of rent goes toward down payment",
    "No credit check required",
    "Flexible terms for all situations",
    "Serving all 50 states nationwide"
  ];

  const whoIsItFor = [
    {
      icon: <CreditCard className="w-12 h-12 text-theme-orange" />,
      title: "Building Credit",
      description: "Perfect for those working to improve their credit score while enjoying a quality golf cart"
    },
    {
      icon: <DollarSign className="w-12 h-12 text-theme-orange" />,
      title: "Saving for Down Payment",
      description: "Build your down payment through rent credits while using the cart"
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-theme-orange" />,
      title: "Inconsistent Income",
      description: "Flexible programs designed for seasonal workers or variable income situations"
    }
  ];

  const fourSeaterPrograms = [
    {
      title: "12-Month Program",
      description: "Shorter term for faster ownership",
      monthlyPayment: 450,
      optionFee: 1500,
      rentCredit: "40%",
      lockedPrice: 12500,
      badge: "FAST TRACK",
      popular: false
    },
    {
      title: "24-Month Program",
      description: "Our most popular program",
      monthlyPayment: 350,
      optionFee: 1200,
      rentCredit: "35%",
      lockedPrice: 12500,
      badge: "MOST POPULAR",
      popular: true
    },
    {
      title: "36-Month Program",
      description: "Lower monthly payments",
      monthlyPayment: 275,
      optionFee: 1000,
      rentCredit: "30%",
      lockedPrice: 12500,
      badge: "BUDGET FRIENDLY",
      popular: false
    }
  ];

  const sixSeaterPrograms = [
    {
      title: "12-Month Program",
      description: "Shorter term for faster ownership",
      monthlyPayment: 550,
      optionFee: 2000,
      rentCredit: "40%",
      lockedPrice: 16500,
      badge: "FAST TRACK",
      popular: false
    },
    {
      title: "24-Month Program",
      description: "Our most popular program",
      monthlyPayment: 425,
      optionFee: 1500,
      rentCredit: "35%",
      lockedPrice: 16500,
      badge: "MOST POPULAR",
      popular: true
    },
    {
      title: "36-Month Program",
      description: "Lower monthly payments",
      monthlyPayment: 350,
      optionFee: 1200,
      rentCredit: "30%",
      lockedPrice: 16500,
      badge: "BUDGET FRIENDLY",
      popular: false
    }
  ];

  const ProgramSection = ({ title, icon, programs, subtitle }: { title: string; icon: any; programs: any[]; subtitle: string }) => (
    <section className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            {icon}
            <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
          </div>
          <p className="text-gray-600">{subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card key={index} className={`relative ${program.popular ? 'border-2 border-theme-orange shadow-xl' : ''}`} data-testid={`card-program-${index}`}>
              {program.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-theme-orange text-white px-4 py-1">
                    {program.badge}
                  </Badge>
                </div>
              )}
              <CardHeader className="text-center pt-8">
                {!program.popular && (
                  <Badge className="bg-theme-primary text-white w-fit mx-auto mb-2">
                    {program.badge}
                  </Badge>
                )}
                <CardTitle className="text-2xl">{program.title}</CardTitle>
                <p className="text-gray-600">{program.description}</p>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-6">
                  <div className="text-4xl font-bold text-theme-primary mb-1">
                    ${program.monthlyPayment}
                  </div>
                  <div className="text-gray-600">per month</div>
                </div>

                <div className="space-y-3 text-left mb-6">
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Option Fee: ${program.optionFee.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-sm">{program.rentCredit} of rent goes to credits</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Locked price: ${program.lockedPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-sm">No credit check required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Street legal certified</span>
                  </div>
                </div>

                <a href="tel:1-844-844-6638">
                  <Button className={`w-full ${program.popular ? 'bg-theme-orange hover:bg-orange-600' : 'bg-theme-primary hover:bg-blue-800'} text-white`} data-testid={`button-call-program-${index}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    GET STARTED TODAY
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <>
      <EnhancedSEOHead config={createPageSEOConfig.rentals()} />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="relative py-20 px-4 bg-gradient-to-r from-theme-primary to-blue-700 text-white bg-cover bg-center bg-no-repeat" style={getHeroBackgroundStyle("rentals")}>
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6" data-testid="text-page-title">
              Rent To Own Golf Carts
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Build equity with every payment. Our rent-to-own programs help you own a premium electric golf cart while working on your credit, saving for a down payment, or managing variable income. Serving all 50 states.
            </p>
            <a href="tel:1-844-844-6638">
              <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white" data-testid="button-hero-call">
                Call 1-844-844-6638
              </Button>
            </a>
          </div>
        </section>

        {/* How Rent-to-Own Works Section */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                How Our Rent-to-Own Program Works
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A smarter path to golf cart ownership designed for your financial situation
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-theme-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">1</div>
                <h3 className="font-bold text-lg mb-2">Pay Option Fee</h3>
                <p className="text-gray-600 text-sm">A one-time upfront fee that secures your locked-in purchase price</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-theme-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">2</div>
                <h3 className="font-bold text-lg mb-2">Monthly Payments</h3>
                <p className="text-gray-600 text-sm">A portion of each payment goes toward rent credits (your down payment savings)</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-theme-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">3</div>
                <h3 className="font-bold text-lg mb-2">Build Equity</h3>
                <p className="text-gray-600 text-sm">Watch your rent credits grow while enjoying your golf cart</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-theme-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">4</div>
                <h3 className="font-bold text-lg mb-2">Own It!</h3>
                <p className="text-gray-600 text-sm">Apply your rent credits toward the locked-in purchase price and own your cart</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Rent-to-Own Section */}
        <section className="py-16 px-4 bg-gray-100">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-8 text-gray-900">
                Why Choose Rent-to-Own?
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              {rentToOwnBenefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who Is This For Section */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Who Is This Program For?
              </h2>
              <p className="text-xl text-gray-600">
                Our rent-to-own programs are designed for real-life situations
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {whoIsItFor.map((item, index) => (
                <Card key={index} className="text-center p-6" data-testid={`card-who-${index}`}>
                  <div className="mb-4 flex justify-center">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Seater Programs */}
        <ProgramSection 
          title="4 Seater Rent-to-Own Programs"
          icon={<Users className="w-8 h-8 text-blue-600" />}
          programs={fourSeaterPrograms}
          subtitle="Premium 4-passenger golf carts with flexible ownership paths"
        />

        {/* 6 Seater Programs */}
        <ProgramSection 
          title="6 Seater Rent-to-Own Programs"
          icon={<Users className="w-8 h-8 text-blue-600" />}
          programs={sixSeaterPrograms}
          subtitle="Premium 6-passenger golf carts for the whole family"
        />

        {/* Need Help Section */}
        <section className="py-16 px-4 bg-theme-primary text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Start Your Path to Ownership?
            </h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto opacity-90">
              Our friendly team is here to help you find the perfect rent-to-own program for your situation. We serve all 50 states and have programs designed for every financial situation.
            </p>
            <a href="tel:1-844-844-6638">
              <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white" data-testid="button-help-call">
                Call Now 1-844-844-6638
              </Button>
            </a>
          </div>
        </section>

        {/* Footer Disclaimer */}
        <section className="py-8 px-4 bg-gray-100">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-sm text-gray-500">
              * All prices and terms subject to availability and approval. Option fees and monthly payments may vary based on cart model and term length.<br />
              Rent credits accumulate monthly and can be applied toward the locked-in purchase price at any time during the program term.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
