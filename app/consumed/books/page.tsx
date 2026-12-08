import type { Metadata } from "next"
import { sharePage } from "@/lib/content/share-image"
import { pageCard } from "@/lib/content/page-cards"
import { Suspense } from "react"
import BooksContent from "./BooksContent"
import { books, consumedTotals } from "@/data/consumed"
import { consumedItemsForPage } from "@/data/consumed/summary"

export const revalidate = 604800

export const metadata: Metadata = sharePage({
  title: "Books",
  description: "Books read or worked through this year across engineering, software, science and life.",
  alternates: { canonical: "https://isaacadjei.me/consumed/books" },
}, { image: pageCard("/consumed/books") })

export default function BooksPage() {
  return (
    <Suspense>
      <BooksContent books={consumedItemsForPage(books)} totals={consumedTotals()} />
    </Suspense>
  )
}
