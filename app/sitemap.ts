import { MetadataRoute } from "next"
import { releases } from "@/data/changelog/releases"
import { liveReleases } from "@/lib/content/archive"
import { getPublishedPosts } from "@/data/blog"
import { getPublishedTILEntries } from "@/data/til"
import { getPublishedNotes } from "@/data/notes"
import { getPublishedIssues } from "@/data/newsletter"
import { projects } from "@/data/projects"
import { publications } from "@/data/respub"
import { books as allBooks, videos as allVideos, podcasts as allPodcasts, articles as allArticles, resources as allResources, others as allOthers, artists, liveConsumed } from "@/data/consumed"
import { normTag, consumedSlug } from "@/lib/content/tags"
import { SITE_URL } from "@/lib/constants"

function projectDate(dateStr: string): Date {
  if (dateStr.endsWith("Present")) return new Date()
  const year = dateStr.split(" - ")[0].trim()
  return new Date(`${year}-01-01`)
}

import { CONSUMED_COLLECTIONS } from "@/data/consumed/collections"

export default function sitemap(): MetadataRoute.Sitemap {
  const versions = liveReleases(releases)
  const books = liveConsumed(allBooks)
  const videos = liveConsumed(allVideos)
  const podcasts = liveConsumed(allPodcasts)
  const articles = liveConsumed(allArticles)
  const resources = liveConsumed(allResources)
  const others = liveConsumed(allOthers)
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL,                                    lastModified: new Date("2026-05-15"), changeFrequency: "monthly", priority: 1    },
    { url: `${SITE_URL}/about`,                         lastModified: new Date("2026-04-01"), changeFrequency: "monthly", priority: 0.9  },
    { url: `${SITE_URL}/projects`,                      lastModified: new Date("2026-05-13"), changeFrequency: "monthly", priority: 0.8  },
    { url: `${SITE_URL}/experience`,                    lastModified: new Date("2026-04-01"), changeFrequency: "monthly", priority: 0.8  },
    { url: `${SITE_URL}/skills`,                        lastModified: new Date("2026-04-01"), changeFrequency: "monthly", priority: 0.7  },
    { url: `${SITE_URL}/blog`,                          lastModified: new Date("2026-05-14"), changeFrequency: "weekly",  priority: 0.7  },
    { url: `${SITE_URL}/blog/archive`,                  lastModified: new Date("2026-11-12"), changeFrequency: "monthly", priority: 0.4  },
    { url: `${SITE_URL}/contact`,                       lastModified: new Date("2026-04-01"), changeFrequency: "yearly",  priority: 0.5  },
    { url: `${SITE_URL}/links`,                         lastModified: new Date("2026-04-01"), changeFrequency: "monthly", priority: 0.4  },
    { url: `${SITE_URL}/notes`,                         lastModified: new Date("2026-05-29"), changeFrequency: "monthly", priority: 0.6  },
    { url: `${SITE_URL}/lab`,                           lastModified: new Date("2026-05-15"), changeFrequency: "monthly", priority: 0.5  },
    { url: `${SITE_URL}/stats`,                         lastModified: new Date("2026-08-19"), changeFrequency: "daily",   priority: 0.5  },
    { url: `${SITE_URL}/open-source`,                   lastModified: new Date("2026-10-21"), changeFrequency: "weekly",  priority: 0.5  },
    { url: `${SITE_URL}/stats/github`,                  lastModified: new Date("2026-08-19"), changeFrequency: "daily",   priority: 0.4  },
    { url: `${SITE_URL}/stats/coding`,                  lastModified: new Date("2026-08-19"), changeFrequency: "daily",   priority: 0.4  },
    { url: `${SITE_URL}/stats/music`,                   lastModified: new Date("2026-08-19"), changeFrequency: "daily",   priority: 0.4  },
    { url: `${SITE_URL}/stats/applications`,            lastModified: new Date("2026-08-19"), changeFrequency: "daily",   priority: 0.4  },
    { url: `${SITE_URL}/stats/gaming`,                  lastModified: new Date("2026-08-19"), changeFrequency: "daily",   priority: 0.4  },
    { url: `${SITE_URL}/stats/writing`,                 lastModified: new Date("2026-09-25"), changeFrequency: "weekly",  priority: 0.4  },
    { url: `${SITE_URL}/stats/research`,                lastModified: new Date("2026-11-10"), changeFrequency: "weekly",  priority: 0.4  },
    { url: `${SITE_URL}/stats/releases`,                lastModified: new Date("2026-11-10"), changeFrequency: "weekly",  priority: 0.4  },
    { url: `${SITE_URL}/newsletter`,                    lastModified: new Date("2026-05-29"), changeFrequency: "yearly",  priority: 0.5  },
    { url: `${SITE_URL}/feeds`,                         lastModified: new Date("2026-10-08"), changeFrequency: "yearly",  priority: 0.4  },
    { url: `${SITE_URL}/now`,                           lastModified: new Date("2026-05-29"), changeFrequency: "weekly",  priority: 0.7  },
    { url: `${SITE_URL}/consumed`,                      lastModified: new Date("2026-06-17"), changeFrequency: "weekly",  priority: 0.6  },
    { url: `${SITE_URL}/consumed/videos`,               lastModified: new Date("2026-06-17"), changeFrequency: "weekly",  priority: 0.5  },
    { url: `${SITE_URL}/consumed/podcasts`,             lastModified: new Date("2026-06-17"), changeFrequency: "weekly",  priority: 0.5  },
    { url: `${SITE_URL}/consumed/books`,                lastModified: new Date("2026-06-17"), changeFrequency: "weekly",  priority: 0.5  },
    { url: `${SITE_URL}/consumed/music`,                lastModified: new Date("2026-06-17"), changeFrequency: "monthly", priority: 0.4  },
    { url: `${SITE_URL}/consumed/resources`,            lastModified: new Date("2026-06-17"), changeFrequency: "weekly",  priority: 0.5  },
    { url: `${SITE_URL}/consumed/articles`,             lastModified: new Date("2026-06-17"), changeFrequency: "weekly",  priority: 0.5  },
    { url: `${SITE_URL}/consumed/others`,               lastModified: new Date("2026-06-17"), changeFrequency: "weekly",  priority: 0.5  },
    { url: `${SITE_URL}/install`,                       lastModified: new Date("2026-11-06"), changeFrequency: "weekly", priority: 0.6  },
    { url: `${SITE_URL}/releases`,                      lastModified: new Date("2026-12-05"), changeFrequency: "daily",  priority: 0.5  },
    { url: `${SITE_URL}/projects/map`,                  lastModified: new Date("2026-12-05"), changeFrequency: "monthly", priority: 0.5  },
    { url: `${SITE_URL}/bio`,                           lastModified: new Date("2026-12-06"), changeFrequency: "monthly", priority: 0.5  },
    { url: `${SITE_URL}/uses`,                          lastModified: new Date("2026-05-29"), changeFrequency: "monthly", priority: 0.5  },
    { url: `${SITE_URL}/ai`,                            lastModified: new Date("2026-11-12"), changeFrequency: "yearly",  priority: 0.4  },
    { url: `${SITE_URL}/changelog`, lastModified: versions[0]?.date, changeFrequency: "weekly", priority: 0.5 },
    ...versions.map(r => ({ url: `${SITE_URL}/changelog/${r.version}`, lastModified: r.date })),
    { url: `${SITE_URL}/colophon`,                      lastModified: new Date("2026-05-29"), changeFrequency: "yearly",  priority: 0.4  },
    { url: `${SITE_URL}/all-pages`,                     lastModified: new Date("2026-11-10"), changeFrequency: "monthly", priority: 0.4  },
    { url: `${SITE_URL}/security-policy`,               lastModified: new Date("2026-11-02"), changeFrequency: "yearly",  priority: 0.3  },
    { url: `${SITE_URL}/contribute`,                    lastModified: new Date("2026-11-02"), changeFrequency: "yearly",  priority: 0.4  },
    { url: `${SITE_URL}/code-of-conduct`,               lastModified: new Date("2026-07-11"), changeFrequency: "yearly",  priority: 0.3  },
    { url: `${SITE_URL}/ai-policy`,                     lastModified: new Date("2026-11-02"), changeFrequency: "yearly",  priority: 0.3  },
    { url: `${SITE_URL}/accessibility`,                 lastModified: new Date("2026-11-10"), changeFrequency: "yearly",  priority: 0.3  },
    { url: `${SITE_URL}/copyright`,                    lastModified: new Date("2026-10-06"), changeFrequency: "yearly",  priority: 0.3  },
    { url: `${SITE_URL}/disclaimer`,                   lastModified: new Date("2026-10-06"), changeFrequency: "yearly",  priority: 0.3  },
    { url: `${SITE_URL}/friends`,                      lastModified: new Date("2026-11-10"), changeFrequency: "yearly",  priority: 0.3  },
    { url: `${SITE_URL}/book`,                         lastModified: new Date("2026-10-06"), changeFrequency: "yearly",  priority: 0.3  },
    { url: `${SITE_URL}/guestbook`,                    lastModified: new Date("2026-11-10"), changeFrequency: "weekly",  priority: 0.3  },
    { url: `${SITE_URL}/support`,                       lastModified: new Date("2026-11-02"), changeFrequency: "yearly",  priority: 0.4  },
    { url: `${SITE_URL}/hall-of-fame`,                  lastModified: new Date("2026-04-01"), changeFrequency: "yearly",  priority: 0.3  },
    { url: `${SITE_URL}/publications`,           lastModified: new Date("2026-11-10"), changeFrequency: "monthly", priority: 0.7  },
    { url: `${SITE_URL}/research`,         lastModified: new Date("2026-11-10"), changeFrequency: "monthly", priority: 0.7  },
    { url: `${SITE_URL}/til`,             lastModified: new Date("2026-06-16"), changeFrequency: "weekly",  priority: 0.6  },
    { url: `${SITE_URL}/tags`,            lastModified: new Date("2026-06-18"), changeFrequency: "weekly",  priority: 0.6  },
    { url: `${SITE_URL}/search`,          lastModified: new Date("2026-06-18"), changeFrequency: "monthly", priority: 0.5  },
  ]

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.id}`,
    lastModified: projectDate(project.date),
    changeFrequency: "monthly",
    priority: project.featured ? 0.8 : 0.6,
  }))

  const blogRoutes: MetadataRoute.Sitemap = getPublishedPosts()
    .map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "monthly",
      priority: 0.6,
    }))

  const tilRoutes: MetadataRoute.Sitemap = getPublishedTILEntries()
    .map((entry) => ({
      url: `${SITE_URL}/til/${entry.id}`,
      lastModified: new Date(entry.date),
      changeFrequency: "never" as const,
      priority: 0.5,
    }))

  const pubRoutes: MetadataRoute.Sitemap = publications.map((pub) => ({
    url: `${SITE_URL}/publications/${pub.id}`,
    lastModified: new Date(pub.year, (pub.month ?? 1) - 1, 1),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }))

  const notePostRoutes: MetadataRoute.Sitemap = getPublishedNotes().map((post) => ({
    url: `${SITE_URL}/notes/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "never" as const,
    priority: 0.5,
  }))

  const issueRoutes: MetadataRoute.Sitemap = getPublishedIssues().map((issue) => ({
    url: `${SITE_URL}/newsletter/${issue.slug}`,
    lastModified: new Date(issue.date),
    changeFrequency: "never" as const,
    priority: 0.5,
  }))

  const tagSlugs = new Set<string>()
  for (const post of getPublishedPosts()) post.tags.forEach((t) => tagSlugs.add(normTag(t)))
  for (const til of getPublishedTILEntries()) til.tags?.forEach((t) => tagSlugs.add(normTag(t)))
  for (const post of getPublishedNotes()) post.tags.forEach((t) => tagSlugs.add(normTag(t)))
  for (const project of projects) project.technologies.forEach((t) => tagSlugs.add(normTag(t)))
  for (const pub of publications) pub.keywords?.forEach((t) => tagSlugs.add(normTag(t)))
  for (const v of videos) v.tags.forEach((t) => tagSlugs.add(normTag(t)))
  for (const a of articles) a.tags.forEach((t) => tagSlugs.add(normTag(t)))
  for (const o of others) o.tags.forEach((t) => tagSlugs.add(normTag(t)))
  for (const b of books) tagSlugs.add(normTag(b.genre))
  for (const r of resources) tagSlugs.add(normTag(r.category))
  for (const a of artists) tagSlugs.add(normTag(a.genre))

  const tagRoutes: MetadataRoute.Sitemap = [...tagSlugs].map((slug) => ({
    url: `${SITE_URL}/tags/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.4,
  }))

  const consumedItemRoutes: MetadataRoute.Sitemap = [
    ...books.map((b) => ({ url: `${SITE_URL}/consumed/books/${consumedSlug(b.title)}`, changeFrequency: "yearly" as const, priority: 0.4 })),
    ...videos.map((v) => ({ url: `${SITE_URL}/consumed/videos/${consumedSlug(v.title)}`, changeFrequency: "yearly" as const, priority: 0.4 })),
    ...podcasts.map((p) => ({ url: `${SITE_URL}/consumed/podcasts/${consumedSlug(p.title)}`, changeFrequency: "yearly" as const, priority: 0.4 })),
    ...articles.map((a) => ({ url: `${SITE_URL}/consumed/articles/${consumedSlug(a.title)}`, changeFrequency: "yearly" as const, priority: 0.4 })),
    ...resources.map((r) => ({ url: `${SITE_URL}/consumed/resources/${consumedSlug(r.title)}`, changeFrequency: "yearly" as const, priority: 0.4 })),
    ...others.map((o) => ({ url: `${SITE_URL}/consumed/others/${consumedSlug(o.title)}`, changeFrequency: "yearly" as const, priority: 0.4 })),
    ...artists.map((a) => ({ url: `${SITE_URL}/consumed/music/${consumedSlug(a.name)}`, changeFrequency: "yearly" as const, priority: 0.4 })),
  ]

  const collectionRoutes: MetadataRoute.Sitemap = CONSUMED_COLLECTIONS.map((c) => ({
    url: `${SITE_URL}/consumed/collections/${c.slug}`,
    changeFrequency: "weekly",
    priority: 0.5,
  }))

  return [...staticRoutes, ...collectionRoutes, ...projectRoutes, ...blogRoutes, ...tilRoutes, ...notePostRoutes, ...issueRoutes, ...pubRoutes, ...tagRoutes, ...consumedItemRoutes]
}
