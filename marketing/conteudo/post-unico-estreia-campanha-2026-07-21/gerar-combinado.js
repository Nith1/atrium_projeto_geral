const fs = require("fs")
const path = require("path")
const { chromium } = require("playwright")
const { gerarHtmlCombinado } = require("./template")

async function run() {
  const html = gerarHtmlCombinado({
    fotos: ["banner-com-capuz-original.png", "banner-sem-capuz-original.png"],
    qr: "qr-todas-campanhas.png",
    urgenciaTitulo: "Vagas por tempo limitado",
    urgenciaTexto: "Sinal de 50% garante a peça — oferta só durante a campanha.",
  })
  const htmlPath = path.join(__dirname, "banner-combinado.html")
  fs.writeFileSync(htmlPath, html)

  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1080, height: 2200 } })
  await page.goto("file://" + htmlPath)
  await page.waitForTimeout(300)

  const slide = await page.$(".slide")
  await slide.screenshot({ path: path.join(__dirname, "banner-combinado.png") })

  await browser.close()
  console.log("Renderizado: banner-combinado.png")
}

run()
