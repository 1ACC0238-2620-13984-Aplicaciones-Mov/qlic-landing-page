import { describe, expect, it } from "vitest"
import { readFileSync } from "node:fs"

describe("About-the-Product video", () => {
  it("renders an accessible YouTube player for the published product video", () => {
    const source = readFileSync(new URL("./main.js", import.meta.url), "utf8")

    expect(source).toContain('class="product-video"')
    expect(source).toContain('https://www.youtube.com/embed/7ZnbcNBncN8')
    expect(source).toContain('allowfullscreen')
    expect(source).toContain('sections.product.videoTitle')
  })
})
