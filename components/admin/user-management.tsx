"use client"

import type React from "react"

import { useState } from "react"
import { useLms } from "@/lib/lms-demo"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { calcMonthlyEmi } from "@/lib/lms-demo"

export function AdminUserManagement() {
  const { data, addUserWithLoan, deleteUser, editUser } = useLms()
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    aadhaar: "",
    pan: "",
    principal: 0,
    annualInterest: 12,
    tenureYears: 1,
  })

  const monthlyEmi = calcMonthlyEmi(form.principal || 0, form.annualInterest || 0, form.tenureYears || 0)

  function addUser(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.mobile || !form.principal || !form.tenureYears) return
    addUserWithLoan(form)
    setForm({ name: "", mobile: "", aadhaar: "", pan: "", principal: 0, annualInterest: 12, tenureYears: 1 })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>User Management</CardTitle>
        <CardDescription>Add new users and manage existing borrowers.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <form onSubmit={addUser} className="grid gap-4 md:grid-cols-3">
          <div className="grid gap-2">
            <Label>Name</Label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Full Name"
            />
          </div>
          <div className="grid gap-2">
            <Label>Mobile Number</Label>
            <Input
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              placeholder="10-digit mobile"
            />
          </div>
          <div className="grid gap-2">
            <Label>Aadhaar (placeholder)</Label>
            <Input
              value={form.aadhaar}
              onChange={(e) => setForm({ ...form, aadhaar: e.target.value })}
              placeholder="XXXX-XXXX-XXXX"
            />
          </div>
          <div className="grid gap-2">
            <Label>PAN (placeholder)</Label>
            <Input
              value={form.pan}
              onChange={(e) => setForm({ ...form, pan: e.target.value })}
              placeholder="ABCDE1234F"
            />
          </div>
          <div className="grid gap-2">
            <Label>Loan Amount (INR)</Label>
            <Input
              type="number"
              value={form.principal}
              onChange={(e) => setForm({ ...form, principal: Number(e.target.value) })}
            />
          </div>
          <div className="grid gap-2">
            <Label>Interest Rate (%)</Label>
            <Input
              type="number"
              value={form.annualInterest}
              onChange={(e) => setForm({ ...form, annualInterest: Number(e.target.value) })}
            />
          </div>
          <div className="grid gap-2">
            <Label>Tenure (Years)</Label>
            <Input
              type="number"
              value={form.tenureYears}
              onChange={(e) => setForm({ ...form, tenureYears: Number(e.target.value) })}
            />
          </div>
          <div className="grid gap-1">
            <Label>Monthly EMI (auto)</Label>
            <div className="text-sm opacity-80 pt-2">₹ {monthlyEmi.toLocaleString("en-IN")}</div>
          </div>
          <div className="md:col-span-3">
            <Button type="submit">Add User + Loan</Button>
          </div>
        </form>

        <div className="grid gap-2">
          <h3 className="font-medium">Existing Users</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Mobile</TableHead>
                <TableHead>Loan Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.users
                ?.filter((u) => u.role === "customer")
                .map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>{u.name}</TableCell>
                    <TableCell>{u.mobile}</TableCell>
                    <TableCell>{u.loan ? u.loan.decision : "—"}</TableCell>
                    <TableCell className="flex gap-2">
                      <EditUserDialog name={u.name} mobile={u.mobile} onSave={(patch) => editUser(u.id, patch)} />
                      <Button variant="destructive" size="sm" onClick={() => deleteUser(u.id)}>
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

function EditUserDialog({
  name,
  mobile,
  onSave,
}: { name: string; mobile: string; onSave: (p: { name: string; mobile: string }) => void }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name, mobile })
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="secondary">
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit User</DialogTitle>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="grid gap-2">
            <Label>Name</Label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="grid gap-2">
            <Label>Mobile</Label>
            <Input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
          </div>
        </div>
        <DialogFooter>
          <Button
            onClick={() => {
              onSave(form)
              setOpen(false)
            }}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
