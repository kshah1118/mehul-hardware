import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section
      aria-label={"Hero section"}
      className="relative overflow-hidden bg-gradient-to-br from-stone-50 via-emerald-50 to-stone-100"
    >
      <div className="container px-4 md:px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-900 border-emerald-200">
                {"Since 1970"}
              </Badge>
              <span className="text-sm text-muted-foreground">{"Mumbai, India"}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
              {"MEHUL HARDWARE STORES"}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-prose">
              {
                "Manufacturer and supplier of nuts, bolts, screws, washers, and industrial fasteners. Bulk and retail orders with reliable quality and timely delivery."
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="bg-amber-600 hover:bg-amber-700 text-white">
                <Link href="/products">{"Browse products"}</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#enquiry">{"Request a quote"}</a>
              </Button>
            </div>
            <div className="text-xs text-muted-foreground">
              {"Standard sizes ex-stock • Specials as per drawing/sample • Pan-India shipping"}
            </div>
          </div>
          <div className="relative">
            <img
              src={
                "/placeholder.svg?height=520&width=780&query=macro%20nuts%20and%20bolts%20on%20metal%20surface%20industrial%20lighting"
               || "/placeholder.svg"}
              alt={"Close-up of nuts and bolts on a metal surface"}
              className="rounded-xl shadow-sm object-cover w-full aspect-[4/3] ring-1 ring-stone-200"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
