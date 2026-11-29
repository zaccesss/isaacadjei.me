import type { TILEntry } from "../index"

const _gh_api_any_endpoint: TILEntry = {
    id: "gh-api-any-endpoint",
    title: "gh api can call any GitHub REST endpoint with your existing login",
    date: "2026-11-29",
    category: "GitHub",
    published: true,
    body: "[`gh api`](https://cli.github.com/manual/gh_api) sends an authenticated request to any REST path, so anything the API can do is one command away without copying tokens around. The `{owner}`, `{repo}` and `{branch}` placeholders are filled in from the repository you are standing in. The method is GET by default and switches to POST once you add fields with `-f` or `-F`. `--paginate` follows every page and `--jq` filters the JSON, which covers most scripting without extra tools.",
    detail: [
      {
        type: "code",
        lang: "bash",
        code: `# every label name, across all pages
gh api repos/{owner}/{repo}/labels --paginate --jq '.[].name'

# create an issue: adding fields makes it a POST
gh api repos/{owner}/{repo}/issues -f title='Flaky upload test' -f body='Fails about one run in ten.'

# change a setting: say the method when it is not POST
gh api -X PATCH repos/{owner}/{repo} -F has_wiki=false`,
        caption: "Read, create and update from one command",
      },
      {
        type: "note",
        text: "`-f` always sends a string, while `-F` converts `true`, `false`, numbers and `null`. It also reads a file when the value starts with `@`. Use `-F` for booleans or the API sees the text \"false\".",
      },
    ],
    tags: ["GitHub", "CLI", "automation"],
    source: { label: "GitHub CLI manual: gh api", url: "https://cli.github.com/manual/gh_api" },
  }

export default _gh_api_any_endpoint
