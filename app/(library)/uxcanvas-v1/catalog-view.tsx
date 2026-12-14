"use client"

import * as React from "react"
import Link from "next/link"
import { AlertCircleIcon, ArrowRightIcon, BookXIcon, SearchIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LendBookDialog } from "@/components/lend-book-dialog"
import { useLibrary } from "@/components/library-store"
import { LoanStatusBadge } from "@/components/loan-status-badge"
import { books, coverUrl, formatDate, loanStatus, members } from "@/lib/library-data"

const genres = ["All", "Fiction", "Non-fiction", "Business", "Design & Tech"] as const

export function CatalogView() {
  const { activeLoans, availableCopies, checkIn } = useLibrary()
  const [query, setQuery] = React.useState("")
  const [genre, setGenre] = React.useState<string>("All")
  const [availableOnly, setAvailableOnly] = React.useState(false)

  const overdue = activeLoans.filter((l) => loanStatus(l) === "overdue")
  const dueSoon = activeLoans.filter((l) => loanStatus(l) === "due-soon")
  const onShelf = books.reduce((n, b) => n + availableCopies(b.id), 0)

  const q = query.trim().toLowerCase()
  const shown = books.filter(
    (b) =>
      (genre === "All" || b.genre === genre) &&
      (!availableOnly || availableCopies(b.id) > 0) &&
      (!q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q))
  )

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-2xl font-semibold">Catalog</h1>
          <p className="text-muted-foreground">
            {books.length} titles · {onShelf} on the shelf · {activeLoans.length} out with colleagues
          </p>
        </div>
      </div>

      {(overdue.length > 0 || dueSoon.length > 0) && (
        <Card className="ring-destructive/30">
          <CardContent className="flex flex-wrap items-center gap-4">
            <AlertCircleIcon className="size-5 text-destructive" />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="font-medium">
                {overdue.length} {overdue.length === 1 ? "book is" : "books are"} overdue, {dueSoon.length} due back this week
              </p>
              <p className="text-muted-foreground">
                {overdue
                  .map((l) => `${books.find((b) => b.id === l.bookId)?.title} (${members.find((m) => m.id === l.memberId)?.name})`)
                  .join(" · ")}
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/loans">
                Review loans
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-sm">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or author"
            className="pl-8"
          />
        </div>
        <Tabs value={genre} onValueChange={setGenre}>
          <TabsList>
            {genres.map((g) => (
              <TabsTrigger key={g} value={g}>{g}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <Button
          variant={availableOnly ? "secondary" : "ghost"}
          aria-pressed={availableOnly}
          onClick={() => setAvailableOnly((v) => !v)}
        >
          Available now
        </Button>
      </div>

      {shown.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon"><BookXIcon /></EmptyMedia>
            <EmptyTitle>No books match</EmptyTitle>
            <EmptyDescription>Try another title, author or genre.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {shown.map((book) => {
            const free = availableCopies(book.id)
            const loans = activeLoans
              .filter((l) => l.bookId === book.id)
              .sort((a, b) => a.due.localeCompare(b.due))
            const next = loans[0]
            const borrower = next && members.find((m) => m.id === next.memberId)
            return (
              <Card key={book.id} size="sm" className="pt-0">
                { }
                <img src={coverUrl(book)} alt={`Cover of ${book.title}`} className="aspect-2/3 w-full bg-muted object-cover" />
                <CardContent className="flex flex-1 flex-col gap-2">
                  <div className="flex flex-col gap-0.5">
                    <p className="line-clamp-2 font-medium leading-snug">{book.title}</p>
                    <p className="text-muted-foreground">{book.author}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1">
                    {free > 0 ? (
                      <Badge className="bg-chart-2/15 text-chart-2">
                        {book.copies > 1 ? `${free} of ${book.copies} available` : "Available"}
                      </Badge>
                    ) : (
                      next && <LoanStatusBadge loan={next} />
                    )}
                    <Badge variant="outline">Shelf {book.shelf}</Badge>
                  </div>
                  {free === 0 && borrower && (
                    <p className="text-xs text-muted-foreground">
                      With {borrower.name} · due {formatDate(next.due)}
                    </p>
                  )}
                  <div className="mt-auto pt-1">
                    {free > 0 ? (
                      <LendBookDialog
                        bookId={book.id}
                        trigger={<Button size="sm" className="w-full">Lend</Button>}
                      />
                    ) : (
                      <Button size="sm" variant="outline" className="w-full" onClick={() => checkIn(next.id)}>
                        Check in
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </>
  )
}
