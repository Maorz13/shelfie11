"use client"

import * as React from "react"

import {
  addDays,
  books,
  initialLoans,
  LOAN_DAYS,
  TODAY,
  type Loan,
} from "@/lib/library-data"

type LibraryStore = {
  loans: Loan[]
  activeLoans: Loan[]
  availableCopies: (bookId: string) => number
  lend: (bookId: string, memberId: string) => void
  checkIn: (loanId: string) => void
  renew: (loanId: string) => void
  remind: (loanId: string) => void
}

const LibraryContext = React.createContext<LibraryStore | null>(null)

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [loans, setLoans] = React.useState(initialLoans)

  const store = React.useMemo<LibraryStore>(() => {
    const activeLoans = loans.filter((l) => !l.returned)
    const update = (loanId: string, patch: (l: Loan) => Partial<Loan>) =>
      setLoans((prev) => prev.map((l) => (l.id === loanId ? { ...l, ...patch(l) } : l)))

    return {
      loans,
      activeLoans,
      availableCopies: (bookId) =>
        (books.find((b) => b.id === bookId)?.copies ?? 0) -
        activeLoans.filter((l) => l.bookId === bookId).length,
      lend: (bookId, memberId) =>
        setLoans((prev) => [
          {
            id: `l${prev.length + 1}-${bookId}`,
            bookId,
            memberId,
            borrowed: TODAY,
            due: addDays(TODAY, LOAN_DAYS),
          },
          ...prev,
        ]),
      checkIn: (loanId) => update(loanId, () => ({ returned: TODAY })),
      renew: (loanId) => update(loanId, (l) => ({ due: addDays(l.due < TODAY ? TODAY : l.due, 14), reminded: false })),
      remind: (loanId) => update(loanId, () => ({ reminded: true })),
    }
  }, [loans])

  return <LibraryContext.Provider value={store}>{children}</LibraryContext.Provider>
}

export function useLibrary() {
  const store = React.useContext(LibraryContext)
  if (!store) throw new Error("useLibrary must be used inside LibraryProvider")
  return store
}
