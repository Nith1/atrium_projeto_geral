# MazyOS — Sistema operacional do negócio

Sua empresa roda em cima desse arquivo. Aqui ficam as regras de operação
do MazyOS — como o Claude lê o contexto, aprende com correções, mantém
tudo atualizado e cria skills novas conforme a operação evolui.

Esse arquivo é editável. Quando o `/instalar` rodar, ele complementa o
final dessa página com as regras específicas do seu negócio.

---

## Contexto do negócio

No início de toda conversa, ler os seguintes arquivos (quando existirem
e estiverem preenchidos):

1. `_memoria/empresa.md` — quem é o usuário, o que faz, como funciona o negócio
2. `_memoria/preferencias.md` — tom de voz, estilo de escrita, o que evitar
3. `_memoria/estrategia.md` — foco atual, prioridades, prazos

Usar essas informações como base pra qualquer resposta ou decisão. Ao
sugerir prioridades, formatos ou abordagens, considerar o foco atual
descrito em `estrategia.md`.

Pra qualquer tarefa visual (carrossel, post, landing page), consultar
`identidade/design-guide.md` como referência de estilo.

Não é necessário listar o que foi lido nem confirmar a leitura. Apenas
usar o contexto naturalmente.

---

## Fluxo de trabalho

Antes de executar qualquer tarefa, verificar se existe skill relevante
em `.claude/skills/`. Se encontrar, seguir as instruções da skill. Se
não encontrar, executar a tarefa normalmente.

Ao concluir uma tarefa que não tinha skill mas parece repetível (o
usuário provavelmente vai pedir de novo no futuro), perguntar:

> "Isso pode virar uma skill pra próxima vez. Quer que eu crie?"

Não perguntar pra tarefas pontuais ou perguntas simples. Só quando o
padrão de repetição for claro.

---

## Aprender com correções

Quando o usuário corrigir algo, melhorar uma resposta ou dar uma
instrução que parece permanente (frases como "na verdade é assim", "não
faça mais isso", "prefiro assim", "sempre que...", "evita...", "da
próxima vez..."), perguntar:

> "Quer que eu salve isso pra não precisar repetir?"

Se sim, identificar onde faz mais sentido salvar:

- **Sobre o negócio** (clientes, serviços, mercado) → `_memoria/empresa.md`
- **Sobre preferências e estilo** (tom de voz, formato, o que evitar) → `_memoria/preferencias.md`
- **Sobre prioridades e foco** (projetos, metas, prazos) → `_memoria/estrategia.md`
- **Regra de comportamento nessa pasta** → próprio `CLAUDE.md`

Salvar com uma linha nova clara, sem reformatar o arquivo inteiro.
Confirmar mostrando a linha adicionada.

Não perguntar se a correção for óbvia de contexto imediato (ex: "na
verdade o arquivo se chama X"). Só perguntar quando a informação tiver
valor duradouro.

---

## Manter contexto atualizado

Ao terminar uma tarefa que mudou algo relevante (cliente novo, skill
nova, mudança de foco, processo novo, ferramenta instalada, estrutura
alterada), perguntar:

> "Isso mudou algo no teu contexto. Quer que eu atualize a memória?"

Se sim, identificar o que atualizar:

- **Cliente, serviço, ferramenta, equipe** → `_memoria/empresa.md`
- **Mudança de prioridade ou foco** → `_memoria/estrategia.md`
- **Tom ou estilo** → `_memoria/preferencias.md`
- **Pasta, regra de organização, skill criada** → `CLAUDE.md`
- **Visual (cores, fontes, logo)** → `identidade/design-guide.md`

Mostrar o que vai mudar antes de salvar. Não reformatar o arquivo
inteiro, só adicionar ou editar a linha relevante.

**Quando NÃO perguntar:**
- Tarefas pontuais sem impacto no contexto (escrever um email avulso, criar um post)
- Perguntas simples ou conversas sem ação
- Mudanças já salvas pelo bloco "Aprender com correções"

**Dica:** rode `/atualizar` pra uma varredura completa quando houver dúvida.

---

## Criação de skills

Quando o usuário pedir skill nova:

1. Verificar se existe template relevante em `templates/skills/`. Se
   existir, usar como base e adaptar pro contexto
2. Perguntar se é específica desse projeto ou útil em qualquer:
   - Específica → `.claude/skills/nome-da-skill/SKILL.md` (local)
   - Universal → `~/.claude/skills/nome-da-skill/SKILL.md` (global)
3. Ler `_memoria/empresa.md` e `_memoria/preferencias.md` pra calibrar
   o conteúdo da skill ao contexto do negócio
4. Se a skill precisar de arquivos de apoio (templates, exemplos),
   criar dentro da pasta da skill
5. Seguir o fluxo da skill-creator nativa do Claude Code

---

# Atrium

Plataforma de Campanhas de Pré-Venda. Não é e-commerce nem ERP: o
administrador cria campanhas temporárias para venda de produtos sob
encomenda. Clientes entram na campanha, reservam, pagam um sinal
(ex.: 50%), aguardam a chegada dos produtos e pagam o restante antes
da entrega. Toda a operação é automatizada pelo n8n.

**Estrutura de pastas:**
- `_memoria/` — quem é a Atrium, como falamos, foco atual
- `identidade/` — marca aplicada em tudo que o sistema gera
- `marketing/` — campanhas, conteúdo, divulgação das pré-vendas
- `projetos/` — projetos internos (ex.: `projetos/site/webapp` — código do site Next.js + Supabase)
- `dados/` — arquivos a analisar
- `saidas/` — documentos pontuais
- `scripts/` — automações e utilitários

## Equipe

- **Pedro:** cria as campanhas
- **Davi (sócio):** compras de estoque

## Stack

Supabase + n8n + Evolution API + Gateway de pagamento (Asaas/Efí).
Objetivo: plataforma simples, rápida e escalável, evitando a
complexidade de um SaaS tradicional.

## Tom de voz

Direto, sem enrolação. Ex.: "Colegas, estamos realizando a pré-venda
da combat shirt anteriormente vendida. Excelente custo benefício."

Evitar: "vamos juntos!", emoji em contexto formal, "caro cliente",
jargão de guru ("alavancar", "sinergia").

## Foco atual

Gargalo: site (`projetos/site/webapp`) publicado na Vercel (domínio
atriumreserva.com.br) e no GitHub
(https://github.com/Nith1/atrium_campanhas.git, branch `main`), funcional
de ponta a ponta: estoque por variação (nunca vende acima do disponível),
reserva multi-item (carrinho com vários tamanhos/cores numa reserva só),
opções de entrega por campanha, Guia de Medidas (substituiu o provador
virtual), página de pagamento própria com Pix via Asaas (código pronto,
falta só a API key da conta) e páginas legais (Termos, Política de
Cancelamento, Privacidade, Como Funciona). Admin novo é cadastrado
manualmente no Supabase Dashboard por enquanto. Contato oficial já
publicado no site: WhatsApp +55 83 92004-6771 e e-mail
atriumreserva@gmail.com. Bloqueio real pra lançar campanha de verdade:
conta Asaas + API key. n8n/Evolution API já rodando numa VPS Hostinger,
falta linkar ao site e escrever os textos das mensagens automáticas (ver
fluxo de pedido em `_memoria/estrategia.md`). Tirar das costas: processos
manuais de venda (candidato a skill via `/mapear-rotinas`).
