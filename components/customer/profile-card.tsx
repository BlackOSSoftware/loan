"use client"

import { useLms } from "@/lib/lms-demo"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function CustomerProfileCard() {
  const { data } = useLms()
  const me = data?.users.find((u) => u.id === data?.currentUser?.id)

  if (!me) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile & KYC</CardTitle>
        <CardDescription>Basic details for verification (demo placeholders).</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm">
        <div>
          <span className="opacity-70">Name:</span> {me.name}
        </div>
        <div>
          <span className="opacity-70">Mobile:</span> {me.mobile}
        </div>
        <div>
          <span className="opacity-70">Loan ID:</span> {me.loan?.loanId || "—"}
        </div>
        <div>
          <span className="opacity-70">PAN:</span> {me.pan || "—"}
        </div>
        <div>
          <span className="opacity-70">Aadhaar:</span> {me.aadhaar || "—"}
        </div>
        <div>
          <span className="opacity-70">Loan Eligibility:</span> Eligible (demo)
        </div>
      </CardContent>
    </Card>
  )
}
