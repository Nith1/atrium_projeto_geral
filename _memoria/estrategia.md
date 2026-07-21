# Estratégia

> O que importa agora. Prioridades, metas, prazos.
> O Claude usa isso pra decidir o que sugerir primeiro e o que adiar.
> Atualize sempre que as prioridades mudarem.

## Fase

Construção da plataforma — validando o modelo de campanhas de pré-venda.

## Prioridade principal

**Gargalo atual:** site (`projetos/site/webapp`) publicado na Vercel
(domínio atriumreserva.com.br) e no GitHub
(https://github.com/Nith1/atrium_campanhas.git, branch `main`),
funcional de ponta a ponta: estoque por variação (nunca vende acima do
disponível), reserva multi-item (carrinho com vários tamanhos/cores numa
reserva só), opções de entrega por campanha, Guia de Medidas (substituiu o
provador virtual), página de pagamento própria com Pix via Asaas (código
pronto, falta só a API key da conta) e páginas legais (Termos, Política de
Cancelamento, Privacidade, Como Funciona). Admin novo por enquanto é manual
via Supabase Dashboard (Authentication → Users) — não tem tela de convite
ainda. Bloqueios reais pra lançar campanha de verdade: (1) conta Asaas +
API key, (2) linkar o n8n/Evolution API (já rodando numa VPS Hostinger) ao
site e escrever os textos das mensagens automáticas — ver fluxo abaixo.
E-mail de contato já definido: atriumreserva@gmail.com.

## Fluxo de pedido (decidido em 2026-07-15, ainda não implementado)

1. Cliente reserva no site → site mostra confirmação de pré-reserva com um
   código (precisa existir pra identificar o pedido depois).
2. Cliente é redirecionado pro WhatsApp da Atrium (+55 83 92004-6771).
3. n8n/Evolution API manda mensagem automática com a chave Pix pra pagar a
   entrada.
4. Cliente paga e manda o comprovante pelo WhatsApp.
5. Operador confere o pagamento no banco, entra no admin do site, acha o
   pedido pelo código e marca como pago manualmente.
6. Operador manda mensagem de confirmação pro cliente.

Ainda falta: linkar site ↔ n8n (webhook do código de pré-reserva disparando
a mensagem automática) e escrever os textos das mensagens.

**Admin ganhou controle de dados de verdade (sessão 2026-07-11):** dashboard
e lista de Pedidos agora separam ativos de cancelados e filtram por
campanha; módulo de Estoque novo (`/admin/estoque`) — cadastro de produtos
independente de campanha, com saldo compartilhado entre campanhas
simultâneas (aloca via trigger no banco ao vincular, libera sozinho ao
encerrar/arquivar uma campanha); corrigido bug em que cancelar um pedido já
pago não devolvia a vaga reservada. Duas migrações novas já aplicadas
direto no Supabase (via SQL Editor, sem CLI linkada):
`20260716000000_estoque_proprio.sql` e `20260717000000_estoque.sql` — se
subir esse código pra outro ambiente/projeto Supabase novo, rodar as duas
primeiro (nessa ordem).

**Admin pode segurar reserva sem pagamento (sessão 2026-07-21):** botão
"Aceitar reserva" na lista de Pedidos trava o estoque na hora (sem exigir
pagamento confirmado) — pro caso de colega que vai acertar por fora. Pedido
continua "aguardando pagamento"; cancelar depois libera a vaga normalmente.
Migração `20260723000000_aceitar_reserva_sem_pagamento.sql` já aplicada no
Supabase.

## O que pode esperar

**Pra tirar das costas:** processos manuais de venda — candidato a virar skill via `/mapear-rotinas`.

## Contexto com prazo
