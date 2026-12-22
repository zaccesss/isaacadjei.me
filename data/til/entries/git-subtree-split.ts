import type { TILEntry } from "../index"

const _git_subtree_split: TILEntry = {
    id: "git-subtree-split",
    title: "git subtree split can publish one folder as its own repository",
    date: "2026-12-20",
    category: "Git",
    published: true,
    body: "[`git subtree split --prefix=<folder>`](https://github.com/git/git/blob/master/contrib/subtree/git-subtree.adoc) builds a new history containing only the commits that touched that folder, with the folder's contents moved to the root. Push that branch to a separate repository and the folder becomes a project of its own, history included. Repeated splits of the same history produce identical commit IDs, so publishing again after new commits is a plain fast-forward. That is how the [MELOPHOS](https://melophos.com) monorepo publishes read-only copies of its components.",
    detail: [
      {
        type: "code",
        lang: "bash",
        code: `git subtree split --prefix=firmware --branch publish-firmware
git push https://github.com/example/firmware.git publish-firmware:main`,
        caption: "Split one folder into its own branch, then push it as another repository's main",
      },
      {
        type: "note",
        text: "Splitting needs the full history, so a CI job must check out with `fetch-depth: 0`. A shallow clone splits only the commits it can see and produces a different history from a full clone.",
      },
    ],
    tags: ["git", "monorepo", "open source"],
    source: { label: "git-subtree documentation", url: "https://github.com/git/git/blob/master/contrib/subtree/git-subtree.adoc" },
    project: { name: "MELOPHOS", url: "https://melophos.com", slug: "melophos" },
    series: "Git in practice",
    seriesPart: 3,
  }

export default _git_subtree_split
