"use client"

import { useActionState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { sendEnquiryAction, type EnquiryState } from "@/app/actions/send-enquiry"

type State = EnquiryState

export default function ContactForm() {
  const [state, formAction, pending] = useActionState<State, FormData>(sendEnquiryAction, null)

  useEffect(() => {
    // You can hook analytics/toasts here
  }, [state])

  return (
    <Card>
      <CardHeader>
        <CardTitle>{"Send an enquiry"}</CardTitle>
        <CardDescription>
          {"Share your requirement. We respond quickly with pricing and availability."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">{"Name"}</Label>
            <Input id="name" name="name" placeholder={"Your full name"} required />
            {state && !state.ok && state.errors?.name ? (
              <p className="text-sm text-red-600">{state.errors.name}</p>
            ) : null}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="company">{"Company (optional)"}</Label>
            <Input id="company" name="company" placeholder={"Your company name"} />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">{"Email"}</Label>
              <Input id="email" name="email" type="email" placeholder={"you@example.com"} required />
              {state && !state.ok && state.errors?.email ? (
                <p className="text-sm text-red-600">{state.errors.email}</p>
              ) : null}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">{"Phone (optional)"}</Label>
              <Input id="phone" name="phone" type="tel" placeholder={"Your phone number"} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>{"Category"}</Label>
              <Select name="category" defaultValue="Other">
                <SelectTrigger>
                  <SelectValue placeholder={"Select a category"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Nuts">{"Nuts"}</SelectItem>
                  <SelectItem value="Bolts">{"Bolts"}</SelectItem>
                  <SelectItem value="Screws">{"Screws"}</SelectItem>
                  <SelectItem value="Washers">{"Washers"}</SelectItem>
                  <SelectItem value="Industrial fasteners">{"Industrial fasteners"}</SelectItem>
                  <SelectItem value="Other">{"Other"}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="quantity">{"Quantity (approx.)"}</Label>
              <Input id="quantity" name="quantity" placeholder={"e.g., 500 pcs"} />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="message">{"Requirement details"}</Label>
            <Textarea
              id="message"
              name="message"
              placeholder={
                "List sizes, grades, material (MS/SS 304/316 etc.), finish (zinc, black), and any other details"
              }
              className="min-h-[120px]"
              required
            />
            {state && !state.ok && state.errors?.message ? (
              <p className="text-sm text-red-600">{state.errors.message}</p>
            ) : null}
          </div>

          <Button type="submit" className="bg-emerald-700 hover:bg-emerald-800" disabled={pending}>
            {pending ? "Submitting..." : "Submit enquiry"}
          </Button>

          {state ? (
            <p className={`text-sm ${state.ok ? "text-emerald-700" : "text-red-600"}`}>{state.message}</p>
          ) : (
            <p className="text-xs text-muted-foreground">
              {"By submitting, you agree to be contacted regarding your enquiry."}
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
