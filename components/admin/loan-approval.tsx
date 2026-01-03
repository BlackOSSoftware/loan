"use client"

import { useLms } from "@/lib/lms-demo"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function AdminLoanApproval() {
  const { data, approveLoan, rejectLoan } = useLms()

  const pending = data?.users.filter((u) => u.role === "customer" && u.loan?.decision === "Pending Approval") || []

  return (
    <Card>
      <CardHeader>
        <CardTitle>Loan Approval</CardTitle>
        <CardDescription>Review and decide on pending loan requests.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Interest</TableHead>
              <TableHead>Tenure</TableHead>
              <TableHead>EMI</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pending.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.name}</TableCell>
                <TableCell>₹ {u.loan!.principal.toLocaleString("en-IN")}</TableCell>
                <TableCell>{u.loan!.annualInterest}%</TableCell>
                <TableCell>{u.loan!.tenureYears} yr</TableCell>
                <TableCell>₹ {u.loan!.monthlyEmi.toLocaleString("en-IN")}</TableCell>
                <TableCell className="flex gap-2">
                  <Button size="sm" onClick={() => approveLoan(u.loan!.loanId)}>
                    Approve
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => rejectLoan(u.loan!.loanId)}>
                    Reject
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {pending.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center opacity-70">
                  No pending loans
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
