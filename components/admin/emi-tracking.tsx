"use client"

import { useLms } from "@/lib/lms-demo"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "./status-badge"

export function AdminEmiTracking() {
  const { data, markEmiCashPaid } = useLms()
  const loans = (data?.users || []).filter((u) => u.role === "customer" && u.loan?.decision === "Approved")

  return (
    <Card>
      <CardHeader>
        <CardTitle>EMI Tracking</CardTitle>
        <CardDescription>View monthly EMI schedule. Manual cash submission available.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {loans.map((u) => (
          <div key={u.id} className="grid gap-2">
            <div className="text-sm font-medium">
              {u.name} — Loan ID: {u.loan!.loanId}
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Month</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Penalty</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {u.loan!.schedule.slice(0, 12).map((e) => {
                  const isOverdue = e.status === "Overdue"
                  return (
                    <TableRow key={e.idx}>
                      <TableCell>{e.idx + 1}</TableCell>
                      <TableCell>{new Date(e.dueDate).toLocaleDateString("en-IN")}</TableCell>
                      <TableCell>₹ {e.amount.toLocaleString("en-IN")}</TableCell>
                      <TableCell>
                        <StatusBadge status={e.status} />
                      </TableCell>
                      <TableCell>{isOverdue ? "Penalty applicable" : "—"}</TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="secondary"
                          disabled={e.status === "Paid" || e.awaitingApproval}
                          onClick={() => markEmiCashPaid(u.loan!.loanId, e.idx)}
                        >
                          Mark Cash Paid
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        ))}
        {loans.length === 0 && <div className="opacity-70 text-sm">No approved loans yet.</div>}
      </CardContent>
    </Card>
  )
}
