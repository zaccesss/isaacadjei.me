import { getPublishedNotes } from "@/data/notes"
import NotePostsBrowser from "./NotePostsBrowser"

export default function NotePostsList() {
  const notes = getPublishedNotes().map(({ slug, title, date, description, tags }) => ({ slug, title, date, description, tags }))
  if (notes.length === 0) return null

  return <NotePostsBrowser notes={notes} />
}
