"use client"
import Script from "next/script"
import { useEffect, useSyncExternalStore } from "react"
import { usePathname } from "next/navigation"
import { isOptedOut, watchOptOut } from "@/lib/analytics-choice"

export default function Analytics({ gaId, cfToken }: { gaId?: string; cfToken?: string }) {
  const pathname = usePathname()
  const optedOut = useSyncExternalStore(watchOptOut, isOptedOut, () => true)
  useEffect(() => {
    if (gaId) (window as unknown as Record<string, boolean>)[`ga-disable-${gaId}`] = optedOut
  }, [gaId, optedOut])
  return (
    <>
      {gaId && !optedOut && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      )}
      {cfToken && (
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          strategy="afterInteractive"
          data-cf-beacon={`{"token": "${cfToken}"}`}
        />
      )}
    </>
  )
}
