import { ReactNode } from "react"
import LayoutClient from "./layout-client"

export default function SiteGroupLayout({ children }: { children?: ReactNode }) {
  return <LayoutClient>{children}</LayoutClient>
}
