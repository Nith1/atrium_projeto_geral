# Identidade visual

> Como a marca aparece em tudo que o MazyOS gera.
> As skills de conteúdo, carrossel e post leem esse arquivo antes de criar qualquer visual.
> Edite quando a marca evoluir.

---

## Cores

Paleta clara original do Logo_kit (no fim desta seção) foi substituída na
prática pelo visual dark que o site (`projetos/site/webapp`) usa por
padrão hoje — travado como identidade oficial durante o redesign de UX
("manter dark, premium, minimalista, tecnológico").

- **Fundo principal (dark):** #08070f (preto azulado quase puro)
- **Cor de destaque / CTA:** #6366F1 (indigo) — hover/acento: #818CF8 (indigo claro/violeta)
- **Texto principal:** #F2F1FA (quase branco)
- **Cards:** #131022
- **Bordas:** rgba(230, 228, 255, 0.09)
- **Sucesso / disponível:** #34D399 (verde — usado em badges "Ativa", vagas disponíveis)
- **Alerta / esgotado / cancelado:** oklch(0.704 0.191 22.216) (vermelho/coral)

Paleta completa em código: `projetos/site/webapp/src/app/globals.css` (bloco `.dark`).

Paleta clara original (Logo_kit) — referência histórica, não é mais a
paleta ativa do site: fundo #F5F7FA, CTA #1D4ED8, texto #0A1220, acento
#3B82F6, neutro #64748B.

---

## Tipografia

- **Títulos e destaques:** fonte geométrica sans-serif, estilo moderno/minimalista (ver wordmark "ATRIUM" no logo)
- **Corpo, subtítulos e botões:** mesma família, peso regular
- **Peso do título:** bold, com letter-spacing largo (estilo do wordmark)

---

## Estilo geral

Moderno, minimalista, confiável, profissional — conceito do logo une "letra A" (inicial da Atrium), estrutura (base sólida e confiança) e crescimento (resultado e evolução). Tagline: "Campanhas que geram resultados."

---

## Elementos-chave

- Bordas: retas, geométricas (triângulo da letra A)
- Border-radius dos cards: sutil (ver ícone com cantos arredondados)
- Botões: sólidos na cor de destaque (#1D4ED8) ou (#3B82F6)
- Sombras: leves, discretas

---

## O que NUNCA fazer

- Não usar cores fora da paleta
- Não usar jargão de guru ou linguagem inflada nos textos que acompanham o visual

---

## Logo

- **Arquivo:** identidade/logo.png (contém o brand sheet completo: ícone, versões, paleta e conceito)
- **Versão pra fundo escuro:** incluída no mesmo arquivo (versão branca sobre fundo escuro)
- **Onde usar:** slide final do carrossel (CTA), header de propostas, slides de apresentação
- **Tamanho sugerido:** largura entre 120-200px nos HTMLs

---

## Observações adicionais

O arquivo `identidade/logo.png` por enquanto é o brand sheet inteiro (não um recorte isolado do ícone/wordmark). Se precisar do logo isolado em PNG/SVG transparente, exportar um recorte separado.
