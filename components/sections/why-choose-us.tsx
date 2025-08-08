import { ShieldCheck, Truck, Wrench, Boxes, Scale } from 'lucide-react'
import { Card, CardContent } from "@/components/ui/card"

const items = [
  {
    title: "Quality-first",
    desc: "Consistent quality with attention to standards and finishes.",
    icon: ShieldCheck,
  },
  {
    title: "Reliable delivery",
    desc: "On-time dispatches with pan-India logistics partners.",
    icon: Truck,
  },
  {
    title: "Custom solutions",
    desc: "Special fasteners as per drawing or sample.",
    icon: Wrench,
  },
  {
    title: "Bulk & retail",
    desc: "Orders of all sizes accepted, with competitive pricing.",
    icon: Scale,
  },
  {
    title: "Ready stock",
    desc: "Standard sizes kept ex-stock for quick turnarounds.",
    icon: Boxes,
  },
]

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why" className="py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="max-w-2xl">
          <h2 id="why" className="text-2xl md:text-3xl font-bold tracking-tight">
            {"Why choose us"}
          </h2>
          <p className="text-muted-foreground mt-2">
            {"We combine experience with reliable sourcing to deliver fasteners you can trust."}
          </p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Card key={i} className="h-full">
              <CardContent className="p-6 flex gap-4">
                <item.icon className="w-6 h-6 text-emerald-700 shrink-0" />
                <div>
                  <div className="font-semibold">{item.title}</div>
                  <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
