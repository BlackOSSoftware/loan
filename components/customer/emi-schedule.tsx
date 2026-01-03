"use client"

import { useMemo } from "react"
import { useLms } from "@/lib/lms-demo"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { StatusBadge } from "@/components/admin/status-badge"
import { PaymentModal } from "./payment-modal"

export function CustomerEmiSchedule() {
  const { data } = useLms()
  const me = data?.users.find((u) => u.id === data?.currentUser?.id)
  const nextPayableIdx = useMemo(() => {
    return me?.loan?.schedule.find((e) => e.status !== "Paid" && !e.awaitingApproval)?.idx
  }, [me?.loan])

  if (!me?.loan) return null

  return (
    <div className="grid gap-2">
      <h3 className="font-medium">EMI Schedule</h3>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Month</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {me.loan.schedule.slice(0, 12).map((e) => (
            <TableRow key={e.idx}>
              <TableCell>{e.idx + 1}</TableCell>
              <TableCell>{new Date(e.dueDate).toLocaleDateString("en-IN")}</TableCell>
              <TableCell>₹ {e.amount.toLocaleString("en-IN")}</TableCell>
              <TableCell>
                {e.awaitingApproval ? (
                  <span className="text-sm opacity-80">Awaiting Admin Approval</span>
                ) : (
                  <StatusBadge status={e.status} />
                )}
              </TableCell>
              <TableCell>
                {e.idx === nextPayableIdx && e.status !== "Paid" && !e.awaitingApproval ? (
                  <PaymentModal loanId={me.loan.loanId} idx={e.idx} amount={e.amount} />
                ) : (
                  <span className="text-xs opacity-60">—</span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
