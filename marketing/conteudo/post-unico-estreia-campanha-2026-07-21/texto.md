# Banner de estreia — Combat Shirt (com e sem capuz)

Aprovado em 2026-07-21, na linha da referência enviada (foto real do produto + preço + urgência + QR code).

## Arquivos finais

- `banner-sem-capuz.png` — campanha Combat Shirt sem capuz
- `banner-com-capuz.png` — campanha Combat Shirt com capuz
- `banner-combinado.png` — as duas fotos empilhadas num banner só, preço único
  (mesmo valor nas duas campanhas), QR pra página geral de campanhas
  (atriumreserva.com.br/#campanhas), urgência sem data ("Vagas por tempo
  limitado" — as campanhas têm datas de encerramento diferentes, então não
  dava pra cravar uma data única sem confundir)

## Conteúdo (igual estrutura nos dois, dados reais de cada campanha)

- Foto real do banner de cada campanha (já publicado no site)
- Selo vermelho: ESTREIA DE CAMPANHA
- Preço: De R$ 150,00 (riscado) → Por R$ 130,00 — dado real cadastrado em cada campanha
- QR code — aponta direto pra página da campanha correspondente
- Urgência:
  - Sem capuz: "Restam apenas 10 vagas" (número real de estoque)
  - Com capuz: "Pré-venda até 30/07" (tem 47 vagas, não cabia "quase esgotado")
- CTA: GARANTA A SUA AGORA →
- Rodapé: logo Atrium + atriumreserva.com.br

## Banner final aprovado — `banner-replica-combat.png`

Aprovado em 2026-07-21. Substitui os banners anteriores (`banner-sem-capuz.png`,
`banner-com-capuz.png`, `banner-combinado.png`, `banner-enxuto.png`) como versão
final pra divulgar a estreia. Layout de coluna única (foto à direita, texto à
esquerda), no estilo da referência que o Pedro mandou, com dados reais:

- Título: só "Combat Shirt" — sem citar variante (com/sem capuz), já que o
  banner serve pras duas campanhas
- Foto: `foto-recorte-sem-capuz.png` (foto real, recorte do banner da campanha,
  recentralizado no ator — crop final: left 485, top 10, width 300, height 900
  a partir de `banner-sem-capuz-original.png`)
- Preço: De R$ 150,00 → Por R$ 130,00 (real, igual nas duas campanhas)
- 2 diferenciais reais: "Tecido de alta resistência / Conforto e durabilidade"
  e "Proteção e versatilidade / Para toda missão"
- Urgência: "Enquanto durar o estoque" (sem número fixo de vagas — cobre as
  duas campanhas sem cravar um estoque específico)
- QR code: `qr-todas-campanhas.png` — aponta pra atriumreserva.com.br/#campanhas
- Gerado por `template.js` (`gerarHtmlReplica`) + `gerar-replica-combat.js`

## Mensagem sugerida pro WhatsApp (mandar junto com o banner)

Colegas, chegou a pré-venda da Combat Shirt — com capuz e sem capuz. Sinal de 50% garante a peça, o restante só quando o produto chegar.

Com capuz: https://www.atriumreserva.com.br/campanhas/combat-shirt-com-capuz
Sem capuz: https://www.atriumreserva.com.br/campanhas/combat-shirt-sem-capuz

Todas as campanhas: https://www.atriumreserva.com.br/#campanhas
