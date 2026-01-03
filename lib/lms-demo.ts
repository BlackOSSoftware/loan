"use client"

import useSWR from "swr"
import { v4 as uuidv4 } from "uuid"

export type Role = "admin" | "customer"

export type EmiStatus = "Pending" | "Paid" | "Overdue"
export type LoanDecision = "Pending Approval" | "Approved" | "Rejected"

export interface EmiItem {
  idx: number
  dueDate: string // ISO
  amount: number
  status: EmiStatus
  awaitingApproval?: boolean // when customer uploads proof, waiting for admin
  proofFileName?: string
}

export interface Loan {
  loanId: string
  principal: number
  annualInterest: number // percentage, e.g., 12 means 12%
  tenureYears: number
  monthlyEmi: number
  createdAt: string
  decision: LoanDecision
  schedule: EmiItem[]
}

export interface User {
  id: string
  name: string
  mobile: string
  aadhaar?: string
  pan?: string
  role: Role
  // For demo, single loan per user to keep UX simple
  loan?: Loan
}

export interface LmsData {
  currentUser?: { id: string; role: Role }
  users: User[]
}

// --- Utils ---
const STORAGE_KEY = "lms-demo-data"

function round2(n: number) {
  return Math.round(n * 100) / 100
}

export function calcMonthlyEmi(p: number, annualRatePercent: number, years: number) {
  const r = annualRatePercent / 12 / 100
  const n = years * 12
  if (r === 0) return round2(p / n)
  const emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  return round2(emi)
}

function addMonths(date: Date, months: number) {
  const d = new Date(date)
  d.setMonth(d.getMonth() + months)
  return d
}

export function generateSchedule(monthlyEmi: number, months: number, start = new Date()): EmiItem[] {
  return Array.from({ length: months }).map((_, idx) => {
    const dueDate = addMonths(start, idx + 1)
    return {
      idx,
      dueDate: dueDate.toISOString(),
      amount: monthlyEmi,
      status: "Pending" as EmiStatus,
    }
  })
}

function todayISO() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d.toISOString()
}

function deriveOverdueFlags(data: LmsData): LmsData {
  const today = new Date(todayISO())
  const updated = {
    ...data,
    users: data.users.map((u) => {
      if (!u.loan) return u
      const loan = { ...u.loan }
      loan.schedule = loan.schedule.map((e) => {
        if (e.status === "Paid") return e
        const isOverdue = new Date(e.dueDate) < today && !e.awaitingApproval
        return { ...e, status: isOverdue ? "Overdue" : "Pending" }
      })
      return { ...u, loan }
    }),
  }
  return updated
}

// --- Demo seed ---
function seedData(): LmsData {
  const customerId = uuidv4()
  const loanId = uuidv4()
  const principal = 200000
  const rate = 12
  const years = 2
  const emi = calcMonthlyEmi(principal, rate, years)
  const schedule = generateSchedule(emi, years * 12)

  return {
    currentUser: undefined,
    users: [
      {
        id: uuidv4(),
        name: "Admin User",
        mobile: "9999999999",
        role: "admin",
      },
      {
        id: customerId,
        name: "Rajiv Kumar",
        mobile: "9876543210",
        aadhaar: "XXXX-XXXX-1234",
        pan: "ABCDE1234F",
        role: "customer",
        loan: {
          loanId,
          principal,
          annualInterest: rate,
          tenureYears: years,
          monthlyEmi: emi,
          createdAt: new Date().toISOString(),
          decision: "Approved",
          schedule,
        },
      },
    ],
  }
}

function readStorage(): LmsData {
  if (typeof window === "undefined") return { users: [] }
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    const seeded = seedData()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded))
    return seeded
  }
  try {
    const parsed = JSON.parse(raw) as LmsData
    return deriveOverdueFlags(parsed)
  } catch {
    const seeded = seedData()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded))
    return seeded
  }
}

function writeStorage(data: LmsData) {
  if (typeof window === "undefined") return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

const fetcher = () => readStorage()

export function useLms() {
  const { data, mutate, isLoading } = useSWR<LmsData>(STORAGE_KEY, fetcher, {
    revalidateOnFocus: false,
    revalidateIfStale: false,
  })

  function update(fn: (d: LmsData) => LmsData) {
    if (!data) return
    const next = deriveOverdueFlags(fn({ ...data }))
    writeStorage(next)
    mutate(next, { revalidate: false })
  }

  // Auth demo
  const login = (role: Role, nameOrEmail: string) => {
    if (!data) return
    // For demo: admin picks admin user, customer becomes Rajiv Kumar
    const target =
      role === "admin" ? data.users.find((u) => u.role === "admin") : data.users.find((u) => u.role === "customer")
    if (!target) return
    update((d) => ({ ...d, currentUser: { id: target.id, role } }))
  }

  const logout = () => {
    update((d) => ({ ...d, currentUser: undefined }))
  }

  // Admin actions
  const addUserWithLoan = (payload: {
    name: string
    mobile: string
    aadhaar?: string
    pan?: string
    principal: number
    annualInterest: number
    tenureYears: number
  }) => {
    if (!data) return
    const loanId = uuidv4()
    const monthlyEmi = calcMonthlyEmi(payload.principal, payload.annualInterest, payload.tenureYears)
    const schedule = generateSchedule(monthlyEmi, payload.tenureYears * 12)
    const newUser: User = {
      id: uuidv4(),
      name: payload.name,
      mobile: payload.mobile,
      aadhaar: payload.aadhaar,
      pan: payload.pan,
      role: "customer",
      loan: {
        loanId,
        principal: payload.principal,
        annualInterest: payload.annualInterest,
        tenureYears: payload.tenureYears,
        monthlyEmi,
        createdAt: new Date().toISOString(),
        decision: "Pending Approval",
        schedule,
      },
    }
    update((d) => ({ ...d, users: [newUser, ...d.users] }))
  }

  const approveLoan = (loanId: string) => {
    update((d) => ({
      ...d,
      users: d.users.map((u) => {
        if (!u.loan || u.loan.loanId !== loanId) return u
        return { ...u, loan: { ...u.loan, decision: "Approved" } }
      }),
    }))
  }

  const rejectLoan = (loanId: string) => {
    update((d) => ({
      ...d,
      users: d.users.map((u) => {
        if (!u.loan || u.loan.loanId !== loanId) return u
        return { ...u, loan: { ...u.loan, decision: "Rejected" } }
      }),
    }))
  }

  const deleteUser = (userId: string) => {
    update((d) => ({ ...d, users: d.users.filter((u) => u.id !== userId) }))
  }

  const editUser = (userId: string, patch: Partial<Pick<User, "name" | "mobile">>) => {
    update((d) => ({
      ...d,
      users: d.users.map((u) => (u.id === userId ? { ...u, ...patch } : u)),
    }))
  }

  // EMI & payments
  const markEmiCashPaid = (loanId: string, idx: number) => {
    update((d) => ({
      ...d,
      users: d.users.map((u) => {
        if (!u.loan || u.loan.loanId !== loanId) return u
        const schedule = u.loan.schedule.map((e) =>
          e.idx === idx ? { ...e, status: "Paid", awaitingApproval: false } : e,
        )
        return { ...u, loan: { ...u.loan, schedule } }
      }),
    }))
  }

  // Customer submits payment with screenshot: mark awaitingApproval
  const submitEmiPaymentProof = (loanId: string, idx: number, proofFileName: string) => {
    update((d) => ({
      ...d,
      users: d.users.map((u) => {
        if (!u.loan || u.loan.loanId !== loanId) return u
        const schedule = u.loan.schedule.map((e) =>
          e.idx === idx ? { ...e, awaitingApproval: true, proofFileName } : e,
        )
        return { ...u, loan: { ...u.loan, schedule } }
      }),
    }))
  }

  // Admin approves uploaded payment
  const approveUploadedPayment = (loanId: string, idx: number) => {
    update((d) => ({
      ...d,
      users: d.users.map((u) => {
        if (!u.loan || u.loan.loanId !== loanId) return u
        const schedule = u.loan.schedule.map((e) =>
          e.idx === idx ? { ...e, status: "Paid", awaitingApproval: false } : e,
        )
        return { ...u, loan: { ...u.loan, schedule } }
      }),
    }))
  }

  return {
    data,
    isLoading,
    login,
    logout,
    addUserWithLoan,
    approveLoan,
    rejectLoan,
    deleteUser,
    editUser,
    markEmiCashPaid,
    submitEmiPaymentProof,
    approveUploadedPayment,
  }
}
