"use client"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useLms } from "@/lib/lms-demo"

export function PaymentModal({ loanId, idx, amount }: { loanId: string; idx: number; amount: number }) {
  const { submitEmiPaymentProof } = useLms()
  const [open, setOpen] = useState(false)
  const [fileName, setFileName] = useState<string | undefined>(undefined)
  const inputRef = useRef<HTMLInputElement | null>(null)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">Pay EMI</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pay EMI — ₹ {amount.toLocaleString("en-IN")}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Scan QR (demo)</Label>
              <img src="/emi-upi-qr-for-blackos.jpg" alt="QR Code for EMI" className="border rounded" />
              <div className="text-xs opacity-70">UPI: blackos@bank • Ref: LOAN-{loanId.slice(0, 6)}</div>
            </div>
            <div className="grid gap-2">
              <Label>Upload Payment Screenshot (demo)</Label>
              <Input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  setFileName(f?.name)
                }}
              />
              <div className="text-xs opacity-70">Your monthly EMI has been submitted. Await admin approval.</div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            onClick={() => {
              submitEmiPaymentProof(loanId, idx, fileName || "payment_screenshot.png")
              setOpen(false)
            }}
            disabled={!fileName}
          >
            Submit for Approval
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
