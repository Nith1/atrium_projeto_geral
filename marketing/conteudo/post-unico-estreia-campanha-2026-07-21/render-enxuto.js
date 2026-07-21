const path = require("path")
const { chromium } = require("playwright")

async function run() {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1080, height: 1400 } })
  await page.goto("file://" + path.join(__dirname, "banner-enxuto.html"))
  await page.waitForTimeout(300)

  const slide = await page.$(".slide")
  await slide.screenshot({ path: path.join(__dirname, "banner-enxuto.png") })

  await browser.close()
  console.log("Renderizado: banner-enxuto.png")
}

run()
