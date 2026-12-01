import { describe, expect, it } from "vitest"
import { readFileSync } from "node:fs"

describe("About-the-Product video", () => {
  it("renders an accessible native player for the published product video", () => {
    const source = readFileSync(new URL("./main.js", import.meta.url), "utf8")

    expect(source).toContain('class="product-video"')
    expect(source).toContain('controls preload="metadata"')
    expect(source).toContain('videos/about-the-product.mp4')
    expect(source).toContain('sections.product.videoTitle')
  })
})
