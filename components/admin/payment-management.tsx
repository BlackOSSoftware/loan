"use client"

import { useLms } from "@/lib/lms-demo"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function AdminPaymentManagement() {
  const { data, approveUploadedPayment } = useLms()

  const awaiting = (data?.users || [])
    .filter((u) => u.role === "customer" && u.loan?.decision === "Approved")
    .flatMap((u) => (u.loan?.schedule || []).filter((e) => e.awaitingApproval).map((e) => ({ user: u, emi: e })))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Management</CardTitle>
        <CardDescription>Approve EMI uploads and manage online payments (QR demo).</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="w-full max-w-sm">
          <div className="text-sm mb-2">
            QR code generation is demo-only. Customers see a QR in their payment modal.
          </div>
          <img src="/emi-upi-qr-for-blackos.jpg" alt="Demo QR code" className="border rounded" />
        </div>

        <div className="grid gap-2">
          <h4 className="font-medium">Uploaded Payments Awaiting Approval</h4>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Borrower</TableHead>
                <TableHead>Loan ID</TableHead>
                <TableHead>Month</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>File</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {awaiting.map(({ user, emi }) => (
                <TableRow key={`${user.id}-${emi.idx}`}>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.loan!.loanId}</TableCell>
                  <TableCell>{emi.idx + 1}</TableCell>
                  <TableCell>₹ {emi.amount.toLocaleString("en-IN")}</TableCell>
                  <TableCell>{emi.proofFileName || "—"}</TableCell>
                  <TableCell>
                    <Button size="sm" onClick={() => approveUploadedPayment(user.loan!.loanId, emi.idx)}>
                      Approve
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {awaiting.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center opacity-70">
                    No uploads awaiting approval.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
