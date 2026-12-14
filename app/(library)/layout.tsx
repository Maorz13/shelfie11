import { AppHeader } from "@/components/app-header"
import { LibraryProvider } from "@/components/library-store"

export default function LibraryLayout({ children }: { children: React.ReactNode }) {
  return (
    <LibraryProvider>
      <div className="min-h-svh bg-background">
        <AppHeader />
        <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">{children}</main>
      </div>
    </LibraryProvider>
  )
}
