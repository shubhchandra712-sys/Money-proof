import { useEffect, useRef, useState, type FormEvent } from 'react'

const titles = {
  'sign-in': 'Sign in to MoneyProof',
  'sign-up': 'Create your MoneyProof account',
  'verify-email': 'Verify your email',
  'forgot-password': 'Reset your password',
  'reset-email': 'Check your inbox',
  'reset-password': 'Set a new password',
  'password-updated': 'Password reset complete',
  privacy: 'MoneyProof Privacy Policy',
  terms: 'Data Isolation Terms',
}
type Route = keyof typeof titles
type Legal = 'privacy' | 'terms'

export function accountRoute(): Route | null {
  const value = window.location.hash.slice(1)
  return Object.hasOwn(titles, value) ? value as Route : null
}

const field = 'min-h-11 w-full rounded-lg border border-[#bbc8c1] bg-white px-3.5 text-sm placeholder:text-[#54615b]'
const primary = 'inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#05271d] px-4 text-sm font-bold text-white hover:bg-[#103b2e]'
const link = 'rounded-sm font-bold text-[#103b2e] hover:underline'
const action = `${link} inline-flex min-h-11 items-center`
const text = 'text-sm leading-[1.5] text-[#505b55]'
const card = 'rounded-[18px] border border-[#c2cdc6] bg-white p-6 shadow-[0_1px_2px_#10372b12] sm:p-9'
const caption = 'font-heading text-[clamp(1.45rem,2vw,1.8rem)] leading-tight font-extrabold tracking-[-.045em]'

const policies: Record<Legal, { intro: string; sections: [string, string][] }> = {
  privacy: {
    intro: 'MoneyProof is designed around financial separation, partner transparency, and verifiable audit trails. This draft outlines the intended safeguards and explains what the preview does today.',
    sections: [
      ['Complete Separation of Personal & Business Data', 'Personal income, expenses, savings, Daily ₹40 Tracker entries, and personal loans are designed to stay separate from business records and never affect business cash balances. The preview separates the calculations, but does not enforce database-level access.'],
      ['Partner Read-Only Permissions', 'The intended partner role can see only its own investments and withdrawals, without access to the admin’s personal finances or the ability to change business records. Role selection is illustrative in this preview and does not grant or restrict access.'],
      ['Proof Attachments & Immutable Audit Logs', 'The live design calls for private receipt storage and an audit trail showing who changed a record, what changed, and when in Asia/Kolkata (IST). Attachments and audit storage are not enabled in this preview. A ledger entry alone is not payment proof.'],
      ['Contact & Data Requests', 'Account export, closure, and security requests are not available in the preview. Use fictional details only. Form inputs stay in browser memory, and refreshing resets demo edits. Google Fonts loads separately and does not receive your form values.'],
    ],
  },
  terms: {
    intro: 'MoneyProof is an interactive design preview for testing finance workflows, not an accounting, banking, or payment service.',
    sections: [
      ['Using the preview', 'Use fictitious details and illustrative amounts only. The sign-in, verification, and password reset flows are simulated. They do not create an account, send an email, or protect the demo.'],
      ['Financial records and proof', 'Preview balances are illustrative. A ledger entry does not verify that a payment happened. Do not rely on this preview as the sole record of any transaction.'],
      ['Availability', 'Preview changes are not durable. Refreshing the page resets edited records. A live service would need its own terms, privacy notice, and access controls before use with real financial information.'],
    ],
  },
}

const glyphs = {
  shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11ZM9 12l2 2 4-4',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4m-4 4v2',
  eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Zm13 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
  eyeOff: 'M3 3l18 18M10 6a10 10 0 0 1 2 0c6 0 10 6 10 6a19 19 0 0 1-4 4M6 7a19 19 0 0 0-4 5s4 6 10 6a10 10 0 0 0 3-.5',
  reset: 'M4 5v5h5m-5 0a8 8 0 1 1 1 7m7-9v5l3 2',
  ledger: 'M4 4h16v16H4zM8 8h8m-8 4h8m-8 4h5',
  back: 'M19 12H5m6-6-6 6 6 6',
}

function Mark({ icon, size = 18 }: { icon: keyof typeof glyphs; size?: number }) {
  return <svg className="shrink-0" aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={glyphs[icon]}/></svg>
}

function Brand({ light = false, dashboard = false }: { light?: boolean; dashboard?: boolean }) {
  return <a href={dashboard ? '#workspace' : '#sign-in'} aria-label={dashboard ? 'MoneyProof dashboard' : 'MoneyProof sign in'} className={`inline-flex min-h-11 w-fit items-center gap-3 rounded-lg font-heading text-[21px] font-bold tracking-tight ${light ? 'text-white' : ''}`}><span className={`grid size-10 place-items-center rounded-xl text-[#bce9d7] ${light ? 'bg-[#244c3f]' : 'bg-[#103b2e]'}`}><Mark icon="shield" size={19}/></span>MoneyProof</a>
}

export default function AccountScreens({ route, previewSignedIn, onPreviewSignIn }: { route: Route; previewSignedIn: boolean; onPreviewSignIn: () => void }) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [business, setBusiness] = useState('')
  const [role, setRole] = useState<'admin' | 'partner'>('admin')
  const [remember, setRemember] = useState(false)
  const [consent, setConsent] = useState(false)
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState('')
  const [legalReturn, setLegalReturn] = useState<Route | 'workspace'>(previewSignedIn ? 'workspace' : 'sign-in')
  const [pending, setPending] = useState<'signup' | 'reset' | null>(null)
  const [success, setSuccess] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const legal = route === 'privacy' || route === 'terms' ? route : null
  const signup = route === 'sign-up'
  const signin = route === 'sign-in'
  const forgot = route === 'forgot-password'
  const reset = route === 'reset-password'
  const verify = route === 'verify-email'
  const resetEmail = route === 'reset-email'
  const updated = route === 'password-updated'
  const allowed = !(verify || reset || resetEmail || updated) || pending === (verify ? 'signup' : 'reset')
  const go = (next: Route) => { window.location.hash = next }
  useEffect(() => {
    setPassword('')
    setConfirm('')
    setVisible(false)
    setError('')
    heading.current?.focus({ preventScroll: true })
  }, [route])

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (reset && password !== confirm) { setError('The passwords do not match.'); return }
    if (signup) { setSuccess(''); setPending('signup'); go('verify-email') }
    if (forgot) { setSuccess(''); setPending('reset'); go('reset-email') }
    if (reset) go('password-updated')
    if (signin) onPreviewSignIn()
  }
  const legalLink = (page: Legal, style = link) => <a className={style} href={`#${page}`} onClick={() => { if (!legal) setLegalReturn(route) }}>{page === 'privacy' ? 'Privacy Policy' : 'Data Isolation Terms'}</a>
  const intro = signin ? 'Access your business ledger or read-only partner portal.' : signup ? 'Choose your account role to preview permission settings.' : forgot ? 'Enter a sample MoneyProof email address to preview the password reset link.' : reset ? 'Use at least 8 characters and confirm your new sample password.' : verify ? 'A live account would require email verification before sign-in.' : resetEmail ? 'A live account would receive a password reset link at this step.' : 'You’ve reached the end of the password recovery preview.'
  const split = signin || signup

  if (legal) return <div className="min-h-screen bg-[#f1f2ef] text-[#212623]">
    <header className="bg-[#103b2e] text-white"><div className="mx-auto flex min-h-[72px] max-w-[1056px] flex-wrap items-center justify-between gap-x-4 px-5">
      <Brand light dashboard={previewSignedIn}/>
      <nav aria-label="Account" className="flex flex-wrap items-center gap-3 text-sm font-semibold"><a href="#sign-in" className="inline-flex min-h-11 items-center rounded px-2 text-[#c8e6da] hover:text-white">Sign In</a><a href="#sign-up" className="inline-flex min-h-11 items-center rounded-lg bg-[#244c3f] px-4 hover:bg-[#315d4e]">Create Account</a></nav>
    </div></header>
    <main className="mx-auto max-w-[996px] px-4 pt-7 pb-12 sm:px-6 sm:pt-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 text-sm"><a href={`#${legalReturn}`} className={`${action} gap-2`}><Mark icon="back" size={16}/>{legalReturn === 'workspace' ? 'Back to Dashboard' : legalReturn === 'sign-up' ? 'Back to Create Account' : legalReturn === 'forgot-password' ? 'Back to Password Reset' : 'Back to Sign In'}</a><span className="font-mono text-[#53615a]">Policy draft · IST</span></div>
      <article className={`${card} sm:p-11`}>
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#c9f7e5] px-2.5 py-1 text-sm font-semibold text-[#124734]"><Mark icon="shield" size={13}/>Data Protection &amp; Financial Isolation</span>
        <h1 tabIndex={-1} ref={heading} className={caption}>{titles[route]}</h1>
        <p className={`${text} mt-2 max-w-[640px] sm:text-base`}>{policies[legal].intro}</p>
        <div className="mt-6 space-y-8 border-t border-[#cbd5ce] pt-8">
          {policies[legal].sections.map(([title, body], i) => <section key={title}><h2 className="font-heading text-xl font-bold tracking-[-.025em] sm:text-[22px]">{i + 1}. {title}</h2><p className={`${text} mt-2 max-w-[640px] sm:text-base`}>{body}</p></section>)}
        </div>
      </article>
    </main>
  </div>

  return <div className={`min-h-screen bg-[#f1f2ef] text-[#212623] ${split ? 'md:grid md:grid-cols-[5fr_7fr]' : ''}`}>
    {split && <aside className="flex flex-col justify-between gap-5 bg-[#103b2e] px-6 py-5 text-white md:gap-10 md:px-[clamp(28px,3.7vw,56px)] md:py-12">
      <Brand light/>
      <div className="hidden md:block">
        <p className="max-w-[430px] font-heading text-[clamp(1.9rem,2.8vw,2.65rem)] leading-[1.2] font-extrabold tracking-[-.04em]">{signup ? 'Clear records for partners. Complete privacy for you.' : <>Every rupee has<br className="hidden xl:inline"/> a story. Every transaction has proof.</>}</p>
        <p className="mt-6 max-w-[450px] text-base leading-relaxed text-[#aad0c0]">{signup ? 'Create your Admin workspace to manage business and personal ledgers separately, or join as a Read-Only Partner to view your investments and withdrawals.' : 'Maintain transparent business records between partners while keeping your personal finances completely private and isolated.'}</p>
        {signin && <ul className="mt-5 space-y-3 border-t border-[#356353] pt-4 text-sm text-[#d2e8df]"><li className="flex items-center gap-3"><Mark icon="shield"/> Admin &amp; Read-Only Partner role isolation</li><li className="flex items-center gap-3"><Mark icon="ledger"/> Audit logs with IST timestamps &amp; receipts</li></ul>}
      </div>
      <p className="hidden text-sm text-[#aad0c0] md:block">{signup ? 'Supabase Row Level Security planned · Preview only' : 'Currency: INR (₹) · Timezone: Asia/Kolkata (IST)'}</p>
    </aside>}
    <main className={`flex min-w-0 flex-col items-center justify-center px-4 py-8 sm:px-8 md:py-12 ${split ? '' : 'min-h-screen'}`}>
      {!split && <div className="mb-7"><Brand/></div>}
      <div className={`relative w-full ${signup ? 'max-w-[504px]' : 'max-w-[488px]'}`}>
        <section className={card}>
          {!split && <div className="mb-4 grid size-12 place-items-center rounded-full bg-[#c9f7e5] text-[#124734]"><Mark icon={verify ? 'mail' : 'reset'} size={23}/></div>}
          <h1 tabIndex={-1} ref={heading} className={caption}>{titles[route]}</h1>
          <p className={`${text} mt-1.5`}>{allowed ? intro : 'Start the flow again to preview this step.'}</p>
          {!allowed ? <a className={`${primary} mt-5`} href={verify ? '#sign-up' : '#forgot-password'}>{verify ? 'Go to sign-up' : 'Start password recovery'}</a> : <>
            {success && signin && <p role="status" className="mt-4 rounded-lg bg-[#e9f5ed] p-3 text-sm text-[#176747]">{success}</p>}
            {(signin || signup || forgot || reset) && <form key={route} onSubmit={submit} className="mt-6 grid gap-4">
              {signup && <>
                <fieldset><legend className="mb-1.5 text-sm font-bold">Account Role</legend><div className="grid grid-cols-2 gap-3">
                  {([['admin', 'Business Admin', 'Full access'], ['partner', 'Partner', 'Read-only']] as const).map(([value, label, detail]) => <label key={value} className={`flex min-h-[60px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${role === value ? 'border-[#103b2e] bg-[#e9fff5]' : 'border-[#bbc8c1]'}`}><input type="radio" name="account-role" value={value} checked={role === value} onChange={() => setRole(value)} className="size-4 shrink-0 accent-[#05271d]"/><span><span className="block font-semibold leading-tight">{label}</span><span className="block text-[#505b55]">{detail}</span></span></label>)}
                </div></fieldset>
                <label className="grid gap-1.5 text-sm font-bold">Full name<input className={field} value={name} onChange={e => setName(e.target.value)} placeholder="Arjun Mehta" autoComplete="off" required/></label>
                <label className="grid gap-1.5 text-sm font-bold">Business name<input className={field} value={business} onChange={e => setBusiness(e.target.value)} placeholder="Kaveri Supply Co." autoComplete="off" required/></label>
              </>}
              {!reset && <label className="grid gap-1.5 text-sm font-bold">{forgot ? 'Registered email' : 'Email address'}<span className="relative block">{!signup && <span className="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-[#505b55]"><Mark icon="mail" size={16}/></span>}<input className={`${field} ${signup ? '' : 'pl-10'}`} type="email" autoComplete="off" placeholder="arjun@kaverisupply.in" value={email} onChange={e => setEmail(e.target.value)} required/></span></label>}
              {!forgot && <div>
                <div className="mb-1.5 flex min-h-5 flex-wrap items-center justify-between gap-x-2"><label className="text-sm font-bold" htmlFor="account-password">{reset ? 'New password' : 'Password'}</label>{signin && <a href="#forgot-password" className={`${link} relative text-sm after:absolute after:inset-x-0 after:-inset-y-3`}>Forgot password?</a>}</div>
                <div className="relative">{!signup && <span className="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-[#505b55]"><Mark icon="lock" size={16}/></span>}<input id="account-password" className={`${field} ${signup ? '' : 'pr-12 pl-10'}`} type={visible ? 'text' : 'password'} autoComplete="new-password" placeholder={signup ? 'Minimum 8 characters' : 'Enter your password'} minLength={signin ? undefined : 8} aria-invalid={reset && !!error || undefined} value={password} onChange={e => { setPassword(e.target.value); setError('') }} required/>{!signup && <button type="button" aria-controls="account-password" aria-label="Show password" aria-pressed={visible} onClick={() => setVisible(!visible)} className="absolute inset-y-0 right-0 my-auto grid size-11 place-items-center rounded-lg text-[#505b55] hover:bg-[#eef5ee]"><Mark icon={visible ? 'eyeOff' : 'eye'} size={17}/></button>}</div>
              </div>}
              {reset && <label className="grid gap-1.5 text-sm font-bold">Confirm new password<input className={field} type="password" autoComplete="new-password" aria-invalid={!!error || undefined} aria-describedby={error ? 'password-error' : undefined} value={confirm} onChange={e => { setConfirm(e.target.value); setError('') }} required/></label>}
              {error && <p id="password-error" role="alert" className="text-sm font-semibold text-[#9f4038]">{error}</p>}
              {signin && <div><label className={`${text} flex min-h-11 cursor-pointer items-center gap-2.5`}><input type="checkbox" className="size-4 shrink-0 accent-[#05271d]" checked={remember} onChange={e => setRemember(e.target.checked)}/>Keep me signed in</label>{remember && <p className={text} role="status">This option is simulated. No session will be saved.</p>}</div>}
              {signup && <div className={`${text} flex min-h-11 items-start gap-2.5 pt-1`}><input id="account-consent" type="checkbox" className="mt-1 size-4 shrink-0 accent-[#05271d]" checked={consent} onChange={e => setConsent(e.target.checked)} required/><div><label htmlFor="account-consent" className="cursor-pointer">I agree to the MoneyProof</label>{' '}{legalLink('privacy')}{' and '}{legalLink('terms')}.</div></div>}
              <button className={primary}>{signin ? 'Sign In to Dashboard' : signup ? 'Create MoneyProof Account' : forgot ? 'Send Reset Link' : 'Reset Sample Password'}</button>
            </form>}
            {split && <div className={`${text} mt-6 border-t border-[#cbd5ce] pt-1 text-center`}>
              {signin ? <>New to MoneyProof? <a className={action} href="#sign-up">Create an account</a></> : <>Already have an account? <a className={action} href="#sign-in">Sign in</a></>}
              {signin && <p className="mt-1">By signing in, you agree to our {legalLink('privacy')} &amp; {legalLink('terms')}.</p>}
            </div>}
            {forgot && <div className="mt-6 flex flex-wrap items-center justify-between gap-x-3 border-t border-[#cbd5ce] pt-1 text-sm"><a className={`${action} gap-2`} href="#sign-in"><Mark icon="back" size={16}/>Back to Sign In</a>{legalLink('privacy', `${action} font-medium text-[#505b55]`)}</div>}
            {(verify || resetEmail || updated) && <div className="mt-5 grid gap-3">
              {!updated && <p className={`${text} break-words rounded-xl bg-[#eef5ee] p-3`}>Sample recipient: <strong>{email}</strong>. No email was sent.</p>}
              {verify && <p className={text}>Selected role: {role === 'admin' ? 'Business Admin' : 'Read-only Partner'}. No permissions were assigned.</p>}
              {verify && <button type="button" className={primary} onClick={() => { setSuccess('Email verification preview complete. You can now try the sign-in screen.'); setPending(null); go('sign-in') }}>Simulate email verification</button>}
              {resetEmail && <><a className={primary} href="#reset-password">Open sample reset link</a><a className={`${action} text-sm`} href="#forgot-password">Use a different email</a></>}
              {updated && <button type="button" className={primary} onClick={() => { setSuccess('Password reset preview complete. No password was changed.'); setPending(null); go('sign-in') }}>Return to sign-in</button>}
            </div>}
          </>}
        </section>
        <p className={`${text} mt-3 text-center md:absolute md:inset-x-0`} role="note">Preview only. Use fictional details. No accounts or emails.</p>
      </div>
    </main>
  </div>
}
