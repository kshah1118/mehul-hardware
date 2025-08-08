"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="container px-4 md:px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-emerald-700 text-white">
            {"MH"}
          </span>
          <span className="text-sm md:text-base tracking-tight">{"MEHUL HARDWARE STORES"}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {nav.map((n, i) => (
            <Link
              key={i}
              href={n.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {n.label}
            </Link>
          ))}
          <Button asChild size="sm" className="bg-amber-600 hover:bg-amber-700 text-white">
            <a href="#enquiry">{"Enquire now"}</a>
          </Button>
        </nav>

        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label={"Open menu"}>
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <div className="mt-6 grid gap-4">
                {nav.map((n, i) => (
                  <Link
                    key={i}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="text-foreground hover:text-emerald-700"
                  >
                    {n.label}
                  </Link>
                ))}
                <Button asChild className="bg-amber-600 hover:bg-amber-700 text-white">
                  <a href="#enquiry" onClick={() => setOpen(false)}>
                    {"Enquire now"}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
