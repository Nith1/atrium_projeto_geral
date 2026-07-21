const fs = require("fs")
const path = require("path")
const { chromium } = require("playwright")
const { gerarHtml } = require("./template")

const VARIANTES = [
  {
    nome: "sem-capuz",
    foto: "banner-sem-capuz-original.png",
    qr: "qr-sem-capuz.png",
    urgenciaTitulo: "Restam apenas 10 vagas",
    urgenciaTexto: "Sinal de 50% garante a peça — oferta só durante a campanha.",
  },
  {
    nome: "com-capuz",
    foto: "banner-com-capuz-original.png",
    qr: "qr-com-capuz.png",
    urgenciaTitulo: "Pré-venda até 30/07",
    urgenciaTexto: "Sinal de 50% garante a peça — oferta só durante a campanha.",
  },
]

async function run() {
  const browser = await chromium.launch()

  for (const variante of VARIANTES) {
    const html = gerarHtml(variante)
    const htmlPath = path.join(__dirname, `banner-${variante.nome}.html`)
    fs.writeFileSync(htmlPath, html)

    const page = await browser.newPage({ viewport: { width: 1080, height: 1600 } })
    await page.goto("file://" + htmlPath)
    await page.waitForTimeout(300)

    const slide = await page.$(".slide")
    const pngPath = path.join(__dirname, `banner-${variante.nome}.png`)
    await slide.screenshot({ path: pngPath })
    await page.close()

    console.log("Renderizado:", pngPath)
  }

  await browser.close()
}

run()
