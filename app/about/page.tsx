import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <main className="py-16 md:py-24">
      <div className="container px-4 md:px-6 max-w-4xl">
        <header className="mb-8">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{"About MEHUL HARDWARE STORES"}</h1>
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-900 border-emerald-200">
              {"Since 1970"}
            </Badge>
          </div>
          <p className="text-muted-foreground mt-3">
            {"Manufacturer and supplier of nuts, bolts, screws, washers and industrial fasteners."}
          </p>
        </header>

        <div className="prose prose-stone dark:prose-invert max-w-none">
          <p>
            {"Established in 1970, MEHUL HARDWARE STORES has built a strong reputation for dependable quality and on-time delivery of standard and custom fasteners to customers across Mumbai and India."}
          </p>
          <p>
            {"From small workshops to large contractors and OEMs, we support a wide range of industries with bulk and retail supply."}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-3xl font-bold">{"50+"}</div>
              <div className="text-muted-foreground mt-1">{"Years of experience"}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-3xl font-bold">{"1,000+"}</div>
              <div className="text-muted-foreground mt-1">{"Products across categories"}</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-3xl font-bold">{"Pan-India"}</div>
              <div className="text-muted-foreground mt-1">{"Shipping and sourcing"}</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
