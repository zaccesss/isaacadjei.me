import { readdirSync, readFileSync, statSync } from "node:fs"
import { dirname, join, relative } from "node:path"
import ts from "typescript"
import { describe, expect, it } from "vitest"

const ROOT = join(__dirname, "..", "..", "..")
const walk = (dir: string): string[] => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name)
  return statSync(path).isDirectory() ? walk(path) : /\.tsx?$/.test(name) ? [path] : []
})
const sources = new Map(["app", "components", "hooks", "lib"].flatMap((d) => walk(join(ROOT, d))).map((f) => [f, readFileSync(f, "utf8")]))
const servers = new Set([...sources].filter(([, text]) => /^\s*(?:\/\/.*\n)*\s*"use server"/.test(text)).map(([f]) => f))
const readsOnServer = /(?:^|\/)(?:page|layout|route)\.tsx?$|\/FinanceGate\.tsx$/

function find(from: string, spec: string): string | undefined {
  const base = spec.startsWith("@/") ? join(ROOT, spec.slice(2)) : spec.startsWith(".") ? join(dirname(from), spec) : null
  return base ? [`${base}.ts`, `${base}.tsx`].find((p) => sources.has(p)) : undefined
}

type Call = { place: string; name: string; node: ts.CallExpression }

const calls: Call[] = [...sources].flatMap(([file, text]) => {
  if (servers.has(file) || readsOnServer.test(file) || !text.includes("actions")) return []
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS)
  const actions = new Set(source.statements.flatMap((s) => {
    if (!ts.isImportDeclaration(s) || s.importClause?.isTypeOnly || !servers.has(find(file, (s.moduleSpecifier as ts.StringLiteral).text) ?? "")) return []
    const names = s.importClause?.namedBindings
    return names && ts.isNamedImports(names) ? names.elements.filter((e) => !e.isTypeOnly).map((e) => e.name.text) : []
  }))
  const found: Call[] = []
  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && actions.has(node.expression.text)) {
      const line = source.getLineAndCharacterOfPosition(node.getStart()).line + 1
      found.push({ place: `${relative(ROOT, file)}:${line} ${node.expression.text}`, name: node.expression.text, node })
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return found
})

function answered(call: ts.CallExpression): boolean {
  for (let n: ts.Node = call; n.parent; n = n.parent) {
    if (ts.isTryStatement(n.parent) && n.parent.tryBlock === n && n.parent.catchClause) return true
    if (ts.isPropertyAccessExpression(n.parent) && n.parent.name.text === "catch") return true
  }
  return false
}
const awaited = (call: ts.CallExpression) => {
  let n: ts.Node = call
  while (ts.isParenthesizedExpression(n.parent) || ts.isConditionalExpression(n.parent)) n = n.parent
  return ts.isAwaitExpression(n.parent)
}

describe("saves on the dashboard", () => {
  it("finds the pages that save", () => {
    expect(servers.size).toBeGreaterThan(20)
    expect(calls.length).toBeGreaterThan(250)
  })

  it("has an answer for a save that never comes back", () => {
    const bare = calls.filter(({ node }) => awaited(node) && !answered(node)).map((c) => c.place)
    expect(bare, "add .catch(noReply) from lib/core/save-result").toEqual([])
  })

  it("saves a new row under the id it is shown with", () => {
    const strays = calls.filter(({ name, node }) => {
      if (!/^(?:create|add)[A-Z]/.test(name)) return false
      for (let n: ts.Node = node; n.parent; n = n.parent) {
        if (!ts.isBlock(n) || !ts.isFunctionLike(n.parent)) continue
        const row = n.statements.filter(ts.isVariableStatement).flatMap((s) => [...s.declarationList.declarations])
          .find((d) => d.initializer && ts.isObjectLiteralExpression(d.initializer) && d.initializer.properties.some((p) => p.getText() === "id: crypto.randomUUID()"))
        if (row) return !new RegExp(`\\b${row.name.getText()}\\b`).test(node.arguments.map((a) => a.getText()).join(" "))
      }
      return false
    }).map((c) => c.place)
    expect(strays, "send the row's own id with the save").toEqual([])
  })
})
