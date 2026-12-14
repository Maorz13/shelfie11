"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLibrary } from "@/components/library-store"
import { addDays, books, formatDate, LOAN_DAYS, members, TODAY } from "@/lib/library-data"

export function LendBookDialog({
  bookId: fixedBookId,
  trigger,
}: {
  bookId?: string
  trigger?: React.ReactNode
}) {
  const { lend, availableCopies } = useLibrary()
  const [open, setOpen] = React.useState(false)
  const [bookId, setBookId] = React.useState(fixedBookId ?? "")
  const [memberId, setMemberId] = React.useState("")
  const [error, setError] = React.useState("")
  const available = books.filter((b) => availableCopies(b.id) > 0)
  const book = books.find((b) => b.id === (fixedBookId ?? bookId))

  function submit() {
    const id = fixedBookId ?? bookId
    if (!id || !memberId) {
      setError(!id ? "Pick a book to lend." : "Pick who is borrowing it.")
      return
    }
    lend(id, memberId)
    setOpen(false)
    setMemberId("")
    setBookId(fixedBookId ?? "")
    setError("")
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); setError("") }}>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button>
            <PlusIcon data-icon="inline-start" />
            Lend a book
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{book && fixedBookId ? `Lend “${book.title}”` : "Lend a book"}</DialogTitle>
          <DialogDescription>
            Due back {formatDate(addDays(TODAY, LOAN_DAYS))} — {LOAN_DAYS} days from today.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          {!fixedBookId && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="lend-book">Book</Label>
              <Select value={bookId} onValueChange={(v) => { setBookId(v); setError("") }}>
                <SelectTrigger id="lend-book" className="w-full">
                  <SelectValue placeholder="Choose an available book" />
                </SelectTrigger>
                <SelectContent>
                  {available.map((b) => (
                    <SelectItem key={b.id} value={b.id}>
                      {b.title} — {b.author}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
          <div className="flex flex-col gap-2">
            <Label htmlFor="lend-member">Borrower</Label>
            <Select value={memberId} onValueChange={(v) => { setMemberId(v); setError("") }}>
              <SelectTrigger id="lend-member" className="w-full">
                <SelectValue placeholder="Choose a colleague" />
              </SelectTrigger>
              <SelectContent>
                {members.map((m) => (
                  <SelectItem key={m.id} value={m.id}>
                    {m.name} · {m.team}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={submit}>Lend book</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
