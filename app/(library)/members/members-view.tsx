"use client"

import * as React from "react"
import { MailIcon, SearchIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { LendBookDialog } from "@/components/lend-book-dialog"
import { useLibrary } from "@/components/library-store"
import { LoanStatusBadge } from "@/components/loan-status-badge"
import { books, coverUrl, formatDate, initials, loanStatus, members } from "@/lib/library-data"
import { cn } from "@/lib/utils"

export function MembersView() {
  const { loans, checkIn } = useLibrary()
  const [query, setQuery] = React.useState("")
  const [selectedId, setSelectedId] = React.useState(members[0].id)

  const q = query.trim().toLowerCase()
  const shown = members.filter(
    (m) => !q || m.name.toLowerCase().includes(q) || m.team.toLowerCase().includes(q)
  )
  const selected = members.find((m) => m.id === selectedId)!
  const history = loans
    .filter((l) => l.memberId === selected.id)
    .sort((a, b) => b.borrowed.localeCompare(a.borrowed))
  const current = history.filter((l) => !l.returned)
  const past = history.filter((l) => l.returned)

  return (
    <>
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold">Members</h1>
        <p className="text-muted-foreground">{members.length} colleagues have borrowed from the shelf.</p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name or team" className="pl-8" />
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-1 px-2">
            {shown.map((m) => {
              const mine = loans.filter((l) => l.memberId === m.id)
              const out = mine.filter((l) => !l.returned)
              const late = out.filter((l) => loanStatus(l) === "overdue").length
              const read = mine.filter((l) => l.returned).length
              return (
                <Button
                  key={m.id}
                  variant={m.id === selectedId ? "secondary" : "ghost"}
                  className="h-auto justify-start gap-3 px-2 py-2"
                  onClick={() => setSelectedId(m.id)}
                >
                  <Avatar>
                    <AvatarImage src={m.photo} alt="" />
                    <AvatarFallback>{initials(m.name)}</AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-1 flex-col items-start">
                    <span>{m.name}</span>
                    <span className="text-xs font-normal text-muted-foreground">
                      {m.team} · {read} read
                    </span>
                  </span>
                  {late > 0 ? (
                    <Badge variant="destructive">{late} overdue</Badge>
                  ) : out.length > 0 ? (
                    <Badge variant="outline">{out.length} out</Badge>
                  ) : null}
                </Button>
              )
            })}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Avatar size="lg">
                <AvatarImage src={selected.photo} alt="" />
                <AvatarFallback>{initials(selected.name)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <CardTitle>{selected.name}</CardTitle>
                <CardDescription>{selected.team} · {selected.email}</CardDescription>
              </div>
            </div>
            <CardAction className="flex gap-2">
              <Button variant="ghost" size="icon" asChild aria-label={`Email ${selected.name}`}>
                <a href={`mailto:${selected.email}`}><MailIcon /></a>
              </Button>
              <LendBookDialog key={selected.id} />
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <section className="flex flex-col gap-3">
              <h2 className="font-medium">Reading now</h2>
              {current.length === 0 ? (
                <p className="text-muted-foreground">Nothing on loan right now.</p>
              ) : (
                current.map((loan) => {
                  const book = books.find((b) => b.id === loan.bookId)!
                  return (
                    <div key={loan.id} className="flex items-center gap-3">
                      { }
                      <img src={coverUrl(book)} alt="" className="h-16 w-11 rounded-sm bg-muted object-cover" />
                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <span className="font-medium">{book.title}</span>
                        <span className="text-muted-foreground">Due {formatDate(loan.due)}</span>
                      </div>
                      <LoanStatusBadge loan={loan} />
                      <Button size="sm" variant="outline" onClick={() => checkIn(loan.id)}>Check in</Button>
                    </div>
                  )
                })
              )}
            </section>
            <Separator />
            <section className="flex flex-col gap-3">
              <h2 className="font-medium">Reading history · {past.length} {past.length === 1 ? "book" : "books"}</h2>
              {past.length === 0 ? (
                <p className="text-muted-foreground">No returned books yet.</p>
              ) : (
                <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
                  {past.map((loan) => {
                    const book = books.find((b) => b.id === loan.bookId)!
                    const late = loan.returned! > loan.due
                    return (
                      <div key={loan.id} className="flex flex-col gap-1">
                        { }
                        <img src={coverUrl(book)} alt={`Cover of ${book.title}`} className="aspect-2/3 w-full rounded-md bg-muted object-cover" />
                        <span className="line-clamp-2 text-sm font-medium leading-snug">{book.title}</span>
                        <span className={cn("text-xs", late ? "text-destructive" : "text-muted-foreground")}>
                          Returned {formatDate(loan.returned!)}{late && " · late"}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
            </section>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
