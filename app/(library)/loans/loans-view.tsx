"use client"

import * as React from "react"
import { BellIcon, CheckIcon, RefreshCwIcon, SmileIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useLibrary } from "@/components/library-store"
import { LoanStatusBadge } from "@/components/loan-status-badge"
import { books, coverUrl, formatDate, initials, loanStatus, members } from "@/lib/library-data"

export function LoansView() {
  const { activeLoans, checkIn, renew, remind } = useLibrary()
  const [tab, setTab] = React.useState("all")

  const overdue = activeLoans.filter((l) => loanStatus(l) === "overdue")
  const dueSoon = activeLoans.filter((l) => loanStatus(l) === "due-soon")
  const sorted = [...activeLoans].sort((a, b) => a.due.localeCompare(b.due))
  const shown = tab === "overdue" ? overdue : tab === "due-soon" ? dueSoon : sorted

  return (
    <>
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold">Loans</h1>
        <p className="text-muted-foreground">
          {activeLoans.length} books out · {overdue.length} overdue · {dueSoon.length} due this week. Loans run 21 days; renewing adds 14.
        </p>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="all">All out ({activeLoans.length})</TabsTrigger>
          <TabsTrigger value="overdue">Overdue ({overdue.length})</TabsTrigger>
          <TabsTrigger value="due-soon">Due this week ({dueSoon.length})</TabsTrigger>
        </TabsList>
      </Tabs>

      <Card className="py-0">
        {shown.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon"><SmileIcon /></EmptyMedia>
              <EmptyTitle>Nothing here</EmptyTitle>
              <EmptyDescription>Every book in this list is back on the shelf.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Book</TableHead>
                <TableHead>Borrower</TableHead>
                <TableHead>Borrowed</TableHead>
                <TableHead>Due</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="pr-4 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((loan) => {
                const book = books.find((b) => b.id === loan.bookId)!
                const member = members.find((m) => m.id === loan.memberId)!
                const isOverdue = loanStatus(loan) === "overdue"
                return (
                  <TableRow key={loan.id}>
                    <TableCell className="pl-4">
                      <div className="flex items-center gap-3">
                        { }
                        <img src={coverUrl(book)} alt="" className="h-12 w-8 rounded-sm bg-muted object-cover" />
                        <div className="flex flex-col">
                          <span className="font-medium">{book.title}</span>
                          <span className="text-muted-foreground">{book.author}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar size="sm">
                          <AvatarImage src={member.photo} alt="" />
                          <AvatarFallback>{initials(member.name)}</AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span>{member.name}</span>
                          <span className="text-xs text-muted-foreground">{member.team}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(loan.borrowed)}</TableCell>
                    <TableCell>{formatDate(loan.due)}</TableCell>
                    <TableCell>
                      <div className="flex flex-col items-start gap-1">
                        <LoanStatusBadge loan={loan} />
                        {loan.reminded && <span className="text-xs text-muted-foreground">Reminder sent</span>}
                      </div>
                    </TableCell>
                    <TableCell className="pr-4">
                      <div className="flex items-center justify-end gap-1">
                        {isOverdue && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                disabled={loan.reminded}
                                onClick={() => remind(loan.id)}
                                aria-label={`Remind ${member.name}`}
                              >
                                <BellIcon />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Email {member.name.split(" ")[0]} a friendly reminder</TooltipContent>
                          </Tooltip>
                        )}
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" onClick={() => renew(loan.id)} aria-label="Renew 14 days">
                              <RefreshCwIcon />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Renew for 14 more days</TooltipContent>
                        </Tooltip>
                        <Button size="sm" variant={isOverdue ? "default" : "outline"} onClick={() => checkIn(loan.id)}>
                          <CheckIcon data-icon="inline-start" />
                          Check in
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}
      </Card>
    </>
  )
}
