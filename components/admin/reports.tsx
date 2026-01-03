"use client"

import { useMemo } from "react"
import { useLms } from "@/lib/lms-demo"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function AdminReports() {
  const { data } = useLms()

  const stats = useMemo(() => {
    const users = data?.users || []
    const loans = users.filter((u) => u.loan && u.loan.decision === "Approved").map((u) => u.loan!)
    const totalDisbursed = loans.reduce((sum, l) => sum + l.principal, 0)
    const totalEmiCollected = loans.reduce(
      (sum, l) => sum + l.schedule.filter((e) => e.status === "Paid").reduce((s, e) => s + e.amount, 0),
      0,
    )
    const pendingEmiCount = loans.reduce((sum, l) => sum + l.schedule.filter((e) => e.status !== "Paid").length, 0)

    return {
      totalLoansDisbursed: totalDisbursed,
      totalEmiCollected: totalEmiCollected,
      pendingEmiCount,
      customerLoanHistoryCount: users.filter((u) => u.role === "customer" && u.loan).length,
    }
  }, [data])

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <StatCard title="Total Loans Disbursed" value={`₹ ${stats.totalLoansDisbursed.toLocaleString("en-IN")}`} />
      <StatCard title="Total EMI Collected" value={`₹ ${stats.totalEmiCollected.toLocaleString("en-IN")}`} />
      <StatCard title="Pending EMI Count" value={`${stats.pendingEmiCount}`} />
    </div>
  )
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold">{value}</div>
      </CardContent>
    </Card>
  )
}
