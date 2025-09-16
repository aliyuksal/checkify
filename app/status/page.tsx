import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SystemStatusDashboard } from "@/components/system-status-dashboard"

export default function StatusPage() {
  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />
      <SystemStatusDashboard />
      <Footer />
    </div>
  )
}
