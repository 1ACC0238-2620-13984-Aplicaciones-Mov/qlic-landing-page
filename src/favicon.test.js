import { describe, expect, it } from "vitest"
import { readFileSync } from "node:fs"

describe("Qlic favicon", () => {
  it("declares the Qlic drop icon for browser tabs", () => {
    const document = readFileSync(new URL("../index.html", import.meta.url), "utf8")

    expect(document).toContain('rel="icon"')
    expect(document).toContain('href="/favicon.svg"')
  })
})
