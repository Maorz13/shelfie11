"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BookOpenIcon, PlusIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLibrary } from "@/components/library-store"
import { LendBookDialog } from "@/components/lend-book-dialog"
import { loanStatus } from "@/lib/library-data"

const nav = [
  { href: "/", label: "Catalog" },
  { href: "/loans", label: "Loans" },
  { href: "/members", label: "Members" },
]

export function AppHeader() {
  const pathname = usePathname()
  const { activeLoans } = useLibrary()
  const overdue = activeLoans.filter((l) => loanStatus(l) === "overdue").length

  return (
    <header className="sticky top-0 z-10 border-b bg-background">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-3">
        <Link href="/" className="flex items-center gap-2 font-heading text-lg font-semibold">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BookOpenIcon className="size-4" />
          </span>
          Shelfie
        </Link>
        <nav className="flex items-center gap-1">
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
            return (
              <Button key={item.href} asChild variant={active ? "secondary" : "ghost"}>
                <Link href={item.href} aria-current={active ? "page" : undefined}>
                  {item.label}
                  {item.href === "/loans" && overdue > 0 && (
                    <Badge variant="destructive">{overdue} overdue</Badge>
                  )}
                </Link>
              </Button>
            )
          })}
        </nav>
        <div className="ml-auto">
          <LendBookDialog
            trigger={
              <Button variant="secondary">
                <PlusIcon data-icon="inline-start" />
                Lend a book
              </Button>
            }
          />
        </div>
      </div>
    </header>
  )
}
