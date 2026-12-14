// Shared mock data for every page, so a book or loan has the same state everywhere.

export const TODAY = "2026-10-25"
export const LOAN_DAYS = 21

export type Book = {
  id: string
  title: string
  author: string
  genre: "Fiction" | "Non-fiction" | "Business" | "Design & Tech"
  isbn: string
  copies: number
  shelf: string
}

export type Member = {
  id: string
  name: string
  team: string
  email: string
  photo: string
}

export type Loan = {
  id: string
  bookId: string
  memberId: string
  borrowed: string
  due: string
  returned?: string
  reminded?: boolean
}

export const books: Book[] = [
  { id: "b1", title: "Project Hail Mary", author: "Andy Weir", genre: "Fiction", isbn: "9780593135204", copies: 2, shelf: "A2" },
  { id: "b2", title: "The Midnight Library", author: "Matt Haig", genre: "Fiction", isbn: "9780525559474", copies: 1, shelf: "A1" },
  { id: "b3", title: "Educated", author: "Tara Westover", genre: "Non-fiction", isbn: "9780399590504", copies: 1, shelf: "B1" },
  { id: "b4", title: "Atomic Habits", author: "James Clear", genre: "Business", isbn: "9780735211292", copies: 2, shelf: "C1" },
  { id: "b5", title: "Sapiens", author: "Yuval Noah Harari", genre: "Non-fiction", isbn: "9780062316097", copies: 1, shelf: "B2" },
  { id: "b6", title: "Klara and the Sun", author: "Kazuo Ishiguro", genre: "Fiction", isbn: "9780593318171", copies: 1, shelf: "A1" },
  { id: "b7", title: "Thinking, Fast and Slow", author: "Daniel Kahneman", genre: "Business", isbn: "9780374533557", copies: 1, shelf: "C2" },
  { id: "b8", title: "The Design of Everyday Things", author: "Don Norman", genre: "Design & Tech", isbn: "9780465050659", copies: 2, shelf: "D1" },
  { id: "b9", title: "Circe", author: "Madeline Miller", genre: "Fiction", isbn: "9780316556347", copies: 1, shelf: "A3" },
  { id: "b10", title: "The Pragmatic Programmer", author: "David Thomas & Andrew Hunt", genre: "Design & Tech", isbn: "9780135957059", copies: 1, shelf: "D2" },
  { id: "b11", title: "Tomorrow, and Tomorrow, and Tomorrow", author: "Gabrielle Zevin", genre: "Fiction", isbn: "9780593321201", copies: 1, shelf: "A3" },
  { id: "b12", title: "Lessons in Chemistry", author: "Bonnie Garmus", genre: "Fiction", isbn: "9780385547345", copies: 1, shelf: "A2" },
  { id: "b13", title: "Born a Crime", author: "Trevor Noah", genre: "Non-fiction", isbn: "9780399588174", copies: 1, shelf: "B1" },
  { id: "b14", title: "Shoe Dog", author: "Phil Knight", genre: "Business", isbn: "9781501135910", copies: 1, shelf: "C1" },
  { id: "b15", title: "Where the Crawdads Sing", author: "Delia Owens", genre: "Fiction", isbn: "9780735219090", copies: 1, shelf: "A2" },
  { id: "b16", title: "The Seven Husbands of Evelyn Hugo", author: "Taylor Jenkins Reid", genre: "Fiction", isbn: "9781501161933", copies: 1, shelf: "A3" },
]

export const members: Member[] = [
  { id: "m1", name: "Priya Raman", team: "Engineering", email: "priya@northwind.co", photo: "https://i.pravatar.cc/96?img=47" },
  { id: "m2", name: "Daniel Okafor", team: "Sales", email: "daniel@northwind.co", photo: "https://i.pravatar.cc/96?img=12" },
  { id: "m3", name: "Sofia Lindqvist", team: "Design", email: "sofia@northwind.co", photo: "https://i.pravatar.cc/96?img=45" },
  { id: "m4", name: "Marcus Chen", team: "Finance", email: "marcus@northwind.co", photo: "https://i.pravatar.cc/96?img=59" },
  { id: "m5", name: "Hannah Weiss", team: "People", email: "hannah@northwind.co", photo: "https://i.pravatar.cc/96?img=32" },
  { id: "m6", name: "Tomás Rivera", team: "Engineering", email: "tomas@northwind.co", photo: "https://i.pravatar.cc/96?img=68" },
  { id: "m7", name: "Aisha Bello", team: "Marketing", email: "aisha@northwind.co", photo: "https://i.pravatar.cc/96?img=26" },
  { id: "m8", name: "Liam O'Connor", team: "Support", email: "liam@northwind.co", photo: "https://i.pravatar.cc/96?img=53" },
  { id: "m9", name: "Yuki Tanaka", team: "Design", email: "yuki@northwind.co", photo: "https://i.pravatar.cc/96?img=44" },
  { id: "m10", name: "Grace Mensah", team: "Operations", email: "grace@northwind.co", photo: "https://i.pravatar.cc/96?img=20" },
  { id: "m11", name: "Noah Feldman", team: "Sales", email: "noah@northwind.co", photo: "https://i.pravatar.cc/96?img=15" },
  { id: "m12", name: "Elena Petrova", team: "Engineering", email: "elena@northwind.co", photo: "https://i.pravatar.cc/96?img=49" },
]

export const initialLoans: Loan[] = [
  // Active
  { id: "l1", bookId: "b3", memberId: "m2", borrowed: "2026-09-22", due: "2026-10-13" },
  { id: "l2", bookId: "b7", memberId: "m4", borrowed: "2026-09-29", due: "2026-10-20", reminded: true },
  { id: "l3", bookId: "b9", memberId: "m8", borrowed: "2026-10-01", due: "2026-10-22" },
  { id: "l4", bookId: "b1", memberId: "m1", borrowed: "2026-10-06", due: "2026-10-27" },
  { id: "l5", bookId: "b11", memberId: "m3", borrowed: "2026-10-08", due: "2026-10-29" },
  { id: "l6", bookId: "b4", memberId: "m7", borrowed: "2026-10-10", due: "2026-10-31" },
  { id: "l7", bookId: "b2", memberId: "m9", borrowed: "2026-10-14", due: "2026-11-04" },
  { id: "l8", bookId: "b10", memberId: "m6", borrowed: "2026-10-16", due: "2026-11-06" },
  { id: "l9", bookId: "b12", memberId: "m5", borrowed: "2026-10-20", due: "2026-11-10" },
  { id: "l10", bookId: "b8", memberId: "m12", borrowed: "2026-10-21", due: "2026-11-11" },
  // Returned — reading history
  { id: "h1", bookId: "b5", memberId: "m1", borrowed: "2026-08-03", due: "2026-08-24", returned: "2026-08-20" },
  { id: "h2", bookId: "b6", memberId: "m1", borrowed: "2026-09-01", due: "2026-09-22", returned: "2026-09-25" },
  { id: "h3", bookId: "b14", memberId: "m2", borrowed: "2026-08-11", due: "2026-09-01", returned: "2026-08-30" },
  { id: "h4", bookId: "b8", memberId: "m3", borrowed: "2026-07-14", due: "2026-08-04", returned: "2026-08-01" },
  { id: "h5", bookId: "b16", memberId: "m3", borrowed: "2026-09-02", due: "2026-09-23", returned: "2026-09-18" },
  { id: "h6", bookId: "b13", memberId: "m4", borrowed: "2026-08-18", due: "2026-09-08", returned: "2026-09-06" },
  { id: "h7", bookId: "b15", memberId: "m5", borrowed: "2026-09-08", due: "2026-09-29", returned: "2026-09-27" },
  { id: "h8", bookId: "b7", memberId: "m6", borrowed: "2026-07-21", due: "2026-08-11", returned: "2026-08-15" },
  { id: "h9", bookId: "b4", memberId: "m6", borrowed: "2026-09-01", due: "2026-09-22", returned: "2026-09-20" },
  { id: "h10", bookId: "b2", memberId: "m7", borrowed: "2026-08-25", due: "2026-09-15", returned: "2026-09-12" },
  { id: "h11", bookId: "b1", memberId: "m9", borrowed: "2026-08-04", due: "2026-08-25", returned: "2026-08-22" },
  { id: "h12", bookId: "b9", memberId: "m10", borrowed: "2026-09-10", due: "2026-10-01", returned: "2026-09-30" },
  { id: "h13", bookId: "b3", memberId: "m11", borrowed: "2026-08-12", due: "2026-09-02", returned: "2026-09-01" },
  { id: "h14", bookId: "b5", memberId: "m12", borrowed: "2026-09-05", due: "2026-09-26", returned: "2026-09-24" },
  { id: "h15", bookId: "b12", memberId: "m1", borrowed: "2026-07-01", due: "2026-07-22", returned: "2026-07-19" },
]

export function coverUrl(book: Book) {
  return `https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg`
}

function toUtc(date: string) {
  const [y, m, d] = date.split("-").map(Number)
  return Date.UTC(y, m - 1, d)
}

/** Days from today until `date` (negative when it's in the past). */
export function daysFromToday(date: string) {
  return Math.round((toUtc(date) - toUtc(TODAY)) / 86_400_000)
}

export function addDays(date: string, days: number) {
  return new Date(toUtc(date) + days * 86_400_000).toISOString().slice(0, 10)
}

export function formatDate(date: string) {
  return new Date(toUtc(date)).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
}

export type LoanStatus = "overdue" | "due-soon" | "on-time" | "returned"

export function loanStatus(loan: Loan): LoanStatus {
  if (loan.returned) return "returned"
  const days = daysFromToday(loan.due)
  if (days < 0) return "overdue"
  if (days <= 7) return "due-soon"
  return "on-time"
}

export function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("")
}
