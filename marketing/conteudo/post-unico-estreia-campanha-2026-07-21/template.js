function gerarHtml({ foto, qr, urgenciaTitulo, urgenciaTexto }) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', sans-serif; }

  .slide {
    width: 1080px;
    position: relative;
    background: #08070f;
  }

  .foto {
    width: 1080px;
    height: auto;
    display: block;
  }

  .painel {
    position: relative;
    padding: 70px 70px 60px 70px;
    display: flex;
    flex-direction: column;
    gap: 36px;
  }

  .ribbon {
    position: absolute;
    top: -30px;
    right: 60px;
    background: linear-gradient(135deg, #EF4444, #DC2626);
    color: #F2F1FA;
    font-size: 20px;
    font-weight: 800;
    letter-spacing: 0.04em;
    padding: 14px 28px;
    border-radius: 10px;
    box-shadow: 0 8px 24px rgba(220, 38, 38, 0.4);
    z-index: 3;
  }

  .linha-preco-urgencia {
    display: flex;
    gap: 28px;
    margin-top: 20px;
  }

  .preco-box {
    flex: 1;
    background: #131022;
    border: 1px solid rgba(230, 228, 255, 0.09);
    border-radius: 20px;
    padding: 32px 36px;
  }
  .preco-de {
    font-size: 22px;
    font-weight: 600;
    color: rgba(242, 241, 250, 0.45);
    text-decoration: line-through;
  }
  .preco-por-label {
    margin-top: 14px;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(242, 241, 250, 0.55);
  }
  .preco-por {
    font-size: 64px;
    font-weight: 900;
    letter-spacing: -0.03em;
    color: #818CF8;
    line-height: 1;
    margin-top: 6px;
  }
  .preco-tag {
    display: inline-block;
    margin-top: 18px;
    background: rgba(239, 68, 68, 0.15);
    color: #F87171;
    font-size: 16px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 8px 18px;
    border-radius: 999px;
  }

  .qr-box {
    width: 260px;
    background: #131022;
    border: 1px solid rgba(230, 228, 255, 0.09);
    border-radius: 20px;
    padding: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 14px;
  }
  .qr-box img { width: 170px; height: 170px; border-radius: 8px; }
  .qr-box span {
    font-size: 17px;
    font-weight: 600;
    color: rgba(242, 241, 250, 0.7);
    line-height: 1.4;
  }

  .urgencia-box {
    background: rgba(239, 68, 68, 0.08);
    border: 1px solid rgba(239, 68, 68, 0.35);
    border-radius: 20px;
    padding: 28px 32px;
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .urgencia-icon { font-size: 40px; flex-shrink: 0; }
  .urgencia-titulo {
    font-size: 24px;
    font-weight: 800;
    color: #F87171;
    text-transform: uppercase;
    letter-spacing: 0.02em;
  }
  .urgencia-texto {
    margin-top: 6px;
    font-size: 20px;
    font-weight: 500;
    color: rgba(242, 241, 250, 0.75);
  }

  .cta {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    background: #6366F1;
    color: #F2F1FA;
    font-size: 32px;
    font-weight: 800;
    letter-spacing: 0.01em;
    padding: 30px;
    border-radius: 18px;
  }

  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 10px;
  }
  .footer-logo { display: flex; align-items: center; gap: 12px; }
  .footer-logo img { width: 32px; }
  .footer-logo span {
    font-size: 20px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: rgba(242, 241, 250, 0.85);
  }
  .footer-url {
    font-size: 18px;
    font-weight: 600;
    color: rgba(242, 241, 250, 0.45);
  }
</style>
</head>
<body>

  <div class="slide">
    <img class="foto" src="${foto}" />

    <div class="painel">
      <div class="ribbon">★ ESTREIA DE CAMPANHA</div>

      <div class="linha-preco-urgencia">
        <div class="preco-box">
          <div class="preco-de">De R$ 150,00</div>
          <div class="preco-por-label">Por apenas</div>
          <div class="preco-por">R$ 130,00</div>
          <div class="preco-tag">Preço de lançamento</div>
        </div>

        <div class="qr-box">
          <img src="${qr}" />
          <span>Escaneie e garanta a sua</span>
        </div>
      </div>

      <div class="urgencia-box">
        <div class="urgencia-icon">⏱</div>
        <div>
          <div class="urgencia-titulo">${urgenciaTitulo}</div>
          <div class="urgencia-texto">${urgenciaTexto}</div>
        </div>
      </div>

      <div class="cta">GARANTA A SUA AGORA →</div>

      <div class="footer">
        <div class="footer-logo">
          <img src="atrium-icon.png" />
          <span>ATRIUM</span>
        </div>
        <div class="footer-url">atriumreserva.com.br</div>
      </div>
    </div>
  </div>

</body>
</html>`
}

function gerarHtmlCombinado({ fotos, qr, urgenciaTitulo, urgenciaTexto }) {
  const fotosHtml = fotos.map((foto) => `<img class="foto" src="${foto}" />`).join('<div class="divisor"></div>')

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', sans-serif; }

  .slide {
    width: 1080px;
    position: relative;
    background: #08070f;
  }

  .foto {
    width: 1080px;
    height: auto;
    display: block;
  }

  .divisor {
    height: 6px;
    background: linear-gradient(90deg, #6366F1, #818CF8);
  }

  .painel {
    position: relative;
    padding: 70px 70px 60px 70px;
    display: flex;
    flex-direction: column;
    gap: 36px;
  }

  .ribbon {
    position: absolute;
    top: -30px;
    right: 60px;
    background: linear-gradient(135deg, #EF4444, #DC2626);
    color: #F2F1FA;
    font-size: 20px;
    font-weight: 800;
    letter-spacing: 0.04em;
    padding: 14px 28px;
    border-radius: 10px;
    box-shadow: 0 8px 24px rgba(220, 38, 38, 0.4);
    z-index: 3;
  }

  .linha-preco-urgencia {
    display: flex;
    gap: 28px;
    margin-top: 20px;
  }

  .preco-box {
    flex: 1;
    background: #131022;
    border: 1px solid rgba(230, 228, 255, 0.09);
    border-radius: 20px;
    padding: 32px 36px;
  }
  .preco-versoes {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #818CF8;
    margin-bottom: 16px;
  }
  .preco-de {
    font-size: 22px;
    font-weight: 600;
    color: rgba(242, 241, 250, 0.45);
    text-decoration: line-through;
  }
  .preco-por-label {
    margin-top: 14px;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(242, 241, 250, 0.55);
  }
  .preco-por {
    font-size: 64px;
    font-weight: 900;
    letter-spacing: -0.03em;
    color: #818CF8;
    line-height: 1;
    margin-top: 6px;
  }
  .preco-tag {
    display: inline-block;
    margin-top: 18px;
    background: rgba(239, 68, 68, 0.15);
    color: #F87171;
    font-size: 16px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 8px 18px;
    border-radius: 999px;
  }

  .qr-box {
    width: 260px;
    background: #131022;
    border: 1px solid rgba(230, 228, 255, 0.09);
    border-radius: 20px;
    padding: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 14px;
  }
  .qr-box img { width: 170px; height: 170px; border-radius: 8px; }
  .qr-box span {
    font-size: 17px;
    font-weight: 600;
    color: rgba(242, 241, 250, 0.7);
    line-height: 1.4;
  }

  .urgencia-box {
    background: rgba(239, 68, 68, 0.08);
    border: 1px solid rgba(239, 68, 68, 0.35);
    border-radius: 20px;
    padding: 28px 32px;
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .urgencia-icon { font-size: 40px; flex-shrink: 0; }
  .urgencia-titulo {
    font-size: 24px;
    font-weight: 800;
    color: #F87171;
    text-transform: uppercase;
    letter-spacing: 0.02em;
  }
  .urgencia-texto {
    margin-top: 6px;
    font-size: 20px;
    font-weight: 500;
    color: rgba(242, 241, 250, 0.75);
  }

  .cta {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    background: #6366F1;
    color: #F2F1FA;
    font-size: 32px;
    font-weight: 800;
    letter-spacing: 0.01em;
    padding: 30px;
    border-radius: 18px;
  }

  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 10px;
  }
  .footer-logo { display: flex; align-items: center; gap: 12px; }
  .footer-logo img { width: 32px; }
  .footer-logo span {
    font-size: 20px;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: rgba(242, 241, 250, 0.85);
  }
  .footer-url {
    font-size: 18px;
    font-weight: 600;
    color: rgba(242, 241, 250, 0.45);
  }
</style>
</head>
<body>

  <div class="slide">
    ${fotosHtml}

    <div class="painel">
      <div class="ribbon">★ ESTREIA DE CAMPANHA</div>

      <div class="linha-preco-urgencia">
        <div class="preco-box">
          <div class="preco-versoes">Com capuz e sem capuz</div>
          <div class="preco-de">De R$ 150,00</div>
          <div class="preco-por-label">Por apenas</div>
          <div class="preco-por">R$ 130,00</div>
          <div class="preco-tag">Preço de lançamento</div>
        </div>

        <div class="qr-box">
          <img src="${qr}" />
          <span>Escaneie e veja as duas campanhas</span>
        </div>
      </div>

      <div class="urgencia-box">
        <div class="urgencia-icon">⏱</div>
        <div>
          <div class="urgencia-titulo">${urgenciaTitulo}</div>
          <div class="urgencia-texto">${urgenciaTexto}</div>
        </div>
      </div>

      <div class="cta">GARANTA A SUA AGORA →</div>

      <div class="footer">
        <div class="footer-logo">
          <img src="atrium-icon.png" />
          <span>ATRIUM</span>
        </div>
        <div class="footer-url">atriumreserva.com.br</div>
      </div>
    </div>
  </div>

</body>
</html>`
}

function gerarHtmlReplica({ foto, qr, precoDe, precoPor, vagasTitulo, vagasTexto, bullet1Titulo, bullet1Texto, bullet2Titulo, bullet2Texto }) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', sans-serif; }

  .slide {
    width: 1080px;
    position: relative;
    background: #08070f;
    overflow: hidden;
  }

  .glow {
    position: absolute;
    top: -100px;
    right: -180px;
    width: 700px;
    height: 700px;
    background: radial-gradient(circle, rgba(99,102,241,0.35) 0%, rgba(99,102,241,0) 70%);
    pointer-events: none;
  }

  .topo {
    position: relative;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 50px 60px 0 60px;
  }
  .logo { display: flex; align-items: center; gap: 14px; }
  .logo img { width: 42px; }
  .logo-nome {
    font-size: 24px;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #F2F1FA;
    display: block;
  }
  .logo-sub {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.1em;
    color: rgba(242, 241, 250, 0.45);
    text-transform: uppercase;
    display: block;
    margin-top: 2px;
  }
  .ribbon {
    background: linear-gradient(135deg, #EF4444, #DC2626);
    color: #F2F1FA;
    font-size: 16px;
    font-weight: 800;
    letter-spacing: 0.02em;
    text-align: center;
    line-height: 1.4;
    padding: 14px 30px 14px 22px;
    clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 10% 100%, 0% 50%);
    box-shadow: 0 8px 20px rgba(220, 38, 38, 0.35);
  }

  .hero {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: 24px;
    padding: 30px 0 0 60px;
  }

  .coluna-texto { flex: 1; padding-right: 20px; padding-bottom: 40px; }

  h1 {
    font-size: 84px;
    font-weight: 900;
    line-height: 0.94;
    letter-spacing: -0.03em;
    color: #F2F1FA;
    text-transform: uppercase;
  }
  h1 .destaque { color: #818CF8; }

  .tagline {
    margin-top: 20px;
    font-size: 26px;
    font-weight: 700;
    line-height: 1.3;
    color: #F2F1FA;
  }
  .tagline .destaque { color: #818CF8; }

  .preco-box {
    margin-top: 30px;
    background: #131022;
    border: 1px solid rgba(230, 228, 255, 0.09);
    border-radius: 18px;
    padding: 26px 30px;
    max-width: 380px;
  }
  .preco-de {
    font-size: 19px;
    font-weight: 600;
    color: rgba(242, 241, 250, 0.45);
    text-decoration: line-through;
  }
  .preco-por-label {
    margin-top: 10px;
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgba(242, 241, 250, 0.55);
  }
  .preco-por {
    font-size: 54px;
    font-weight: 900;
    letter-spacing: -0.03em;
    color: #818CF8;
    line-height: 1;
    margin-top: 4px;
  }
  .preco-tag {
    display: inline-block;
    margin-top: 14px;
    background: rgba(239, 68, 68, 0.15);
    color: #F87171;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 6px 14px;
    border-radius: 999px;
  }

  .bullets { margin-top: 26px; display: flex; flex-direction: column; gap: 14px; max-width: 380px; }
  .bullet { display: flex; align-items: center; gap: 14px; }
  .bullet-icone {
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    border: 1.5px solid rgba(129, 140, 248, 0.5);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .bullet-titulo {
    font-size: 15px;
    font-weight: 800;
    letter-spacing: 0.02em;
    color: #818CF8;
    text-transform: uppercase;
  }
  .bullet-texto {
    margin-top: 2px;
    font-size: 14px;
    font-weight: 500;
    color: rgba(242, 241, 250, 0.6);
  }

  .coluna-foto {
    width: 360px;
    height: 760px;
    flex-shrink: 0;
    position: relative;
    overflow: hidden;
    border-radius: 0 0 0 24px;
  }
  .coluna-foto img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }

  .urgencia-full {
    position: relative;
    margin: 40px 60px 0 60px;
    background: rgba(239, 68, 68, 0.08);
    border: 1px solid rgba(239, 68, 68, 0.35);
    border-radius: 18px;
    padding: 24px 30px;
    display: flex;
    align-items: center;
    gap: 18px;
  }
  .urgencia-icon { font-size: 32px; flex-shrink: 0; }
  .urgencia-titulo {
    font-size: 21px;
    font-weight: 800;
    color: #F87171;
    text-transform: uppercase;
    letter-spacing: 0.02em;
  }
  .urgencia-texto {
    margin-top: 4px;
    font-size: 17px;
    font-weight: 500;
    color: rgba(242, 241, 250, 0.75);
  }

  .linha-final {
    display: flex;
    align-items: center;
    gap: 20px;
    margin: 30px 60px 0 60px;
  }
  .cta {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    background: #6366F1;
    color: #F2F1FA;
    font-size: 26px;
    font-weight: 800;
    padding: 26px;
    border-radius: 16px;
  }
  .qr-box {
    display: flex;
    align-items: center;
    gap: 14px;
    background: #131022;
    border: 1px solid rgba(230, 228, 255, 0.09);
    border-radius: 16px;
    padding: 14px 20px;
  }
  .qr-box img { width: 74px; height: 74px; border-radius: 6px; }
  .qr-box span {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: rgba(242, 241, 250, 0.7);
    line-height: 1.4;
  }

  .rodape {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 40px 60px;
    margin-top: 20px;
    border-top: 1px solid rgba(230, 228, 255, 0.09);
  }
  .rodape span {
    font-size: 17px;
    font-weight: 600;
    color: rgba(242, 241, 250, 0.55);
  }
</style>
</head>
<body>

  <div class="slide">
    <div class="glow"></div>

    <div class="topo">
      <div class="logo">
        <img src="atrium-icon.png" />
        <div>
          <span class="logo-nome">ATRIUM</span>
          <span class="logo-sub">Vestuário tático de alta performance</span>
        </div>
      </div>
      <div class="ribbon">★ ESTREIA DE<br />CAMPANHA</div>
    </div>

    <div class="hero">
      <div class="coluna-texto">
        <h1>Combat<br /><span class="destaque">Shirt</span></h1>
        <p class="tagline">Discrição, proteção e<br /><span class="destaque">resistência total.</span></p>

        <div class="preco-box">
          <div class="preco-de">De R$ ${precoDe}</div>
          <div class="preco-por-label">Por apenas</div>
          <div class="preco-por">R$ ${precoPor}</div>
          <div class="preco-tag">Preço de lançamento</div>
        </div>

        <div class="bullets">
          <div class="bullet">
            <div class="bullet-icone">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#818CF8" stroke-width="2"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/></svg>
            </div>
            <div>
              <div class="bullet-titulo">${bullet1Titulo}</div>
              <div class="bullet-texto">${bullet1Texto}</div>
            </div>
          </div>
          <div class="bullet">
            <div class="bullet-icone">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#818CF8" stroke-width="2"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" stroke-linejoin="round"/></svg>
            </div>
            <div>
              <div class="bullet-titulo">${bullet2Titulo}</div>
              <div class="bullet-texto">${bullet2Texto}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="coluna-foto">
        <img src="${foto}" />
      </div>
    </div>

    <div class="urgencia-full">
      <div class="urgencia-icon">⏱</div>
      <div>
        <div class="urgencia-titulo">${vagasTitulo}</div>
        <div class="urgencia-texto">${vagasTexto}</div>
      </div>
    </div>

    <div class="linha-final">
      <div class="cta">GARANTA A SUA AGORA →</div>
      <div class="qr-box">
        <img src="${qr}" />
        <span>Escaneie e<br />garanta a sua<br />agora mesmo</span>
      </div>
    </div>

    <div class="rodape">
      <span>www.atriumreserva.com.br</span>
    </div>
  </div>

</body>
</html>`
}

module.exports = { gerarHtml, gerarHtmlCombinado, gerarHtmlReplica }
