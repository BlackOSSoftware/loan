"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { useLms } from "@/lib/lms-demo"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function LoginForm() {
  const { login } = useLms()
  const router = useRouter()
  const [role, setRole] = useState<"admin" | "customer">("admin")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    login(role, email)
    router.push(role === "admin" ? "/admin" : "/customer")
  }

  return (
    <Card className="max-w-md w-full">
      <CardHeader>
        <CardTitle className="text-balance">Loan Management System</CardTitle>
        <CardDescription className="text-pretty">BlackOS Software Solutions — UI Demo (Frontend-only)</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Username / Email</Label>
            <Input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. admin@blackos.io"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label>Login as</Label>
            <RadioGroup defaultValue="admin" onValueChange={(v) => setRole(v as any)} className="flex gap-6">
              <div className="flex items-center gap-2">
                <RadioGroupItem id="r-admin" value="admin" />
                <Label htmlFor="r-admin">Admin</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem id="r-customer" value="customer" />
                <Label htmlFor="r-customer">Customer</Label>
              </div>
            </RadioGroup>
          </div>
          <div className="flex items-center gap-2">
            <Button type="submit" className="flex-1">
              Login
            </Button>
            <Button type="button" variant="secondary" onClick={() => alert("Demo only - not implemented")}>
              Forgot Password
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
