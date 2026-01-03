"use client"

import { useLms } from "@/lib/lms-demo"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function CustomerLoanDetails() {
  const { data } = useLms()
  const me = data?.users.find((u) => u.id === data?.currentUser?.id)

  if (!me?.loan) return null

  const l = me.loan

  return (
    <Card>
      <CardHeader>
        <CardTitle>Loan Details</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <Detail label="Amount" value={`₹ ${l.principal.toLocaleString("en-IN")}`} />
        <Detail label="Interest" value={`${l.annualInterest}%`} />
        <Detail label="Tenure" value={`${l.tenureYears} Years`} />
        <Detail label="Monthly EMI" value={`₹ ${l.monthlyEmi.toLocaleString("en-IN")}`} />
      </CardContent>
    </Card>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="opacity-70 text-xs">{label}</div>
      <div className="font-medium">{value}</div>
    </div>
  )
}
