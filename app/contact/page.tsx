import ContactForm from "@/components/sections/contact-form"
import { Mail, MapPin } from 'lucide-react'

export default function ContactPage() {
  return (
    <main className="py-16 md:py-24">
      <div className="container px-4 md:px-6 grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{"Get in touch"}</h1>
          <p className="text-muted-foreground">
            {"Send us your requirements and we will get back with pricing and availability."}
          </p>
          <div className="grid gap-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 mt-0.5 text-emerald-700" />
              <div>
                <div className="font-medium">{"MEHUL HARDWARE STORES"}</div>
                <p className="text-muted-foreground">
                  {"80/2nd Kumbharwada, Shop no. 08, Sant Sena Maharaj Marg, Mumbai 400075"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-emerald-700" />
              <a className="text-emerald-700 underline underline-offset-4" href="mailto:mehullhardware@rediff.com">
                {"mehullhardware@rediff.com"}
              </a>
            </div>
          </div>
          <img
            src={
              "/placeholder.svg?height=380&width=700&query=storefront%20industrial%20hardware%20shop%20mumbai%20street%20photo"
             || "/placeholder.svg"}
            alt={"Representative storefront imagery"}
            className="rounded-lg object-cover w-full aspect-[16/9]"
          />
        </div>
        <ContactForm />
      </div>
    </main>
  )
}
