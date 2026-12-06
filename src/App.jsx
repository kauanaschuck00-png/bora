import { useState, useEffect } from 'react'
import { Plane, MapPin, Calendar, Users, Sparkles, Loader2, Compass, Wallet, History, Trash2, ChevronRight } from 'lucide-react'
import Roteiro from './Roteiro.jsx'

const ESTILOS = [
  { id: 'econômico', nome: 'Econômico', desc: 'Gastar pouco' },
  { id: 'equilibrado', nome: 'Equilibrado', desc: 'Custo e conforto' },
  { id: 'conforto', nome: 'Conforto', desc: 'Sem aperto' },
]
const MESES = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro']
const SUGESTOES = ['Santiago, Chile', 'Lisboa, Portugal', 'Gramado, Brasil', 'Buenos Aires, Argentina', 'Nova York, EUA', 'Paris, França']
const CHAVE = 'bora-viagens'

export default function App() {
  const [form, setForm] = useState({ origem: '', destino: '', dias: 5, pessoas: 1, estilo: 'equilibrado', mes: MESES[new Date().getMonth()] })
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')
  const [viagem, setViagem] = useState(null)
  const [salvas, setSalvas] = useState([])

  useEffect(() => {
    try { setSalvas(JSON.parse(localStorage.getItem(CHAVE) || '[]')) } catch { setSalvas([]) }
  }, [])

  const persistir = (lista) => {
    setSalvas(lista)
    localStorage.setItem(CHAVE, JSON.stringify(lista))
  }

  async function gerar() {
    if (!form.destino.trim()) { setErro('Digite o destino da viagem.'); return }
    setLoading(true); setErro('')
    try {
      const r = await fetch('/api/gerar-roteiro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!r.ok) throw new Error()
      const dados = await r.json()
      const nova = { id: Date.now(), criada: new Date().toISOString(), form: { ...form }, dados }
      persistir([nova, ...salvas].slice(0, 20))
      setViagem(nova)
    } catch {
      setErro('Não consegui gerar o roteiro agora. Tente novamente em instantes.')
    }
    setLoading(false)
  }

  function apagar(id) {
    persistir(salvas.filter((v) => v.id !== id))
  }

  if (viagem) {
    return <Roteiro viagem={viagem} onVoltar={() => setViagem(null)} />
  }

  return (
    <div className="min-h-full bg-bora-900 relative overflow-hidden">
      <div className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-bora-500/30 blur-3xl" />
      <div className="absolute top-72 -left-32 w-80 h-80 rounded-full bg-sol/20 blur-3xl" />

      <div className="relative max-w-xl mx-auto px-5 pt-[max(2.5rem,env(safe-area-inset-top))] pb-24">
        <div className="flex items-center gap-2 text-white fade-up">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-bora-500 to-bora-600 grid place-items-center shadow-lg shadow-bora-500/40">
            <Plane size={20} className="-rotate-45" />
          </div>
          <span className="text-xl font-extrabold tracking-tight">Bora</span>
        </div>

        <h1 className="mt-8 text-4xl font-extrabold text-white leading-tight fade-up">
          Pra onde
          <span className="block bg-gradient-to-r from-sol to-coral bg-clip-text text-transparent">vamos agora?</span>
        </h1>
        <p className="mt-3 text-bora-100/80 fade-up">Digite o destino e os dias. A gente monta roteiro, orçamento, hospedagem, segurança e muito mais.</p>

        <div className="mt-7 glass rounded-3xl p-5 shadow-2xl shadow-black/20 space-y-4 fade-up">
          <Campo icon={<MapPin size={18} />} label="Destino">
            <input value={form.destino} onChange={(e) => setForm({ ...form, destino: e.target.value })}
              placeholder="Ex: Santiago, Chile" className="w-full bg-transparent outline-none py-3 placeholder:text-slate-400" />
          </Campo>

          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1">
            {SUGESTOES.map((s) => (
              <button key={s} onClick={() => setForm({ ...form, destino: s })}
                className="shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full bg-bora-50 text-bora-600 active:scale-95 transition">
                {s}
              </button>
            ))}
          </div>

          <Campo icon={<Compass size={18} />} label="Saindo de (opcional)">
            <input value={form.origem} onChange={(e) => setForm({ ...form, origem: e.target.value })}
              placeholder="Ex: Porto Alegre" className="w-full bg-transparent outline-none py-3 placeholder:text-slate-400" />
          </Campo>

          <div className="grid grid-cols-2 gap-3">
            <Campo icon={<Calendar size={18} />} label="Dias">
              <input type="number" min="1" max="21" value={form.dias}
                onChange={(e) => setForm({ ...form, dias: e.target.value })} className="w-full bg-transparent outline-none py-3" />
            </Campo>
            <Campo icon={<Users size={18} />} label="Pessoas">
              <input type="number" min="1" max="20" value={form.pessoas}
                onChange={(e) => setForm({ ...form, pessoas: e.target.value })} className="w-full bg-transparent outline-none py-3" />
            </Campo>
          </div>

          <Campo icon={<Calendar size={18} />} label="Mês da viagem">
            <select value={form.mes} onChange={(e) => setForm({ ...form, mes: e.target.value })}
              className="w-full bg-transparent outline-none py-3">
              {MESES.map((m) => <option key={m}>{m}</option>)}
            </select>
          </Campo>

          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-1"><Wallet size={14} /> Estilo de viagem</p>
            <div className="grid grid-cols-3 gap-2">
              {ESTILOS.map((e) => (
                <button key={e.id} onClick={() => setForm({ ...form, estilo: e.id })}
                  className={`rounded-2xl p-3 text-left transition active:scale-95 border-2 ${form.estilo === e.id ? 'border-bora-500 bg-bora-50' : 'border-transparent bg-white/70'}`}>
                  <p className="font-bold text-sm text-bora-900">{e.nome}</p>
                  <p className="text-[11px] text-slate-500">{e.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <button onClick={gerar} disabled={loading}
            className="w-full rounded-2xl py-4 font-extrabold text-bora-900 bg-gradient-to-r from-sol to-coral shadow-lg shadow-coral/30 flex items-center justify-center gap-2 active:scale-[.98] transition disabled:opacity-70">
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            {loading ? 'Montando seu roteiro...' : 'Gerar meu roteiro'}
          </button>
          {erro && <p className="text-coral text-sm font-medium text-center">{erro}</p>}
        </div>

        {salvas.length > 0 && (
          <div className="mt-8 fade-up">
            <p className="text-bora-100 font-bold flex items-center gap-2 mb-3"><History size={16} /> Suas viagens</p>
            <div className="space-y-2">
              {salvas.map((v) => (
                <div key={v.id} className="glass rounded-2xl p-3 flex items-center gap-3">
                  <button onClick={() => setViagem(v)} className="flex-1 flex items-center gap-3 text-left">
                    <span className="text-3xl">{v.dados.emoji || '✈️'}</span>
                    <span className="flex-1">
                      <span className="block font-bold text-bora-900">{v.form.destino}</span>
                      <span className="block text-xs text-slate-500">{v.form.dias} dias · {v.form.pessoas} pessoa(s) · {v.form.mes}</span>
                    </span>
                    <ChevronRight size={18} className="text-slate-400" />
                  </button>
                  <button onClick={() => apagar(v.id)} className="p-2 text-slate-400 active:text-coral"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="text-center text-xs text-bora-100/50 mt-10">Valores estimados por IA. Confirme preços antes de comprar.</p>
      </div>
    </div>
  )
}

function Campo({ icon, label, children }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-slate-500">{label}</span>
      <div className="flex items-center gap-2 bg-white/80 rounded-2xl px-3 mt-1 text-bora-900 focus-within:ring-2 ring-bora-500 transition">
        <span className="text-bora-500">{icon}</span>
        {children}
      </div>
    </label>
  )
}