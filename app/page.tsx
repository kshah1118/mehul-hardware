import Link from "next/link"
import { ArrowRight, CheckCircle, Mail, MapPin, Phone } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Hero from "@/components/sections/hero"
import Categories from "@/components/sections/categories"
import WhyChooseUs from "@/components/sections/why-choose-us"
import ContactForm from "@/components/sections/contact-form"

export default function Page() {
  return (
    <main>
      <Hero />
      <section aria-labelledby="categories" className="py-16 md:py-24 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <h2 id="categories" className="text-2xl md:text-3xl font-bold tracking-tight">
                {"Products we manufacture & supply"}
              </h2>
              <p className="text-muted-foreground">
                {"Bulk and retail supply of nuts, bolts, screws, washers, and industrial fasteners."}
              </p>
            </div>
            <Button asChild variant="outline" className="hidden md:inline-flex">
              <Link href="/products">
                {"View all products"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
          <Categories />
          <div className="mt-8 md:hidden">
            <Button asChild variant="outline" className="w-full">
              <Link href="/products">
                {"View all products"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <section aria-labelledby="cta" className="py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <Card className="border-2 bg-gradient-to-br from-amber-50 to-emerald-50">
            <CardContent className="p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="flex-1">
                <h3 id="cta" className="text-xl md:text-2xl font-semibold">
                  {"Need a quick quote?"}
                </h3>
                <p className="text-muted-foreground mt-2">
                  {"Send us your requirements for a fast and competitive quote."}
                </p>
                <ul className="mt-4 grid gap-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    {"Same-day responses on most enquiries"}
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    {"Bulk & retail orders accepted"}
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-2 w-full md:w-auto">
                <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700 text-white">
                  <a href="#enquiry">{"Request a quote"}</a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full md:w-auto">
                  <a href="mailto:mehullhardware@rediff.com">
                    <Mail className="w-4 h-4 mr-2" />
                    {"mehullhardware@rediff.com"}
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby="contact" className="py-16 md:py-24 bg-muted/30" id="enquiry">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <h2 id="contact" className="text-2xl md:text-3xl font-bold tracking-tight">
                {"Contact us"}
              </h2>
              <p className="text-muted-foreground">
                {"We have served industries across Mumbai and India since 1970. Reach out for sourcing and supply."}
              </p>
              <div className="grid gap-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 mt-0.5 text-emerald-700" />
                        <div>
                          <div className="font-medium">{"MEHUL HARDWARE STORES"}</div>
                          <p className="text-muted-foreground">
                            {"80/2nd Kumbharwada, Shop no. 08, Sant Sena Maharaj Marg, Mumbai 400075"}
                          </p>
                          <a
                            className="text-emerald-700 underline underline-offset-4"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={
                              "https://www.google.com/maps/search/?api=1&query=80%2F2nd%20Kumbharwada%2C%20Shop%20no.%2008%2C%20Sant%20Sena%20Maharaj%20Marg%2C%20Mumbai%20400075"
                            }
                          >
                            {"Get directions"}
                          </a>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-emerald-700" />
                        <a className="text-emerald-700 underline underline-offset-4" href="mailto:mehullhardware@rediff.com">
                          {"mehullhardware@rediff.com"}
                        </a>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-emerald-700" />
                        <span className="text-muted-foreground">{"Add your phone number here (optional)"}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <img
                  src={
                    "/placeholder.svg?height=380&width=700&query=industrial%20fasteners%20pile%20nuts%20bolts%20screws%20washers%20high%20contrast"
                   || "/placeholder.svg"}
                  alt={"Assorted industrial fasteners: nuts, bolts, screws and washers"}
                  className="rounded-lg object-cover w-full aspect-[16/9]"
                />
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}
