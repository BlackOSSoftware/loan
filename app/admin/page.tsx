"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useLms } from "@/lib/lms-demo"
import { Button } from "@/components/ui/button"
import { AdminUserManagement } from "@/components/admin/user-management"
import { AdminLoanApproval } from "@/components/admin/loan-approval"
import { AdminEmiTracking } from "@/components/admin/emi-tracking"
import { AdminPaymentManagement } from "@/components/admin/payment-management"
import { AdminReports } from "@/components/admin/reports"

export default function AdminPage() {
  const { data, logout } = useLms()
  const router = useRouter()

  useEffect(() => {
    if (!data?.currentUser || data.currentUser.role !== "admin") router.replace("/")
  }, [data?.currentUser, router])

  return (
    <main className="p-6 grid gap-6 max-w-6xl mx-auto">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-balance">Admin Dashboard</h1>
        <Button variant="secondary" onClick={logout}>
          Logout
        </Button>
      </header>

      <AdminReports />
      <AdminUserManagement />
      <AdminLoanApproval />
      <AdminEmiTracking />
      <AdminPaymentManagement />
    </main>
  )
}
