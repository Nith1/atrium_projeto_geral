const fs = require("fs")
const path = require("path")
const { chromium } = require("playwright")
const { gerarHtmlReplica } = require("./template")

async function run() {
  const html = gerarHtmlReplica({
    foto: "foto-recorte-sem-capuz.png",
    qr: "qr-todas-campanhas.png",
    precoDe: "150,00",
    precoPor: "130,00",
    vagasTitulo: "Enquanto durar o estoque",
    vagasTexto: "Sinal de 50% garante a peça — oferta só durante a campanha.",
    bullet1Titulo: "Tecido de alta resistência",
    bullet1Texto: "Conforto e durabilidade",
    bullet2Titulo: "Proteção e versatilidade",
    bullet2Texto: "Para toda missão",
  })
  const htmlPath = path.join(__dirname, "banner-replica-combat.html")
  fs.writeFileSync(htmlPath, html)

  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1080, height: 1500 } })
  await page.goto("file://" + htmlPath)
  await page.waitForTimeout(300)

  const slide = await page.$(".slide")
  await slide.screenshot({ path: path.join(__dirname, "banner-replica-combat.png") })

  await browser.close()
  console.log("Renderizado: banner-replica-combat.png")
}

run()
