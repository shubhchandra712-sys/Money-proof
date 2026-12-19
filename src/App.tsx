import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import AccountScreens, { accountRoute } from './AccountScreens'

const paths: Record<string, ReactNode> = {
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
  home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/></>,
  chart: <><path d="M3 3v18h18M8 16v-4m5 4V8m5 8V5"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  add: <><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8m-4-4h8"/></>,
  ledger: <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8m-8 4h8m-8 4h5"/></>,
  outside: <><path d="M14 3h7v7m0-7-9 9"/><path d="M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4m-5 3h18m-13 5h2m4 0h2"/></>,
  settings: <><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12a21 21 0 0 0 18 0m-9 1v3"/></>,
  user: <><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/></>,
  wallet: <><rect x="3" y="5" width="18" height="15" rx="3"/><path d="M21 10h-5a3 3 0 0 0 0 6h5m-5-3h.01"/></>,
  down: <path d="m6 9 6 6 6-6"/>,
  right: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  upRight: <path d="M6 18 18 6M8 6h10v10"/>,
  downLeft: <path d="M18 6 6 18M6 8v10h10"/>,
  users: <><circle cx="9" cy="7" r="3"/><path d="M2 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m1-16a3 3 0 0 1 0 6m2 3a4 4 0 0 1 3 4v3"/></>,
  more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
}
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

const nav = [['home', 'Home'], ['chart', 'Analytics'], ['add', 'Add Transaction'], ['ledger', 'History / Ledger'], ['outside', 'Money Outside Business'], ['calendar', 'Daily ₹40 Tracker'], ['settings', 'Settings']]
type Scope = 'Business' | 'Personal'
type Entry = { id: string; scope: Scope; kind: string; amount: number; date: string; description: string; person: string }
const money = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(n)
const day = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
const monthAt = (shift: number) => {
  const [year, month] = day().split('-').map(Number)
  return new Date(Date.UTC(year, month - 1 + shift, 1))
}
const monthKey = (d: Date) => d.toISOString().slice(0, 7)
const seed: Entry[] = []
function sample(scope: Scope, kind: string, amount: number, offset: number, date: number, description: string, person = 'Me') {
  seed.push({ id: `MP-${1001 + seed.length}`, scope, kind, amount, date: `${monthKey(monthAt(offset))}-${String(date).padStart(2, '0')}T10:30`, description, person })
}
for (let i = 0; i < 6; i++) {
  sample('Business', 'Income', [24500, 42000, 35500, 61000, 53500, 72000][i], i - 5, 1, 'Client project payment')
  sample('Business', 'Expense', [10500, 18000, 14500, 26000, 20000, 28000][i], i - 5, 1, 'Studio operating costs')
  sample('Personal', 'Income', [36000, 34000, 43000, 37000, 41500, 47000][i], i - 5, 1, 'Monthly salary')
  sample('Personal', 'Expense', [14000, 19000, 17000, 27000, 21000, 25000][i], i - 5, 1, 'Living expenses')
}
sample('Business', 'Investment', 75000, -5, 1, 'Founder contribution')
sample('Business', 'Investment', 50000, -5, 1, 'Partner capital contribution', 'Partner')
sample('Business', 'Profit withdrawal', 12000, 0, 1, 'Profit distribution', 'Partner')
sample('Business', 'Capital withdrawal', 6000, 0, 1, 'Capital withdrawal')
sample('Business', 'Money lent', 9500, 0, 1, 'Short-term advance', 'Aarav Sharma')
sample('Business', 'Loss', 6000, 0, 1, 'Inventory write-down')
sample('Personal', 'Savings', 18000, 0, 1, 'Emergency fund')
sample('Personal', 'Money lent', 3500, 0, 1, 'Personal loan', 'Neha Patel')

const section = 'rounded-2xl border border-[#dfe7e0] bg-white'
const input = 'min-h-11 w-full rounded-lg border border-[#cfdad1] bg-white px-3 py-2 text-sm'
const greenButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#176747] px-4 text-sm font-bold text-white hover:bg-[#105439]'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#dce4dc] bg-white px-3 text-sm font-semibold hover:bg-[#f1f6f2]'
const muted = 'text-[#506259]'
const incoming = ['Income', 'Investment', 'Repayment']
const outgoing = ['Expense', 'Capital withdrawal', 'Profit withdrawal', 'Money lent', 'Savings']
const kinds = { Business: ['Income', 'Expense', 'Investment', 'Profit withdrawal', 'Capital withdrawal', 'Loss', 'Money lent', 'Repayment'], Personal: ['Income', 'Expense', 'Savings', 'Money lent', 'Repayment'] }

function Metric({ name, value, note, icon, tone }: { name: string; value: number; note: string; icon: string; tone: string }) {
  const colors: Record<string, string> = { green: 'bg-[#e9f5ed] text-[#176747]', red: 'bg-[#fceeea] text-[#a23a34]', gold: 'bg-[#fbf2dc] text-[#79500c]', blue: 'bg-[#edf2fa] text-[#385981]' }
  return <article className={`${section} p-4 lg:p-5`}>
    <div className="flex items-start justify-between gap-1"><span className={`${muted} pt-1.5 text-sm font-semibold`}>{name}</span><span className={`grid size-9 shrink-0 place-items-center rounded-lg ${colors[tone]}`}><Icon name={icon} size={18}/></span></div>
    <p className="mt-2 break-words font-heading text-[clamp(1.25rem,2.15vw,1.875rem)] leading-tight font-extrabold tracking-[-.055em]">{money(value)}</p>
    <p className={`mt-2 text-sm ${muted}`}>{note}</p>
  </article>
}

function Flow({ rows, scope }: { rows: Entry[]; scope: Scope }) {
  const [period, setPeriod] = useState(6)
  const [selected, setSelected] = useState<number | null>(null)
  const data = Array.from({ length: period }, (_, i) => {
    const d = monthAt(i - period + 1)
    const records = rows.filter(r => r.date.startsWith(monthKey(d)))
    const sum = (types: string[]) => records.reduce((total, r) => total + (types.includes(r.kind) ? r.amount : 0), 0)
    return { label: d.toLocaleDateString('en-IN', { month: 'short', timeZone: 'UTC' }), a: sum(['Income']), b: sum(['Expense']) }
  })
  const max = Math.max(40000, Math.ceil(Math.max(...data.flatMap(d => [d.a, d.b])) / 40000) * 40000)
  const pos = (v: number, i: number) => `${(i + .5) * 600 / period},${176 - v * 160 / max}`
  const line = (k: 'a' | 'b') => data.map((d, i) => pos(d[k], i)).join(' ')
  const focus = selected === null ? undefined : data[selected]
  return <article className={`${section} min-w-0 p-4 sm:p-5`}>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div><h2 className="font-heading text-lg font-extrabold">{scope === 'Business' ? 'Cash flow overview' : 'Monthly spending'}</h2><p className={`mt-1 text-sm ${muted}`}>Track your income and expenses over time</p></div>
      <label><span className="sr-only">Chart period</span><select className={secondary} value={period} onChange={e => { setPeriod(+e.target.value); setSelected(null) }}><option value={6}>Last 6 months</option><option value={3}>Last 3 months</option></select></label>
    </div>
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium"><span className="flex items-center gap-2"><i className="size-2.5 rounded-full bg-[#26835b]"/>Income</span><span className="flex items-center gap-2"><i className="size-2.5 rounded-full bg-[#cd635a]"/>Expenses</span></div>
    <div className="mt-3 grid grid-cols-[52px_minmax(0,1fr)]">
      <div className={`relative h-[184px] text-xs ${muted}`}>{[1, .75, .5, .25, 0].map((v, i) => <span key={v} className="absolute -translate-y-1/2" style={{ top: 16 + i * 40 }}>{v ? `₹${max * v / 1000}k` : '₹0'}</span>)}</div>
      <div className="min-w-0">
        <svg className="block h-[184px] w-full" viewBox="0 0 600 184" preserveAspectRatio="none" role="img" aria-label="Income and expense trends by month">
          <defs><linearGradient id="income-fill" x2="0" y2="1" x1="0" y1="0"><stop stopColor="#50a979" stopOpacity=".26"/><stop offset="100%" stopColor="#50a979" stopOpacity=".025"/></linearGradient></defs>
          {[16, 56, 96, 136, 176].map(y => <path key={y} d={`M0 ${y}H600`} stroke="#e5ebe5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke"/>)}
          <polygon points={`${300 / period},176 ${line('a')} ${600 - 300 / period},176`} fill="url(#income-fill)"/>
          <polyline points={line('a')} fill="none" stroke="#248257" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round"/>
          <polyline points={line('b')} fill="none" stroke="#cb6058" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round"/>
          {data.map((d, i) => <g key={d.label}>{(['a', 'b'] as const).map(k => { const [x, y] = pos(d[k], i).split(','); return <circle key={k} cx={x} cy={y} r={selected === i ? 5 : 3.7} fill={k === 'a' ? '#248257' : '#cb6058'} stroke="white" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/> })}</g>)}
        </svg>
        <div className="grid" style={{ gridTemplateColumns: `repeat(${period}, minmax(0, 1fr))` }}>{data.map((d, i) => <button type="button" aria-pressed={selected === i} aria-label={`${d.label}: income ${money(d.a)}, expense ${money(d.b)}`} className={`min-h-11 rounded text-xs font-semibold ${selected === i ? 'bg-[#e9f5ed] text-[#176747]' : muted}`} key={d.label} onClick={() => setSelected(selected === i ? null : i)}>{d.label}</button>)}</div>
      </div>
    </div>
    {focus && <p className={`mt-2 text-sm ${muted}`}>{focus.label}: {money(focus.a)} income · {money(focus.b)} expenses</p>}
  </article>
}

export default function App() {
  const [scope, setScope] = useState<Scope>('Business')
  const [page, setPage] = useState('Home')
  const [menu, setMenu] = useState(false)
  const [entries, setEntries] = useState(seed)
  const [query, setQuery] = useState('')
  const [paused, setPaused] = useState(false)
  const [done, setDone] = useState<string[]>([])
  const [account, setAccount] = useState(accountRoute)
  const [previewSignedIn, setPreviewSignedIn] = useState(false)
  useEffect(() => {
    const sync = () => {
      setAccount(accountRoute())
      setMenu(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const rows = entries.filter(r => r.scope === scope).sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
  const sum = (kind: string, person?: string) => rows.reduce((n, r) => n + (r.kind === kind && (!person || r.person === person) ? r.amount : 0), 0)
  const balance = [...incoming, ...outgoing].reduce((n, k) => n + (incoming.includes(k) ? 1 : -1) * sum(k), 0)
  const personal = scope === 'Personal'
  const split = personal ? [['Savings', sum('Savings'), '#b17c27'], ['Available balance', Math.max(0, balance), '#f2dfae']] as const : [['My investment', sum('Investment', 'Me'), '#217752'], ["Partner’s investment", sum('Investment', 'Partner'), '#9bc8ad']] as const
  const splitTotal = split.reduce((n, part) => n + part[1], 0)
  const go = (name: string) => { setPage(name); setMenu(false) }
  const save = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setEntries(old => [...old, { id: `MP-${1001 + old.length}`, scope, kind: String(f.get('kind')), amount: Number(f.get('amount')), person: String(f.get('person')), date: String(f.get('date')), description: String(f.get('description')) }])
    setQuery(''); go('History / Ledger')
  }
  const ledger = (list: Entry[]) => <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead className="border-y border-[#e6ece6] bg-[#f8faf8] text-[#506259]"><tr>{['Transaction', 'Person', 'Date & time (IST)', 'Amount', 'Proof'].map((v, i) => <th className={`px-4 py-3 font-semibold ${i === 3 ? 'text-right' : ''}`} key={v}>{v}</th>)}</tr></thead><tbody>
    {list.map(r => <tr className="border-b border-[#edf1ed] last:border-0" key={r.id}><td className="px-4 py-3"><div className="flex items-center gap-3"><span className={`grid size-9 shrink-0 place-items-center rounded-lg ${incoming.includes(r.kind) ? 'bg-[#e9f5ed] text-[#176747]' : 'bg-[#faeeeb] text-[#9f4038]'}`}><Icon size={16} name={incoming.includes(r.kind) ? 'downLeft' : 'upRight'}/></span><div><div className="font-bold">{r.description}</div><div className={muted}>{r.kind} · {r.id}</div></div></div></td><td className="px-4 py-3">{r.person}</td><td className={`px-4 py-3 ${muted}`}>{new Date(`${r.date}+05:30`).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</td><td className={`px-4 py-3 text-right font-bold whitespace-nowrap ${incoming.includes(r.kind) ? 'text-[#176747]' : 'text-[#9f4038]'}`}>{incoming.includes(r.kind) ? '+' : outgoing.includes(r.kind) ? '−' : ''}{money(r.amount)}</td><td className={`px-4 py-3 ${muted}`}>Not attached</td></tr>)}
    {!list.length && <tr><td colSpan={5} className={`px-4 py-8 text-center ${muted}`}>No matching transactions.</td></tr>}
  </tbody></table></div>
  if (account || !previewSignedIn) return <AccountScreens route={account ?? 'sign-in'} previewSignedIn={previewSignedIn} onPreviewSignIn={() => {
    setPreviewSignedIn(true)
    window.location.hash = 'workspace'
  }}/>
  return <div className="min-h-screen md:grid md:grid-cols-[226px_minmax(0,1fr)] xl:grid-cols-[244px_minmax(0,1fr)]">
    <aside className={`${menu ? 'block' : 'hidden'} bg-[#10372b] text-white md:sticky md:top-0 md:flex md:h-screen md:flex-col`}>
      <div className="flex items-center gap-3 px-5 pt-7 pb-6"><div className="grid size-10 place-items-center rounded-xl bg-[#bbf2cf] text-[#15442f]"><Icon name="shield" size={24}/></div><div><div className="font-heading text-[22px] leading-tight font-extrabold tracking-[-.045em]">MoneyProof<span className="text-[#a8ebbf]">.</span></div><div className="mt-0.5 text-sm text-[#c1d8c9]">Finance workspace</div></div></div>
      <nav aria-label="Main navigation" className="px-3 pb-4">
        <p className="mb-2 px-3 text-sm font-bold text-[#a9cab8]">Workspace</p>
        {nav.map(([icon, label], i) => <button key={label} type="button" aria-current={page === label ? 'page' : undefined} onClick={() => go(label)} className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-semibold ${i === 6 ? 'mt-4' : ''} ${page === label ? 'bg-[#265744] text-[#e3ffec]' : 'text-[#d3e6da] hover:bg-[#1d4938]'}`}><Icon name={icon} size={18}/>{label}{page === label && <span className="ml-auto size-1.5 shrink-0 rounded-full bg-[#adf0c4]"/>}</button>)}
      </nav>
      <div className="mt-auto px-4 pb-5">
        <div className="mb-4 rounded-xl border border-[#396352] bg-[#184235] p-3"><p className="flex items-center gap-2 text-sm font-bold text-[#d7f8e1]"><Icon name="shield" size={16}/> Wireframe preview</p><p className="mt-1 text-sm leading-snug text-[#bfd8ca]">Sample figures only. Changes reset on reload.</p></div>
        <button type="button" onClick={() => go('Settings')} className="flex min-h-11 w-full items-center gap-3 rounded-lg text-left"><span className="grid size-9 place-items-center rounded-full bg-[#d9eadc] text-sm font-extrabold text-[#194331]">MP</span><span><b className="block text-sm">My workspace</b><span className="text-sm text-[#bfd8ca]">Admin preview</span></span><span className="ml-auto"><Icon name="more" size={17}/></span></button>
      </div>
    </aside>
    <div className="min-w-0">
      <header className="border-b border-[#e0e8e0] bg-white"><div className="mx-auto flex min-h-[65px] max-w-[1550px] flex-wrap items-center justify-between gap-2 px-4 sm:px-7 xl:px-9"><div className="flex items-center gap-2 text-sm"><button type="button" aria-label="Toggle navigation" aria-expanded={menu} className={`${secondary} md:hidden`} onClick={() => setMenu(!menu)}><Icon name="menu"/></button><span className={`hidden sm:inline ${muted}`}>Workspace</span><span className="hidden text-[#617369] sm:inline">/</span><b>{page === 'Home' ? 'Overview' : page}</b></div><span className="hidden items-center gap-2 rounded-full bg-[#eef5ee] px-3 py-1.5 text-sm font-semibold text-[#365b47] sm:flex"><span className="size-2 rounded-full bg-[#408a62]"/> Demo workspace</span></div></header>
      <main className="mx-auto max-w-[1550px] px-4 pt-6 pb-10 sm:px-7 xl:px-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-sm font-bold tracking-[.11em] text-[#2f694c] uppercase">Financial workspace</p><h1 className="mt-1 font-heading text-3xl leading-tight font-extrabold tracking-[-.055em] sm:text-[38px]">{page === 'Home' ? 'Finance overview' : page}</h1><p className={`mt-2 text-sm sm:text-base ${muted}`}>{page === 'Home' ? 'Every rupee has a story. Every transaction has proof.' : 'Explore the MoneyProof workflows with sample data.'}</p></div>
          {page !== 'Add Transaction' && <button type="button" className={greenButton} onClick={() => go('Add Transaction')}><Icon name="plus" size={18}/> Add transaction</button>}
        </div>
        <div className="mt-6 grid w-full grid-cols-2 gap-1 rounded-xl border border-[#dce6dd] bg-[#eaf0ea] p-1 sm:w-fit" role="group" aria-label="Finance workspace">
          {(['Business', 'Personal'] as const).map(v => <button type="button" key={v} aria-pressed={scope === v} onClick={() => { setScope(v); setQuery('') }} className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-bold sm:px-4 ${scope === v ? `bg-white shadow-sm ${v === 'Personal' ? 'text-[#79500c]' : 'text-[#176747]'}` : 'text-[#506259] hover:bg-white/60'}`}><Icon name={v === 'Business' ? 'briefcase' : 'user'} size={17}/>{v} Finance</button>)}
        </div>
        {(page === 'Home' || page === 'Analytics') && <>
          <div className="mt-6 mb-3 flex flex-wrap items-center justify-between gap-2"><h2 className="font-heading text-lg font-extrabold">{scope} snapshot</h2><span className={`flex items-center gap-2 text-sm ${muted}`}><Icon name="calendar" size={16}/> {monthAt(0).toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' })} · IST</span></div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            <Metric name={personal ? 'Available balance' : 'Business cash balance'} value={balance} note={personal ? 'Personal cash only' : 'Net available cash'} icon="wallet" tone={personal ? 'gold' : 'green'}/>
            <Metric name={personal ? 'Personal income' : 'Total investments'} value={sum(personal ? 'Income' : 'Investment')} note={personal ? 'All recorded income' : 'My capital + partner capital'} icon={personal ? 'downLeft' : 'users'} tone={personal ? 'green' : 'blue'}/>
            <Metric name={personal ? 'Personal expenses' : 'Total income'} value={sum(personal ? 'Expense' : 'Income')} note={personal ? 'All recorded expenses' : 'All business revenue'} icon={personal ? 'upRight' : 'downLeft'} tone={personal ? 'red' : 'green'}/>
            <Metric name={personal ? 'Personal savings' : 'Total expenses'} value={sum(personal ? 'Savings' : 'Expense')} note={personal ? 'Set aside from available cash' : 'Operating costs only'} icon={personal ? 'wallet' : 'upRight'} tone={personal ? 'gold' : 'red'}/>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
            <Flow rows={rows} scope={scope}/>
            <article className={`${section} p-4 sm:p-5`}><h2 className="font-heading text-lg font-extrabold">{personal ? 'Savings breakdown' : 'Investment split'}</h2><p className={`mt-1 text-sm ${muted}`}>{personal ? 'Savings and available personal cash' : 'Capital contributed by each partner'}</p>
              <div role="img" aria-label={`${split[0][0]} ${money(split[0][1])}; ${split[1][0]} ${money(split[1][1])}`} className="relative mx-auto my-5 grid size-[146px] place-items-center rounded-full" style={{ background: `conic-gradient(${split[0][2]} 0 ${splitTotal ? split[0][1] * 100 / splitTotal : 0}%, ${split[1][2]} 0 100%)` }}><div className="grid size-[113px] place-content-center rounded-full bg-white text-center"><b className="font-heading text-xl tracking-tight">{money(splitTotal)}</b><span className={`text-sm ${muted}`}>{personal ? 'Combined' : 'Total capital'}</span></div></div>
              <div className="divide-y divide-[#e8eee8]">{split.map(([label, value, color]) => <div key={label} className="flex items-center justify-between gap-2 py-2 text-sm"><span className="flex items-center gap-2"><i className="size-2.5 shrink-0 rounded-full" style={{ background: color }}/>{label}</span><b>{money(value)}</b></div>)}</div>
            </article>
          </div>
          {page === 'Home' && <section className={`${section} mt-5 overflow-hidden`}><div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5"><div><h2 className="font-heading text-lg font-extrabold">Recent transactions</h2><p className={`mt-1 text-sm ${muted}`}>Latest activity in {scope.toLowerCase()} finance</p></div><button className={secondary} type="button" onClick={() => go('History / Ledger')}>View ledger <Icon name="right" size={16}/></button></div>{ledger(rows.slice(0, 5))}</section>}
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-3"><Metric name="Money outside" value={sum('Money lent') - sum('Repayment')} note="Net receivables" icon="outside" tone="gold"/>{!personal && <><Metric name="Withdrawals" value={sum('Capital withdrawal') + sum('Profit withdrawal')} note={`${money(sum('Capital withdrawal'))} capital · ${money(sum('Profit withdrawal'))} profit`} icon="upRight" tone="red"/><Metric name="Recorded losses" value={sum('Loss')} note="Not deducted again from cash" icon="chart" tone="red"/></>}</div>
        </>}
        {page === 'History / Ledger' && <section className={`${section} mt-6 overflow-hidden`}><div className="p-4 sm:p-5"><label className="block max-w-sm"><span className="mb-1 block text-sm font-bold">Search transactions</span><input className={input} type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by ID, person or category"/></label></div>{ledger(rows.filter(r => `${r.id} ${r.person} ${r.kind} ${r.description}`.toLowerCase().includes(query.toLowerCase())))}</section>}
        {page === 'Add Transaction' && <form key={scope} onSubmit={save} className={`${section} mt-6 max-w-2xl p-4 sm:p-6`}><h2 className="font-heading text-lg font-extrabold">New {scope.toLowerCase()} transaction</h2><p className={`mt-1 text-sm ${muted}`}>Preview only. This entry won’t be saved after a reload.</p><div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-semibold">Category<select name="kind" className={input}>{kinds[scope].map(k => <option key={k}>{k}</option>)}</select></label>
          <label className="grid gap-1 text-sm font-semibold">Amount (₹)<input name="amount" className={input} type="number" min="0.01" step="0.01" required/></label>
          <label className="grid gap-1 text-sm font-semibold">Responsible person<input name="person" className={input} defaultValue="Me" required/></label>
          <label className="grid gap-1 text-sm font-semibold">Date & time (IST)<input name="date" className={input} type="datetime-local" defaultValue={`${day()}T09:00`} required/></label>
          <label className="grid gap-1 text-sm font-semibold sm:col-span-2">Description<textarea name="description" className={input} required rows={3}/></label>
        </div><div className="mt-4 flex flex-wrap gap-2"><button className={greenButton}>Save sample entry</button><button type="button" className={secondary} onClick={() => go('Home')}>Cancel</button></div></form>}
        {page === 'Money Outside Business' && <section className={`${section} mt-6 overflow-hidden`}><div className="p-5"><h2 className="font-heading text-lg font-extrabold">{scope} receivables</h2><p className={`mt-1 text-sm ${muted}`}>{money(sum('Money lent') - sum('Repayment'))} outstanding across sample entries.</p></div>{ledger(rows.filter(r => ['Money lent', 'Repayment'].includes(r.kind)))}</section>}
        {page === 'Daily ₹40 Tracker' && <section className={`${section} mt-6 max-w-2xl p-5`}><h2 className="font-heading text-lg font-extrabold">Daily ₹40 check-in</h2><p className={`mt-1 text-sm ${muted}`}>Tracking only. Does not affect either balance.</p><p className="mt-4 text-sm" aria-live="polite">{paused ? 'Paused' : 'Active'} · {done.length} completed in this preview</p><div className="mt-4 flex flex-wrap gap-2"><button type="button" className={greenButton} disabled={paused || done.includes(day())} onClick={() => setDone([...done, day()])}>{done.includes(day()) ? 'Completed today' : 'Mark today complete'}</button><button type="button" className={secondary} onClick={() => setPaused(!paused)}>{paused ? 'Resume tracker' : 'Pause tracker'}</button></div></section>}
        {page === 'Settings' && <section className={`${section} mt-6 max-w-2xl p-5`}><h2 className="font-heading text-lg font-extrabold">Workspace settings</h2><dl className="mt-3 divide-y divide-[#e8eee8] text-sm">{[['Currency', 'Indian rupee (INR)'], ['Time zone', 'Asia/Kolkata (IST)'], ['Mode', 'Wireframe · sample data only'], ['Authentication and storage', 'Not connected']].map(([key, val]) => <div className="flex justify-between gap-4 py-3" key={key}><dt className={muted}>{key}</dt><dd className="text-right font-bold">{val}</dd></div>)}</dl></section>}
        <footer className={`mt-6 flex flex-wrap items-center gap-x-5 border-t border-[#dce6dd] pt-2 text-sm ${muted}`}><a href="#privacy" className="inline-flex min-h-11 items-center hover:underline">Privacy policy</a><a href="#terms" className="inline-flex min-h-11 items-center hover:underline">Terms of use</a></footer>
      </main>
    </div>
  </div>
}
