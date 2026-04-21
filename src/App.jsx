import React, { useState, useEffect, useRef } from 'react'
import BackgroundOrbs from './components/BackgroundOrbs'
import InputForm from './components/InputForm'
import AuditDisplay from './components/AuditDisplay'
import { calculateAudit, buildCacheKey, readCache } from './engine/prediction'

const BINARY = Array.from({length:90},()=>Math.random()>.5?'1':'0').join(' ')
const INIT   = { title:'', region:'Metro', gender:'All', language:'Hindi', metaLanguage:'Hindi', subscriberCount:'' }

/* ─────────────────────────────────────────
   glassLevel: 0 = darkest, 100 = lightest
   We interpolate all glass values from it.
───────────────────────────────────────── */
function lerp(a, b, t) { return a + (b - a) * t }

function getGlassVars(level) {
  const t = level / 100
  return {
    // card background opacity: dark=0.04 → light=0.22
    cardBg:        `rgba(255,255,255,${lerp(0.04, 0.22, t).toFixed(3)})`,
    // blur amount: dark=20px → light=90px (heavier blur in Bright keeps text legible)
    blur:          `blur(${lerp(20, 90, t).toFixed(0)}px) saturate(${lerp(160, 260, t).toFixed(0)}%) brightness(${lerp(1.0, 1.12, t).toFixed(2)})`,
    // top border brightness
    borderTop:     `rgba(255,255,255,${lerp(0.18, 0.75, t).toFixed(2)})`,
    borderLeft:    `rgba(255,255,255,${lerp(0.08, 0.35, t).toFixed(2)})`,
    borderRight:   `rgba(255,255,255,${lerp(0.04, 0.12, t).toFixed(2)})`,
    borderBottom:  `rgba(255,255,255,${lerp(0.03, 0.08, t).toFixed(2)})`,
    // top sheen opacity
    sheenTop:      lerp(0.06, 0.28, t).toFixed(3),
    sheenMid:      lerp(0.01, 0.08, t).toFixed(3),
    // inset highlight
    insetHighlight:`rgba(255,255,255,${lerp(0.25, 0.7, t).toFixed(2)})`,
    // shadow depth: dark=heavy, light=softer
    shadowDepth:   lerp(0.6, 0.25, t).toFixed(2),
    // orb opacity multiplier
    orbMult:       lerp(0.6, 1.4, t).toFixed(2),
    // text color
    textColor:     `rgba(255,255,255,${lerp(0.7, 1.0, t).toFixed(2)})`,
    // label color
    labelColor:    `rgba(255,255,255,${lerp(0.25, 0.55, t).toFixed(2)})`,
  }
}

/* ─── Glass Card ─── */
export function GlassCard({ children, style = {}, glow = false, g }) {
  const v = g || getGlassVars(50)
  return (
    <div style={{
      position: 'relative',
      borderRadius: 24,
      background: v.cardBg,
      backdropFilter: v.blur,
      WebkitBackdropFilter: v.blur,
      borderTop:    `1px solid ${v.borderTop}`,
      borderLeft:   `1px solid ${v.borderLeft}`,
      borderRight:  `1px solid ${v.borderRight}`,
      borderBottom: `1px solid ${v.borderBottom}`,
      boxShadow: glow
        ? `0 0 0 1px rgba(0,242,255,0.22), 0 0 50px rgba(0,242,255,0.2), 0 0 100px rgba(0,242,255,0.08), 0 20px 60px rgba(0,0,0,${v.shadowDepth}), inset 0 1px 0 ${v.insetHighlight}`
        : `0 20px 60px rgba(0,0,0,${v.shadowDepth}), 0 4px 16px rgba(0,0,0,0.25), inset 0 1px 0 ${v.insetHighlight}`,
      overflow: 'hidden',
      ...style,
    }}>
      {/* Top highlight band */}
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:'45%',
        borderRadius:'24px 24px 60% 60% / 24px 24px 40px 40px',
        pointerEvents:'none', zIndex:0,
        background:`linear-gradient(180deg, rgba(255,255,255,${v.sheenTop}) 0%, rgba(255,255,255,${v.sheenMid}) 55%, transparent 100%)`,
      }}/>
      {/* Bottom soft edge */}
      <div style={{
        position:'absolute', bottom:0, left:0, right:0, height:'25%',
        borderRadius:'0 0 24px 24px', pointerEvents:'none', zIndex:0,
        background:`linear-gradient(0deg, rgba(255,255,255,${v.sheenMid}) 0%, transparent 100%)`,
      }}/>
      <div style={{ position:'relative', zIndex:1, padding:24, height:'100%', boxSizing:'border-box' }}>
        {children}
      </div>
    </div>
  )
}

/* ─── Dark / Bright toggle button ─── */
function ModeToggle({ bright, onToggle }) {
  return (
    <button
      onClick={onToggle}
      style={{
        position: 'fixed',
        top: 24,
        left: 24,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 18px',
        borderRadius: 999,
        cursor: 'pointer',
        border: 'none',
        outline: 'none',
        overflow: 'hidden',
        transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
        background: bright
          ? 'rgba(255,255,255,0.18)'
          : 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(40px) saturate(200%)',
        WebkitBackdropFilter: 'blur(40px) saturate(200%)',
        borderTop: bright
          ? '1px solid rgba(255,255,255,0.7)'
          : '1px solid rgba(255,255,255,0.3)',
        borderLeft: '1px solid rgba(255,255,255,0.15)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
        boxShadow: bright
          ? '0 8px 32px rgba(0,242,255,0.2), 0 2px 8px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.6)'
          : '0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.25)',
      }}
    >
      {/* top sheen */}
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:'55%',
        borderRadius:'999px 999px 60% 60% / 999px 999px 12px 12px',
        background: bright
          ? 'linear-gradient(180deg,rgba(255,255,255,0.3) 0%,transparent 100%)'
          : 'linear-gradient(180deg,rgba(255,255,255,0.12) 0%,transparent 100%)',
        pointerEvents:'none',
      }}/>

      {/* icon */}
      <span style={{
        fontSize: 16,
        lineHeight: 1,
        filter: bright
          ? 'drop-shadow(0 0 6px rgba(255,220,0,0.8))'
          : 'drop-shadow(0 0 6px rgba(0,242,255,0.6))',
        transition: 'filter 0.3s',
        position: 'relative', zIndex: 1,
      }}>
        {bright ? '☀️' : '🌙'}
      </span>

      {/* label */}
      <span style={{
        fontFamily: "'Outfit',sans-serif",
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: bright ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.7)',
        transition: 'color 0.3s',
        position: 'relative', zIndex: 1,
      }}>
        {bright ? 'Bright' : 'Dark'}
      </span>
    </button>
  )
}

/* ─── Chain-link toggle between Profile A and Profile B ─── */
function ChainLinkButton({ synced, onClick }) {
  const color = synced ? '#00f2ff' : 'rgba(255,255,255,0.4)'
  return (
    <button
      onClick={onClick}
      title={synced ? 'Profiles are linked — click to unlink' : 'Profiles are independent — click to link'}
      style={{
        width: 44, height: 44, borderRadius: '50%',
        display:'flex', alignItems:'center', justifyContent:'center',
        cursor:'pointer', outline:'none',
        background: synced ? 'rgba(0,242,255,0.12)' : 'rgba(255,255,255,0.04)',
        border: `1px solid ${synced ? 'rgba(0,242,255,0.55)' : 'rgba(255,255,255,0.15)'}`,
        boxShadow: synced
          ? '0 0 18px rgba(0,242,255,0.35), inset 0 1px 0 rgba(255,255,255,0.3)'
          : '0 4px 12px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.15)',
        backdropFilter:'blur(30px) saturate(200%)',
        WebkitBackdropFilter:'blur(30px) saturate(200%)',
        transition:'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        color,
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
           style={{ filter: synced ? 'drop-shadow(0 0 6px rgba(0,242,255,0.8))' : 'none' }}>
        {synced ? (
          <>
            <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/>
            <path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/>
          </>
        ) : (
          <>
            <path d="M9.5 14.5 14.5 9.5"/>
            <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/>
            <path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/>
            <line x1="3" y1="3" x2="21" y2="21" opacity="0.5"/>
          </>
        )}
      </svg>
    </button>
  )
}

export default function App() {
  // ── Left column state (Profile A) ──
  const [values, setValues]     = useState(INIT)
  const [result, setResult]     = useState(null)
  const [calculating, setCalc]  = useState(false)
  const timerL = useRef(null)

  // ── Right column state (Profile B) ──
  const [valuesR, setValuesR]     = useState(INIT)
  const [resultR, setResultR]     = useState(null)
  const [calculatingR, setCalcR]  = useState(false)
  const timerR = useRef(null)

  // Sync link: when true, any change in A auto-mirrors into B.
  // Editing B breaks the link.
  const [isSynced, setIsSynced] = useState(false)

  const [bright, setBright] = useState(false)

  const g  = getGlassVars(bright ? 100 : 0)
  const g0 = React.useMemo(() => getGlassVars(0), [])

  const handleChange  = (f, v) => {
    setValues(p => {
      const next = { ...p, [f]: v }
      if (isSynced) setValuesR(next)
      return next
    })
  }
  const handleChangeR = (f, v) => {
    if (isSynced) setIsSynced(false)
    setValuesR(p => ({ ...p, [f]: v }))
  }
  const toggleSync = () => {
    setIsSynced(s => {
      const next = !s
      if (next) setValuesR(values)   // snap B to A on re-link
      return next
    })
  }

  // useEffect checks cache before any new calculation (per spec)
  const runAudit = (inputs, setRes, setCalcFn, timerRef) => {
    const key    = buildCacheKey(inputs)
    const cached = readCache(key)
    if (cached !== null) {
      // Cache hit — instant result, no delay
      setRes({ ...cached, cacheHit: true })
      setCalcFn(false)
      return
    }
    // Cache miss — show calculating state, then compute
    setCalcFn(true)
    setRes(null)
    timerRef.current = setTimeout(() => {
      const out = calculateAudit(inputs)
      setRes(out)
      setCalcFn(false)
    }, 1800)
  }

  const handlePredict  = () => { if (!calculating)  runAudit(values,  setResult,  setCalc,  timerL) }
  const handlePredictR = () => { if (!calculatingR) runAudit(valuesR, setResultR, setCalcR, timerR) }

  useEffect(() => () => { clearTimeout(timerL.current); clearTimeout(timerR.current) }, [])

  return (
    <>
      <BackgroundOrbs orbMult={g.orbMult} />

      <div style={{ position:'relative', zIndex:10, minHeight:'100vh', padding:'40px 24px', maxWidth:1180, margin:'0 auto' }}>

        {/* ── Header ── */}
        <header style={{ textAlign:'center', marginBottom:48 }}>
          <h1 style={{
            fontFamily:"'Outfit',sans-serif",
            fontSize:'clamp(36px,5.5vw,68px)',
            fontWeight:900,
            lineHeight:1.05,
            letterSpacing:'-2px',
            marginBottom:20,
            background:'linear-gradient(135deg,#ffffff 10%,rgba(255,255,255,0.75) 45%,#00f2ff 80%,#a855f7 100%)',
            WebkitBackgroundClip:'text',
            WebkitTextFillColor:'transparent',
            backgroundClip:'text',
          }}>
            Cultural Visibility<br/>Auditor
          </h1>
          <div style={{
            width:56, height:2, borderRadius:99, margin:'0 auto 16px',
            background:'linear-gradient(90deg,transparent,#00f2ff,transparent)',
            boxShadow:'0 0 14px rgba(0,242,255,0.5)',
          }}/>
          <p style={{ fontSize:14, lineHeight:'1.8', color:g.labelColor, maxWidth:480, margin:'0 auto', letterSpacing:'0.3px' }}>
            Powered by a 180-video audit. Enter your channel profile to detect demographic penalties,
            visibility gaps, and substitution advantages — backed by real research baselines.
          </p>
        </header>

        {/* ── Binary strip ── */}
        <div className="binary-strip" style={{ marginBottom:32 }} aria-hidden="true">{BINARY}</div>

        {/* ── Header row with chain link button between the two column titles ── */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'1fr auto 1fr',
          alignItems:'center', gap:16, marginBottom:12,
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ flex:1, height:1, background:'linear-gradient(90deg,rgba(0,242,255,0.4),transparent)' }}/>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, letterSpacing:'0.2em', color:'rgba(0,242,255,0.65)', textTransform:'uppercase', whiteSpace:'nowrap' }}>
              {bright ? 'Bright Glass' : 'Dark Glass'} — Profile A
            </span>
            <div style={{ flex:1, height:1, background:'linear-gradient(90deg,transparent,rgba(0,242,255,0.4))' }}/>
          </div>

          <ChainLinkButton synced={isSynced} onClick={toggleSync} />

          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ flex:1, height:1, background:'linear-gradient(90deg,rgba(168,85,247,0.4),transparent)' }}/>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, letterSpacing:'0.2em', color:'rgba(168,85,247,0.65)', textTransform:'uppercase', whiteSpace:'nowrap' }}>
              Profile B {isSynced ? '(Synced)' : '(Independent)'}
            </span>
            <div style={{ flex:1, height:1, background:'linear-gradient(90deg,transparent,rgba(168,85,247,0.4))' }}/>
          </div>
        </div>

        {/* ── Comparison layout: 2 columns, each with input + rank stacked ── */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24 }}>

          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <GlassCard g={g}>
              <InputForm values={values} onChange={handleChange} onPredict={handlePredict} loading={calculating} g={g} />
            </GlassCard>
            <GlassCard glow g={g} style={{ minHeight: 320 }}>
              <AuditDisplay result={result} calculating={calculating} />
            </GlassCard>
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <GlassCard g={g0}>
              <InputForm values={valuesR} onChange={handleChangeR} onPredict={handlePredictR} loading={calculatingR} g={g0} />
            </GlassCard>
            <GlassCard glow g={g0} style={{ minHeight: 320 }}>
              <AuditDisplay result={resultR} calculating={calculatingR} />
            </GlassCard>
          </div>

        </div>
      </div>

      {/* ── Mode Toggle ── */}
      <ModeToggle bright={bright} onToggle={() => setBright(b => !b)} />
    </>
  )
}
