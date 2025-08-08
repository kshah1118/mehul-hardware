import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const items = [
  {
    title: "Nuts",
    description: "Hex, Nylock, Dome • MS, SS 304/316 • Metric/Imperial",
    image: "/placeholder-39z2p.png",
  },
  {
    title: "Bolts",
    description: "Hex, Carriage, Anchor • Grades 8.8/10.9/12.9",
    image: "/placeholder-6fgm0.png",
  },
  {
    title: "Screws",
    description: "Machine, Wood, Self tapping • Phillips/Allen",
    image: "/placeholder-abeyb.png",
  },
  {
    title: "Washers",
    description: "Plain, Spring, Star • MS/SS/Brass • DIN/ISO",
    image: "/placeholder-oe1ov.png",
  },
  {
    title: "Industrial Fasteners",
    description: "Studs, Threaded rods, Pins, Rivets, Specials",
    image: "/placeholder-a8tzl.png",
  },
  {
    title: "Custom / Special",
    description: "As per drawing or sample • Coatings & finishes",
    image: "/placeholder.svg?height=240&width=380",
  },
]

export default function Categories() {
  return (
    <div className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, idx) => (
        <Link key={idx} href="/products" className="group">
          <Card className="overflow-hidden h-full transition hover:shadow-sm">
            <div className="overflow-hidden">
              <Image
                src={item.image || "/placeholder.svg"}
                alt={`${item.title} category image`}
                width={380}
                height={240}
                className="w-full h-auto object-cover aspect-[16/10] transition group-hover:scale-[1.02]"
              />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{item.description}</CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
