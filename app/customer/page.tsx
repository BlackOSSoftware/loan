"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useLms } from "@/lib/lms-demo"
import { Button } from "@/components/ui/button"
import { CustomerProfileCard } from "@/components/customer/profile-card"
import { CustomerLoanDetails } from "@/components/customer/loan-details"
import { CustomerEmiSchedule } from "@/components/customer/emi-schedule"
import { CustomerNotifications } from "@/components/customer/notifications"

export default function CustomerPage() {
  const { data, logout } = useLms()
  const router = useRouter()

  useEffect(() => {
    if (!data?.currentUser || data.currentUser.role !== "customer") router.replace("/")
  }, [data?.currentUser, router])

  return (
    <main className="p-6 grid gap-6 max-w-6xl mx-auto">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-balance">Customer Dashboard</h1>
        <Button variant="secondary" onClick={logout}>
          Logout
        </Button>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 grid gap-6">
          <CustomerProfileCard />
          <CustomerNotifications />
        </div>
        <div className="md:col-span-2 grid gap-6">
          <CustomerLoanDetails />
          <CustomerEmiSchedule />
        </div>
      </div>
    </main>
  )
}
