"use client"

import { useMemo } from "react"
import { useLms } from "@/lib/lms-demo"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function CustomerNotifications() {
  const { data } = useLms()
  const me = data?.users.find((u) => u.id === data?.currentUser?.id)

  const hasOverdue = useMemo(() => {
    return !!me?.loan?.schedule.some((e) => e.status === "Overdue")
  }, [me?.loan])

  if (!me) return null

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-2 text-sm">
        <div>Monthly EMI Reminder: Please pay by due date to avoid penalties.</div>
        {hasOverdue && <div className="text-destructive">Overdue Penalty Notice: Your account has an overdue EMI.</div>}
      </CardContent>
    </Card>
  )
}
