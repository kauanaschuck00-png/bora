# Bora - Roteiros de viagem com IA

App que gera um guia completo de viagem a partir do destino e da quantidade de dias. Funciona como PWA: dá para instalar na tela inicial do celular.

**Acesse:** https://boraviagens.vercel.app

## O que o app entrega

- Roteiro dia a dia, por período (manhã, tarde e noite)
- Orçamento estimado: passagem, hospedagem, alimentação, transporte e passeios
- Moeda local, cotação e dicas de pagamento
- Sugestões de hospedagem
- Pontos turísticos e gastronomia
- Segurança: nível de atenção, áreas a evitar e golpes comuns
- Melhor e pior época para viajar
- Documentos, dicas e checklist da mala
- Viagens salvas no próprio aparelho

## Tecnologias

- React + Vite
- Tailwind CSS
- Função serverless na Vercel (`/api/gerar-roteiro`)
- API do Google Gemini
- PWA (manifest e service worker)

## Como rodar

1. `npm install`
2. Crie um arquivo `.env` com `GEMINI_API_KEY=sua_chave`
3. `npx vercel dev`

## Observação

Os valores são estimativas geradas por IA. Confirme preços antes de comprar.

Feito por Kauana.
