import { Badge } from "@/components/ui/badge"

export function StatusBadge({ status }: { status: "Pending" | "Paid" | "Overdue" }) {
  if (status === "Paid") {
    return <Badge className="bg-primary text-primary-foreground">Paid</Badge>
  }
  if (status === "Overdue") {
    return <Badge variant="destructive">Overdue</Badge>
  }
  return <Badge className="bg-accent text-accent-foreground">Pending</Badge>
}
