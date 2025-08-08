import Image from "next/image"
import { Check } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const products = [
  {
    title: "Nuts",
    img: "/placeholder-v0eqc.png",
    points: ["Hex, Nylock, Dome", "MS, SS 304/316", "Metric and Imperial"],
  },
  {
    title: "Bolts",
    img: "/placeholder-2sh3t.png",
    points: ["Hex, Carriage, Anchor", "Grades 8.8, 10.9, 12.9", "Custom lengths"],
  },
  {
    title: "Screws",
    img: "/screws-assortment.png",
    points: ["Machine, Wood, Self-tapping", "Phillips, Slotted, Allen", "Coatings available"],
  },
  {
    title: "Washers",
    img: "/washers-stack.png",
    points: ["Plain, Spring, Star", "MS, SS, Brass", "DIN/ISO standards"],
  },
  {
    title: "Industrial Fasteners",
    img: "/placeholder-n4b2x.png",
    points: ["Studs, Threaded rods", "Pins, Rivets", "Custom fabrication"],
  },
]

export default function ProductsPage() {
  return (
    <main className="py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <header className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{"Products"}</h1>
          <p className="text-muted-foreground mt-2">
            {"Standard sizes kept ex-stock. Specials made to order as per drawing or sample."}
          </p>
        </header>
        <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Card key={i}>
              <div className="overflow-hidden rounded-t-lg">
                <Image
                  src={p.img || "/placeholder.svg"}
                  alt={`${p.title} product image`}
                  width={480}
                  height={300}
                  className="w-full h-auto object-cover aspect-[16/10]"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{p.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2 text-sm">
                  {p.points.map((pt, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <Check className="w-4 h-4 mt-0.5 text-emerald-700" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}
