import { useState } from 'react'
import {
  ArrowLeft, Home, Wallet, Map, Bed, ShieldAlert, Lightbulb, Plane, Sun, CloudRain, Banknote,
  Languages, Clock, Utensils, Landmark, Bus, FileText, CheckSquare, Square, AlertTriangle, Phone, Share2,
} from 'lucide-react'

const brl = (v) => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

const ABAS = [
  { id: 'geral', nome: 'Geral', Icon: Home },
  { id: 'orcamento', nome: 'Orçamento', Icon: Wallet },
  { id: 'roteiro', nome: 'Roteiro', Icon: Map },
  { id: 'hospedagem', nome: 'Ficar', Icon: Bed },
  { id: 'seguranca', nome: 'Segurança', Icon: ShieldAlert },
  { id: 'dicas', nome: 'Dicas', Icon: Lightbulb },
]

export default function Roteiro({ viagem, onVoltar }) {
  const [aba, setAba] = useState('geral')
  const d = viagem.dados
  const f = viagem.form

  async function compartilhar() {
    const texto = `Roteiro Bora: ${f.destino}, ${f.dias} dias. Orçamento estimado: ${brl(d.orcamento?.total)}.`
    if (navigator.share) { try { await navigator.share({ title: 'Bora', text: texto }) } catch {} }
    else { await navigator.clipboard?.writeText(texto) }
  }

  return (
    <div className="min-h-full pb-28">
      <div className="bg-gradient-to-br from-bora-900 via-bora-600 to-bora-500 text-white px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-10 rounded-b-[2.5rem] relative overflow-hidden">
        <div className="absolute -right-10 -top-10 text-[10rem] opacity-10 select-none">{d.emoji || '✈️'}</div>
        <div className="relative max-w-xl mx-auto">
          <div className="flex justify-between items-center">
            <button onClick={onVoltar} className="w-10 h-10 rounded-full bg-white/15 grid place-items-center active:scale-90 transition"><ArrowLeft size={20} /></button>
            <button onClick={compartilhar} className="w-10 h-10 rounded-full bg-white/15 grid place-items-center active:scale-90 transition"><Share2 size={18} /></button>
          </div>
          <p className="mt-6 text-bora-100 text-sm font-semibold">{d.pais}</p>
          <h1 className="text-3xl font-extrabold leading-tight">{f.destino}</h1>
          <div className="flex gap-2 mt-3 text-xs font-semibold">
            <span className="bg-white/20 rounded-full px-3 py-1">{f.dias} dias</span>
            <span className="bg-white/20 rounded-full px-3 py-1">{f.pessoas} pessoa(s)</span>
            <span className="bg-white/20 rounded-full px-3 py-1">{f.mes}</span>
          </div>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-5 -mt-6 space-y-4">
        {aba === 'geral' && <Geral d={d} />}
        {aba === 'orcamento' && <Orcamento d={d} f={f} />}
        {aba === 'roteiro' && <Dias d={d} />}
        {aba === 'hospedagem' && <Hospedagem d={d} />}
        {aba === 'seguranca' && <Seguranca d={d} />}
        {aba === 'dicas' && <Dicas d={d} />}
      </div>

      <nav className="fixed bottom-0 inset-x-0 glass border-t border-black/5 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-xl mx-auto grid grid-cols-6">
          {ABAS.map(({ id, nome, Icon }) => (
            <button key={id} onClick={() => { setAba(id); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className={`py-3 flex flex-col items-center gap-0.5 text-[10px] font-bold transition ${aba === id ? 'text-bora-600' : 'text-slate-400'}`}>
              <Icon size={20} strokeWidth={aba === id ? 2.6 : 2} />
              {nome}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}

function Card({ titulo, Icon, children, cor = 'text-bora-600' }) {
  return (
    <section className="bg-white rounded-3xl p-5 shadow-sm shadow-bora-900/5 fade-up">
      {titulo && <h2 className={`flex items-center gap-2 font-extrabold mb-3 ${cor}`}>{Icon && <Icon size={18} />}{titulo}</h2>}
      {children}
    </section>
  )
}

function Info({ Icon, label, valor }) {
  return (
    <div className="flex-1 min-w-[45%] bg-bora-50 rounded-2xl p-3">
      <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1"><Icon size={12} />{label}</p>
      <p className="font-bold text-bora-900 text-sm mt-0.5">{valor || '-'}</p>
    </div>
  )
}

function Geral({ d }) {
  return (
    <>
      <Card>
        <p className="text-slate-700 leading-relaxed">{d.resumo}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          <Info Icon={Languages} label="Idioma" valor={d.idioma} />
          <Info Icon={Clock} label="Fuso horário" valor={d.fuso} />
          <Info Icon={Banknote} label="Moeda" valor={d.moeda?.nome} />
          <Info Icon={Banknote} label="Cotação" valor={d.moeda?.cotacao_brl ? `1 ${d.moeda?.codigo} = ${Number(d.moeda.cotacao_brl).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}` : '-'} />
        </div>
        <p className="text-sm text-slate-600 mt-3">{d.moeda?.dica}</p>
      </Card>

      <Card titulo="Melhor e pior época" Icon={Sun}>
        <div className="space-y-2 text-sm">
          <p><b className="text-emerald-600">Melhor:</b> {d.clima?.melhor_epoca}</p>
          <p><b className="text-coral">Pior:</b> {d.clima?.pior_epoca}</p>
          <p><b className="text-bora-600">Mais barata:</b> {d.clima?.epoca_mais_barata}</p>
          <p className="flex gap-2 text-slate-600"><CloudRain size={16} className="shrink-0 mt-0.5" />{d.clima?.clima_no_mes}</p>
        </div>
        {d.clima?.o_que_levar?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {d.clima.o_que_levar.map((i) => <span key={i} className="text-xs bg-sol/20 text-amber-800 font-semibold rounded-full px-3 py-1">{i}</span>)}
          </div>
        )}
      </Card>

      <Card titulo="Pontos turísticos" Icon={Landmark}>
        <div className="space-y-3">
          {d.pontos_turisticos?.map((p, i) => (
            <div key={i} className="border-b border-slate-100 last:border-0 pb-3 last:pb-0">
              <div className="flex justify-between gap-3">
                <p className="font-bold text-bora-900">{p.nome}</p>
                <span className="text-sm font-bold text-bora-600 shrink-0">{p.preco ? brl(p.preco) : 'Grátis'}</span>
              </div>
              <p className="text-sm text-slate-600">{p.descricao}</p>
              {p.tempo && <p className="text-xs text-slate-400 mt-1">Tempo sugerido: {p.tempo}</p>}
            </div>
          ))}
        </div>
      </Card>

      <Card titulo="Para comer" Icon={Utensils}>
        <div className="space-y-3">
          {d.gastronomia?.map((g, i) => (
            <div key={i}>
              <p className="font-bold text-bora-900">{g.prato}</p>
              <p className="text-sm text-slate-600">{g.descricao}</p>
              {g.onde && <p className="text-xs text-slate-400">Onde: {g.onde}</p>}
            </div>
          ))}
        </div>
      </Card>
    </>
  )
}

const CORES = ['#1d8cf8', '#ffb340', '#ff6b5b', '#22c55e', '#a855f7', '#64748b']

function Orcamento({ d, f }) {
  const o = d.orcamento || {}
  const itens = [
    ['Passagem', o.passagem], ['Hospedagem', o.hospedagem], ['Alimentação', o.alimentacao],
    ['Transporte local', o.transporte_local], ['Passeios', o.passeios], ['Extras', o.extras],
  ]
  const soma = itens.reduce((a, [, v]) => a + Number(v || 0), 0) || 1
  return (
    <>
      <Card>
        <p className="text-sm font-semibold text-slate-500">Total estimado da viagem</p>
        <p className="text-4xl font-extrabold text-bora-900 mt-1">{brl(o.total || soma)}</p>
        <div className="grid grid-cols-2 gap-2 mt-4">
          <Info Icon={Wallet} label="Por pessoa" valor={brl(o.por_pessoa)} />
          <Info Icon={Wallet} label="Por dia" valor={brl(o.por_dia)} />
        </div>
        <div className="flex h-3 rounded-full overflow-hidden mt-5">
          {itens.map(([n, v], i) => <div key={n} style={{ width: `${(Number(v || 0) / soma) * 100}%`, background: CORES[i] }} />)}
        </div>
      </Card>

      <Card titulo="Para onde vai o dinheiro" Icon={Wallet}>
        <div className="space-y-3">
          {itens.map(([n, v], i) => (
            <div key={n} className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full shrink-0" style={{ background: CORES[i] }} />
              <span className="flex-1 text-sm text-slate-700">{n}</span>
              <span className="text-xs text-slate-400">{Math.round((Number(v || 0) / soma) * 100)}%</span>
              <span className="font-bold text-bora-900 w-24 text-right">{brl(v)}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card titulo="Passagem aérea" Icon={Plane}>
        <p className="text-sm text-slate-700">{d.passagem?.dica}</p>
        <p className="text-sm mt-2"><b>Melhor antecedência:</b> {d.passagem?.melhor_antecedencia}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {d.passagem?.companhias?.map((c) => <span key={c} className="text-xs bg-bora-50 text-bora-600 font-semibold rounded-full px-3 py-1">{c}</span>)}
        </div>
        <div className="flex gap-2 mt-4">
          <a className="flex-1 text-center text-sm font-bold py-2.5 rounded-xl bg-bora-500 text-white active:scale-95 transition" target="_blank" rel="noreferrer"
            href={`https://www.google.com/travel/flights?q=${encodeURIComponent('Voos de ' + (f.origem || 'Brasil') + ' para ' + f.destino)}`}>Ver voos</a>
          <a className="flex-1 text-center text-sm font-bold py-2.5 rounded-xl bg-bora-900 text-white active:scale-95 transition" target="_blank" rel="noreferrer"
            href={`https://www.booking.com/searchresults.pt-br.html?ss=${encodeURIComponent(f.destino)}`}>Ver hotéis</a>
        </div>
      </Card>

      <p className="text-center text-xs text-slate-400">Valores estimados pela IA para {f.pessoas} pessoa(s). Confirme antes de comprar.</p>
    </>
  )
}

function Dias({ d }) {
  return (
    <>
      {d.roteiro?.map((dia) => (
        <Card key={dia.dia}>
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sol to-coral text-bora-900 font-extrabold grid place-items-center">{dia.dia}</span>
            <h2 className="font-extrabold text-bora-900 leading-tight">{dia.titulo}</h2>
          </div>
          <div className="space-y-3 border-l-2 border-bora-100 ml-5 pl-4">
            {dia.atividades?.map((a, i) => (
              <div key={i} className="relative">
                <span className="absolute -left-[1.4rem] top-1.5 w-2.5 h-2.5 rounded-full bg-bora-500" />
                <p className="text-[11px] font-bold uppercase text-bora-500">{a.periodo}</p>
                <div className="flex justify-between gap-3">
                  <p className="font-bold text-bora-900">{a.nome}</p>
                  <span className="text-sm font-semibold text-slate-500 shrink-0">{a.custo ? brl(a.custo) : 'Grátis'}</span>
                </div>
                <p className="text-sm text-slate-600">{a.descricao}</p>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </>
  )
}

function Hospedagem({ d }) {
  return (
    <>
      {d.hospedagem?.map((h, i) => (
        <Card key={i}>
          <div className="flex justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase text-bora-500">{h.tipo}</p>
              <h2 className="font-extrabold text-bora-900 text-lg">{h.nome}</h2>
              <p className="text-sm text-slate-500">{h.bairro}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xl font-extrabold text-bora-900">{brl(h.preco_noite)}</p>
              <p className="text-[11px] text-slate-400">por noite</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-2">{h.motivo}</p>
        </Card>
      ))}
      <Card titulo="Como se locomover" Icon={Bus}>
        <p className="text-sm text-slate-700">{d.transporte_local?.como_andar}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {d.transporte_local?.apps?.map((a) => <span key={a} className="text-xs bg-bora-50 text-bora-600 font-semibold rounded-full px-3 py-1">{a}</span>)}
        </div>
        <p className="text-sm text-slate-500 mt-3">{d.transporte_local?.dica}</p>
      </Card>
    </>
  )
}

function Seguranca({ d }) {
  const s = d.seguranca || {}
  const cor = s.nivel === 'alto' ? 'bg-coral' : s.nivel === 'médio' ? 'bg-sol' : 'bg-emerald-500'
  return (
    <>
      <Card titulo="Nível de atenção" Icon={ShieldAlert} cor="text-coral">
        <span className={`inline-block text-white font-extrabold text-sm uppercase rounded-full px-4 py-1.5 ${cor}`}>Risco {s.nivel}</span>
        <ul className="mt-4 space-y-2">
          {s.perigos?.map((p) => <li key={p} className="flex gap-2 text-sm text-slate-700"><AlertTriangle size={16} className="text-coral shrink-0 mt-0.5" />{p}</li>)}
        </ul>
      </Card>
      <Card titulo="Áreas para evitar">
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">{s.areas_evitar?.map((a) => <li key={a}>{a}</li>)}</ul>
      </Card>
      <Card titulo="Golpes comuns">
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">{s.golpes_comuns?.map((a) => <li key={a}>{a}</li>)}</ul>
      </Card>
      <Card titulo="Emergência" Icon={Phone} cor="text-coral">
        <p className="text-sm text-slate-700">{s.emergencia}</p>
      </Card>
    </>
  )
}

function Dicas({ d }) {
  const [marcados, setMarcados] = useState({})
  return (
    <>
      <Card titulo="Documentos" Icon={FileText}>
        <div className="space-y-2 text-sm text-slate-700">
          <p><b>Passaporte:</b> {d.documentos?.passaporte}</p>
          <p><b>Visto:</b> {d.documentos?.visto}</p>
          <p><b>Vacinas:</b> {d.documentos?.vacinas}</p>
          <p><b>Seguro viagem:</b> {d.documentos?.seguro_viagem}</p>
        </div>
      </Card>
      <Card titulo="Dicas de quem sabe" Icon={Lightbulb}>
        <ul className="space-y-2">
          {d.dicas?.map((t) => <li key={t} className="text-sm text-slate-700 flex gap-2"><span className="text-sol">•</span>{t}</li>)}
        </ul>
      </Card>
      <Card titulo="Checklist da mala" Icon={CheckSquare}>
        <div className="space-y-1">
          {d.checklist?.map((t) => (
            <button key={t} onClick={() => setMarcados({ ...marcados, [t]: !marcados[t] })}
              className="w-full flex items-center gap-3 py-2 text-left active:scale-[.99]">
              {marcados[t] ? <CheckSquare size={20} className="text-bora-500" /> : <Square size={20} className="text-slate-300" />}
              <span className={`text-sm ${marcados[t] ? 'line-through text-slate-400' : 'text-slate-700'}`}>{t}</span>
            </button>
          ))}
        </div>
      </Card>
    </>
  )
}