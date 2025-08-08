import Link from "next/link"
import { Mail, MapPin } from 'lucide-react'

export default function SiteFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container px-4 md:px-6 py-10 grid md:grid-cols-3 gap-8">
        <div className="space-y-3">
          <div className="font-semibold">{"MEHUL HARDWARE STORES"}</div>
          <p className="text-sm text-muted-foreground">
            {"Manufacturer & supplier of nuts, bolts, screws, washers and industrial fasteners since 1970."}
          </p>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-0.5 text-emerald-700" />
            <span>
              {"80/2nd Kumbharwada, Shop no. 08, Sant Sena Maharaj Marg, Mumbai 400075"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-emerald-700" />
            <a className="underline underline-offset-4" href="mailto:mehullhardware@rediff.com">
              {"mehullhardware@rediff.com"}
            </a>
          </div>
        </div>
        <div className="text-sm">
          <div className="font-medium mb-2">{"Quick links"}</div>
          <ul className="grid gap-2">
            <li>
              <Link href="/products" className="text-muted-foreground hover:text-foreground">
                {"Products"}
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-muted-foreground hover:text-foreground">
                {"About"}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                {"Contact"}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container px-4 md:px-6 py-4 text-xs text-muted-foreground">
          <span>{"© "}</span>
          <span>{new Date().getFullYear()}</span>
          <span>{" MEHUL HARDWARE STORES. All rights reserved."}</span>
        </div>
      </div>
    </footer>
  )
}
