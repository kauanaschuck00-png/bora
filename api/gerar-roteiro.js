export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Método não permitido' })

  const { origem, destino, dias, pessoas, estilo, mes } = req.body || {}
  if (!destino || !dias) return res.status(400).json({ erro: 'Informe destino e dias' })

  const prompt = `Você é um planejador de viagens experiente. Crie um guia completo para esta viagem.
Origem: ${origem || 'Brasil'}
Destino: ${destino}
Duração: ${dias} dias
Pessoas: ${pessoas || 1}
Estilo: ${estilo || 'equilibrado'}
Mês da viagem: ${mes || 'não definido'}

Responda SOMENTE com JSON válido, sem texto fora do JSON, exatamente neste formato.
Todos os valores em reais (BRL), estimados, para o total do grupo, exceto onde indicado.
{
  "resumo": "2 frases sobre o destino",
  "emoji": "um emoji do destino",
  "pais": "",
  "idioma": "",
  "fuso": "",
  "moeda": { "nome": "", "codigo": "", "cotacao_brl": 0, "dica": "como pagar, cartão ou dinheiro, onde trocar" },
  "orcamento": {
    "passagem": 0, "hospedagem": 0, "alimentacao": 0, "transporte_local": 0,
    "passeios": 0, "extras": 0, "total": 0, "por_pessoa": 0, "por_dia": 0
  },
  "passagem": { "dica": "", "melhor_antecedencia": "", "companhias": [""] },
  "hospedagem": [ { "nome": "", "tipo": "", "bairro": "", "preco_noite": 0, "motivo": "" } ],
  "roteiro": [ { "dia": 1, "titulo": "", "atividades": [ { "periodo": "manhã|tarde|noite", "nome": "", "descricao": "", "custo": 0 } ] } ],
  "pontos_turisticos": [ { "nome": "", "descricao": "", "preco": 0, "tempo": "" } ],
  "gastronomia": [ { "prato": "", "descricao": "", "onde": "" } ],
  "seguranca": { "nivel": "baixo|médio|alto", "perigos": [""], "areas_evitar": [""], "golpes_comuns": [""], "emergencia": "números de emergência" },
  "clima": { "melhor_epoca": "", "pior_epoca": "", "epoca_mais_barata": "", "clima_no_mes": "", "o_que_levar": [""] },
  "transporte_local": { "como_andar": "", "apps": [""], "dica": "" },
  "documentos": { "passaporte": "", "visto": "", "vacinas": "", "seguro_viagem": "" },
  "dicas": [""],
  "checklist": [""]
}
Use 2 a 3 opções de hospedagem, 3 atividades por dia, 5 a 8 pontos turísticos e 4 pratos típicos.`

  try {
    const r = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.7 },
        }),
      }
    )
    const data = await r.json()
    const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text
    if (!texto) return res.status(502).json({ erro: 'A IA não respondeu', detalhe: data })
    const limpo = texto.replace(/```json|```/g, '').trim()
    return res.status(200).json(JSON.parse(limpo))
  } catch (e) {
    return res.status(500).json({ erro: 'Falha ao gerar roteiro', detalhe: String(e) })
  }
}