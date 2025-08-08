'use server'

import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  company: z.string().optional(),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional(),
  category: z.enum(["Nuts", "Bolts", "Screws", "Washers", "Industrial fasteners", "Other"]),
  quantity: z.string().optional(),
  message: z.string().min(10, "Please describe your requirement"),
})

export type EnquiryState =
  | { ok: true; message: string }
  | { ok: false; message: string; errors?: Record<string, string> }
  | null

export async function sendEnquiryAction(prevState: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const payload = Object.fromEntries(formData) as Record<string, string>

  const parsed = schema.safeParse({
    name: payload.name || "",
    company: payload.company || "",
    email: payload.email || "",
    phone: payload.phone || "",
    category: (payload.category as any) || "Other",
    quantity: payload.quantity || "",
    message: payload.message || "",
  })

  if (!parsed.success) {
    const flat = parsed.error.flatten().fieldErrors
    const errors: Record<string, string> = {}
    Object.keys(flat).forEach((k) => {
      const reason = flat[k as keyof typeof flat]?.[0]
      if (reason) errors[k] = reason
    })
    return { ok: false, message: "Please correct the errors and try again.", errors }
  }

  // Simulate latency or downstream work (email/DB/etc.)
  await new Promise((r) => setTimeout(r, 800))

  // Log for demonstration (treat Server Actions as public HTTP endpoints) [^3]
  console.log("New enquiry received for MEHUL HARDWARE STORES:", parsed.data)

  return {
    ok: true,
    message: "Thank you. Your enquiry has been received. We will contact you shortly at the provided email or phone number.",
  }
}
