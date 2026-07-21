# Empresa

> Memória central do negócio. O Claude lê esse arquivo antes de cada resposta.
> Preenchido pelo `/instalar` — você pode editar a qualquer momento.

**Nome:** Atrium
**Negócio:** Plataforma de Campanhas de Pré-Venda
**O que faz:** Não é e-commerce nem ERP. O administrador cria campanhas temporárias para venda de produtos sob encomenda. Os clientes entram na campanha, fazem uma reserva, pagam um sinal (ex.: 50%), aguardam a chegada dos produtos e depois pagam o restante antes da entrega. Toda a operação é automatizada pelo n8n.
**Perfil:** Empresa (2 pessoas)
**Atende clientes:** Pessoas que compram as roupas vendidas nas campanhas de pré-venda
**Equipe:**
- Pedro — cria as campanhas
- Davi (sócio) — compras de estoque
**Ferramentas:** Supabase, Vercel (hosting, domínio atriumreserva.com.br), VPS na Hostinger rodando n8n + Evolution API (já funcionando — falta linkar ao site e preparar os textos das mensagens), Gateway de pagamento: Asaas (Pix — código pronto, falta a API key da conta)
**Contato oficial:** WhatsApp +55 83 92004-6771 · e-mail atriumreserva@gmail.com
**Principais entregas:** Campanhas de pré-venda (ex.: combat shirt), automações de venda e cobrança

## Contexto adicional

Objetivo do produto: construir uma plataforma simples, rápida e escalável para criação de campanhas de pré-venda, evitando a complexidade de um SaaS tradicional. Foco em automatizar o processo de vendas e operação.

## Papel do n8n

O pagamento (Pix via Asaas) é confirmado direto pelo código do site via
webhook — não depende do n8n pra essa etapa. O n8n entra depois: atualiza
informações na plataforma e manda mensagens automáticas no WhatsApp após
confirmado o pagamento (verificação no banco, etc.). Ainda não foi
integrado.
