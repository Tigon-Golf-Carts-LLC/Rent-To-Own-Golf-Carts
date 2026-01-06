import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, DollarSign, Clock, Shield, FileText, Phone, Users, TrendingUp } from "lucide-react";
import EnhancedSEOHead, { createPageSEOConfig } from "@/components/EnhancedSEOHead";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

export default function ApplyPage() {
  const benefits = [
    {
      icon: CheckCircle,
      title: "No Perfect Credit Required",
      description: "Our rent-to-own program is designed for those with less-than-perfect credit. We work with you to make ownership possible."
    },
    {
      icon: DollarSign,
      title: "Build Equity With Every Payment",
      description: "Unlike traditional rentals, a portion of every monthly payment goes toward your eventual down payment."
    },
    {
      icon: Clock,
      title: "Flexible Terms",
      description: "Choose the payment schedule that works for your budget. We offer terms that fit your financial situation."
    },
    {
      icon: Shield,
      title: "Locked-In Purchase Price",
      description: "Your purchase price is locked in from day one. No surprises or price increases during your rent-to-own period."
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Complete Application",
      description: "Fill out our simple online application. It only takes a few minutes and won't affect your credit score."
    },
    {
      number: "2",
      title: "Get Approved",
      description: "Our team reviews your application quickly. Most applicants receive a decision within 24-48 hours."
    },
    {
      number: "3",
      title: "Choose Your Cart",
      description: "Browse our inventory of premium Evolution and Denago golf carts and select the perfect one for you."
    },
    {
      number: "4",
      title: "Start Building Equity",
      description: "Begin your rent-to-own journey. Every payment brings you closer to full ownership."
    }
  ];

  const qualifications = [
    "Must be 18 years or older",
    "Valid government-issued ID",
    "Proof of income or employment",
    "No bankruptcy in the last 12 months",
    "Valid checking account"
  ];

  return (
    <div className="min-h-screen">
      <EnhancedSEOHead config={createPageSEOConfig.financing()} />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-theme-primary via-blue-800 to-theme-primary text-white py-20 px-4 bg-cover bg-center bg-no-repeat" style={getHeroBackgroundStyle("financing")}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-theme-orange text-white mb-4 text-sm">Nationwide Program</Badge>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Apply for Rent-To-Own Golf Cart Program
              </h1>
              <p className="text-xl mb-8 text-gray-100">
                Ready to own a premium golf cart? Our rent-to-own program makes it possible for everyone, 
                regardless of credit history. Build equity with every payment and work toward ownership 
                at your own pace.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://app.hci.net/appxpress/qualify/rto?n=1&d=1342" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white w-full sm:w-auto text-lg px-8 py-6" data-testid="button-apply-hero">
                    Apply Now - Get Started
                  </Button>
                </a>
                <a href="tel:1-844-844-6638">
                  <Button size="lg" variant="outline" className="text-gray-900 bg-white border-white hover:bg-gray-100 hover:text-gray-900 w-full sm:w-auto" data-testid="button-call-hero">
                    Call Now 1-844-844-6638
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative">
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-2xl text-white text-center">Quick Pre-Qualification</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center text-white/90">
                    <p className="mb-4">See if you qualify in minutes!</p>
                    <ul className="text-left space-y-2 mb-6">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-theme-orange" />
                        <span>No impact on credit score</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-theme-orange" />
                        <span>Fast approval process</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-theme-orange" />
                        <span>All credit types welcome</span>
                      </li>
                    </ul>
                  </div>
                  <a href="https://app.hci.net/appxpress/qualify/rto?n=1&d=1342" target="_blank" rel="noopener noreferrer" className="block">
                    <Button className="w-full bg-theme-orange hover:bg-orange-600 text-white text-lg py-6" data-testid="button-apply-card">
                      Start Your Application
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            Why Choose Our Rent-To-Own Program?
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Our program is designed to help you achieve golf cart ownership, 
            no matter your current financial situation.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="bg-theme-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              How The Rent-To-Own Process Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Getting started is easy. Follow these simple steps to begin your journey toward golf cart ownership.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-theme-orange text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-center mb-3 text-gray-900">{step.title}</h3>
                <p className="text-gray-600 text-center">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="https://app.hci.net/appxpress/qualify/rto?n=1&d=1342" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white text-lg px-10 py-6" data-testid="button-apply-steps">
                Start Your Application Now
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Who Qualifies Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">
                Who Qualifies for Rent-To-Own?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Our program is designed for real people with real financial situations. 
                Whether you're building credit, saving for a larger purchase, or have 
                inconsistent income, we're here to help.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="bg-theme-orange p-2 rounded-full">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">People with Bad Credit</h3>
                    <p className="text-gray-600">Traditional financing turned you down? We work with all credit types.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-theme-orange p-2 rounded-full">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Those Building Credit</h3>
                    <p className="text-gray-600">Build equity while potentially improving your credit profile.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-theme-orange p-2 rounded-full">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Self-Employed & Gig Workers</h3>
                    <p className="text-gray-600">Inconsistent income? Our flexible program works with your situation.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <Card className="shadow-lg">
                <CardHeader className="bg-theme-primary text-white rounded-t-lg">
                  <CardTitle className="text-2xl text-center">Basic Requirements</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-4">
                    {qualifications.map((qual, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{qual}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <a href="https://app.hci.net/appxpress/qualify/rto?n=1&d=1342" target="_blank" rel="noopener noreferrer">
                      <Button className="w-full bg-theme-orange hover:bg-orange-600 text-white text-lg py-6" data-testid="button-apply-qualifications">
                        Check If You Qualify
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Program Details Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Program Details
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understand how our rent-to-own program helps you build toward ownership.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-theme-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <CardTitle>Upfront Option Fee</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  A small upfront option fee secures your right to purchase the golf cart 
                  at the locked-in price. This fee demonstrates your commitment to the program.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-theme-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <CardTitle>Monthly Rent Credits</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Every monthly payment includes a rent credit that accumulates toward 
                  your eventual down payment. Watch your equity grow with each payment.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-theme-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <CardTitle>Locked Purchase Price</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Your purchase price is set from day one and won't change. When you're 
                  ready to buy, you know exactly what you'll pay.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-theme-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Start Your Rent-To-Own Journey?
          </h2>
          <p className="text-xl mb-8 text-gray-100">
            Apply today and take the first step toward owning your dream golf cart. 
            Our team is ready to help you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://app.hci.net/appxpress/qualify/rto?n=1&d=1342" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white text-lg px-10 py-6" data-testid="button-apply-cta">
                Apply Now - It's Free
              </Button>
            </a>
            <a href="tel:1-844-844-6638">
              <Button size="lg" className="bg-white text-theme-primary hover:bg-gray-100 text-lg px-10 py-6" data-testid="button-call-cta">
                Call 1-844-844-6638
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <Card>
              <CardHeader>
                <Phone className="w-12 h-12 text-theme-orange mx-auto mb-4" />
                <CardTitle>Questions? Call Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-theme-orange mb-2">1-844-844-6638</p>
                <p className="text-gray-600">Available 7 days a week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="w-12 h-12 text-theme-orange mx-auto mb-4" />
                <CardTitle>Apply Online</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">Quick and easy application</p>
                <a href="https://app.hci.net/appxpress/qualify/rto?n=1&d=1342" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-theme-orange hover:bg-orange-600 text-white" data-testid="button-apply-contact">
                    Start Application
                  </Button>
                </a>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CheckCircle className="w-12 h-12 text-theme-orange mx-auto mb-4" />
                <CardTitle>Nationwide Service</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Serving all 50 states with premium golf carts and flexible rent-to-own programs</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
