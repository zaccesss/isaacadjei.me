"use client"

import { useEffect } from "react"
import { monthChoices } from "@/lib/content/archive-dates"
import { LIST_PAGE_SIZES, resolvePageSize, usePageSize } from "./Pagination"
import { useListQuery, type ListQuery } from "./useListQuery"

export function useDatedQuery(dates: string[]) {
  const query = useListQuery("newest")
  const year = query.get("year")
  const month = query.get("month")
  const choices = monthChoices(dates, year)
  const invalid = !!month && !choices.some(choice => choice.value === month)
  const { update } = query
  useEffect(() => {
    if (invalid) update({ month: null }, { replace: true })
  }, [invalid, update])
  return { query, year, month: invalid ? "" : month, choices }
}

export function useWritingSize(key: string, query: ListQuery) {
  const [stored, save] = usePageSize(key, LIST_PAGE_SIZES)
  const size = resolvePageSize(query.get("size"), LIST_PAGE_SIZES, stored)
  const setSize = (n: number) => {
    save(n)
    query.update({ size: String(n) })
  }
  return [size, setSize] as const
}
