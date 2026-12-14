import { Badge } from "@/components/ui/badge"
import { daysFromToday, loanStatus, type Loan } from "@/lib/library-data"

export function LoanStatusBadge({ loan }: { loan: Loan }) {
  const status = loanStatus(loan)
  const days = daysFromToday(loan.due)

  if (status === "overdue")
    return <Badge variant="destructive">{-days} {-days === 1 ? "day" : "days"} overdue</Badge>
  if (status === "due-soon")
    return (
      <Badge className="bg-chart-3/15 text-chart-3">
        {days === 0 ? "Due today" : `Due in ${days} ${days === 1 ? "day" : "days"}`}
      </Badge>
    )
  if (status === "on-time") return <Badge className="bg-chart-2/15 text-chart-2">On loan</Badge>
  return <Badge variant="secondary">Returned</Badge>
}
