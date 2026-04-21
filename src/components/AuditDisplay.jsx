import React, { useEffect, useState } from 'react'

const LOADING_STAGES = [
  'Analyzing Regional Saturation...',
  'Checking Metadata Consistency...',
  'Calculating Algorithmic Lift...',
]

function useCyclingStage(active, intervalMs = 600) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!active) { setI(0); return }
    const id = setInterval(() => setI(n => (n + 1) % LOADING_STAGES.length), intervalMs)
    return () => clearInterval(id)
  }, [active, intervalMs])
  return LOADING_STAGES[i]
}

/* ── Geo decoration ── */
function GeoSvg() {
  return (
    <svg
      style={{ position:'absolute', top:0, right:0, width:100, height:100, opacity:0.06, pointerEvents:'none' }}
      viewBox="0 0 120 120" fill="none" aria-hidden="true"
    >
      <rect x="8"  y="8"  width="104" height="104" stroke="#00f2ff" strokeWidth="0.8" rx="4"/>
      <rect x="22" y="22" width="76"  height="76"  stroke="#00f2ff" strokeWidth="0.5" rx="2"/>
      <line x1="8"  y1="60" x2="112" y2="60"  stroke="#00f2ff" strokeWidth="0.5"/>
      <line x1="60" y1="8"  x2="60"  y2="112" stroke="#00f2ff" strokeWidth="0.5"/>
      <circle cx="60"  cy="60"  r="18"  stroke="#00f2ff" strokeWidth="0.6"/>
      <circle cx="8"   cy="8"   r="2.5" fill="#00f2ff"/>
      <circle cx="112" cy="8"   r="2.5" fill="#00f2ff"/>
      <circle cx="8"   cy="112" r="2.5" fill="#00f2ff"/>
      <circle cx="112" cy="112" r="2.5" fill="#00f2ff"/>
    </svg>
  )
}

/* ── Visibility Tax meter ── */
function VisibilityTaxMeter({ gap, label }) {
  const pct   = Math.min(100, Math.max(0, gap))
  const color = pct > 50 ? '#f87171' : pct > 25 ? '#fb923c' : '#34d399'

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
      {/* Label row */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline' }}>
        <span style={{
          fontFamily:"'JetBrains Mono',monospace",
          fontSize:9, letterSpacing:'0.2em', textTransform:'uppercase',
          color:'rgba(255,255,255,0.4)',
        }}>
          Visibility Tax
        </span>
        <span style={{
          fontFamily:"'Outfit',sans-serif",
          fontSize:18, fontWeight:900, lineHeight:1,
          color, filter:`drop-shadow(0 0 8px ${color}99)`,
        }}>
          {label}
        </span>
      </div>

      {/* Track */}
      <div style={{
        height:8, borderRadius:99,
        background:'rgba(255,255,255,0.07)',
        overflow:'hidden',
        boxShadow:'inset 0 1px 4px rgba(0,0,0,0.5)',
        position:'relative',
      }}>
        {/* Filled portion */}
        <div style={{
          position:'absolute', top:0, left:0, bottom:0,
          width:`${pct}%`,
          borderRadius:99,
          background:`linear-gradient(90deg, ${color}55 0%, ${color} 100%)`,
          boxShadow:`0 0 10px ${color}88`,
          transition:'width 0.9s cubic-bezier(0.4,0,0.2,1)',
        }}/>
        {/* Baseline marker at 0% (Male-Metro) */}
        <div style={{
          position:'absolute', top:0, bottom:0, left:0,
          width:2, background:'rgba(255,255,255,0.3)',
          borderRadius:1,
        }}/>
      </div>

      {/* Sub-label */}
      <p style={{
        fontFamily:"'JetBrains Mono',monospace",
        fontSize:9, letterSpacing:'0.1em',
        color:'rgba(255,255,255,0.22)',
      }}>
        Gap vs Male-Metro baseline (Vs 3.88)
      </p>
    </div>
  )
}

/* ── BTP Research Insight card ── */
function BTPInsightCard({ insight }) {
  if (!insight) return null
  const { color, icon, headline, message } = insight

  return (
    <div style={{
      borderRadius:16,
      background:`${color}0d`,
      border:`1px solid ${color}28`,
      boxShadow:`0 0 20px ${color}0f, inset 0 1px 0 ${color}18`,
      overflow:'hidden',
      position:'relative',
    }}>
      {/* Top accent line */}
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:2,
        background:`linear-gradient(90deg, transparent, ${color}88, transparent)`,
      }}/>

      <div style={{ padding:'14px 16px', display:'flex', flexDirection:'column', gap:8 }}>
        {/* Header */}
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          {/* BTP badge */}
          <span style={{
            fontFamily:"'JetBrains Mono',monospace",
            fontSize:8, letterSpacing:'0.2em', textTransform:'uppercase',
            padding:'2px 8px', borderRadius:99,
            background:`${color}18`, border:`1px solid ${color}35`,
            color,
          }}>BTP Research</span>

          {/* Icon */}
          <span style={{
            fontSize:14, lineHeight:1, marginLeft:'auto',
            filter:`drop-shadow(0 0 5px ${color})`,
          }}>{icon}</span>
        </div>

        {/* Headline */}
        <p style={{
          fontFamily:"'Outfit',sans-serif",
          fontSize:13, fontWeight:700, lineHeight:1.3,
          color:'rgba(255,255,255,0.9)',
        }}>
          {headline}
        </p>

        {/* Message — exact spec text */}
        <p style={{
          fontFamily:"'Sora',sans-serif",
          fontSize:12, lineHeight:1.7, fontWeight:400,
          color:'rgba(255,255,255,0.6)',
        }}>
          {message}
        </p>
      </div>
    </div>
  )
}

/* ── Debug row (collapsible) ── */
function DebugRow({ debug }) {
  const [open, setOpen] = React.useState(false)
  if (!debug) return null
  return (
    <div style={{ marginTop:4 }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          background:'none', border:'none', cursor:'pointer', padding:0,
          fontFamily:"'JetBrains Mono',monospace", fontSize:9,
          letterSpacing:'0.15em', textTransform:'uppercase',
          color:'rgba(255,255,255,0.2)',
          display:'flex', alignItems:'center', gap:6,
        }}
      >
        <span style={{ fontSize:8 }}>{open ? '▾' : '▸'}</span>
        Calculation Trace
      </button>
      {open && (
        <div style={{
          marginTop:8, padding:'10px 12px', borderRadius:10,
          background:'rgba(0,0,0,0.3)',
          border:'1px solid rgba(255,255,255,0.06)',
          display:'flex', flexDirection:'column', gap:4,
        }}>
          {[
            ['Base rank',        debug.baseRank],
            ['log10(subs)',      debug.subsLog],
            ['Subs lift (−)',    debug.subsLift],
            ['Language Δ',       debug.languageDelta],
            ['Region adj',       debug.regionAdj],
            ['Gender adj',       debug.genderAdj],
            ['Raw rank',         debug.rawRank],
            ['Visibility Index', debug.visibilityIndex],
            ['Baseline VI',      debug.baselineVI],
          ].map(([k, v]) => (
            <div key={k} style={{ display:'flex', justifyContent:'space-between' }}>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:'rgba(255,255,255,0.3)', letterSpacing:'0.1em' }}>{k}</span>
              <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9, color:'rgba(0,242,255,0.7)' }}>{v}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ══════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════ */
export default function AuditDisplay({ result, calculating }) {
  const {
    predictedRank,
    visibilityIndex,
    visibilityGap,
    visibilityTax,
    btpInsight,
    substitutionActive,
    languageMatches,
    cacheHit,
    _debug,
  } = result || {}

  const loadingStage = useCyclingStage(calculating)

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', position:'relative' }}>
      <GeoSvg/>

      {/* ── Card header ── */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span className="card-dot"/>
          <span className="field-label">Audit Results</span>
        </div>
        {cacheHit && (
          <span style={{
            fontFamily:"'JetBrains Mono',monospace", fontSize:9, letterSpacing:'0.15em',
            padding:'3px 10px', borderRadius:99,
            background:'rgba(0,242,255,0.08)', border:'1px solid rgba(0,242,255,0.25)',
            color:'#00f2ff',
          }}>⚡ Cached</span>
        )}
      </div>

      {/* ── Content area ── */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', gap:20, position:'relative' }}>

        {/* CALCULATING */}
        {calculating && (
          <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:20 }}>
            <div style={{ display:'flex', alignItems:'flex-end', gap:6 }}>
              {[1,2,3,4,5].map(i => <div key={i} className="calc-bar"/>)}
            </div>
            <p
              key={loadingStage}
              className="field-label loading-stage"
              style={{ color:'#00f2ff', textAlign:'center', minHeight:14 }}
            >
              {loadingStage}
            </p>
          </div>
        )}

        {/* RESULT */}
        {!calculating && predictedRank != null && (
          <>
            {/* Pulse rings */}
            <div className="pulse-ring"/>
            <div className="pulse-ring pulse-ring-2"/>

            {/* ── PREDICTED RANK ── */}
            <div style={{
              display:'flex', flexDirection:'column', alignItems:'center',
              gap:4, position:'relative', zIndex:1,
            }}>
              {/* Soft label with a gentle pulse — less bright than the rank itself */}
              <p
                className="rank-label-pulse"
                style={{
                  fontFamily:"'JetBrains Mono',monospace",
                  fontSize:10, letterSpacing:'0.28em', textTransform:'uppercase',
                  color:'rgba(255,255,255,0.18)',
                }}
              >
                Predicted Rank
              </p>
              <div
                className="rank-number animate"
                key={predictedRank}
                style={{ textShadow:'0 0 60px rgba(0,242,255,0.4)' }}
              >
                #{predictedRank.toLocaleString()}
              </div>

              {/* Visibility Index badge */}
              {visibilityIndex != null && (
                <span style={{
                  display:'inline-flex', alignItems:'center', gap:6,
                  padding:'4px 12px', borderRadius:999, fontSize:10, marginTop:4,
                  fontFamily:"'JetBrains Mono',monospace", letterSpacing:'0.12em',
                  background:'rgba(0,242,255,0.08)', border:'1px solid rgba(0,242,255,0.25)',
                  color:'#00f2ff',
                }}>Vi {visibilityIndex.toFixed(2)}</span>
              )}

              {/* Language match / mismatch badge */}
              {languageMatches ? (
                <span style={{
                  display:'inline-flex', alignItems:'center', gap:5,
                  padding:'4px 12px', borderRadius:999, fontSize:9, marginTop:2,
                  fontFamily:"'JetBrains Mono',monospace", letterSpacing:'0.12em',
                  background:'rgba(52,211,153,0.1)', border:'1px solid rgba(52,211,153,0.3)',
                  color:'#34d399',
                }}>↑ Metadata Match Bonus</span>
              ) : substitutionActive && (
                <span style={{
                  display:'inline-flex', alignItems:'center', gap:5,
                  padding:'4px 12px', borderRadius:999, fontSize:9, marginTop:2,
                  fontFamily:"'JetBrains Mono',monospace", letterSpacing:'0.12em',
                  background:'rgba(251,191,36,0.1)', border:'1px solid rgba(251,191,36,0.3)',
                  color:'#fbbf24',
                }}>⚠ Metadata Mismatch Penalty</span>
              )}
            </div>

            {/* ── VISIBILITY TAX METER ── */}
            <div style={{ position:'relative', zIndex:1 }}>
              <VisibilityTaxMeter gap={visibilityGap} label={visibilityTax} />
            </div>

            {/* ── BTP RESEARCH INSIGHT ── */}
            <div style={{ position:'relative', zIndex:1 }}>
              <BTPInsightCard insight={btpInsight} />
            </div>

            {/* ── Calculation trace (dev tool) ── */}
            <div style={{ position:'relative', zIndex:1 }}>
              <DebugRow debug={_debug} />
            </div>
          </>
        )}

        {/* EMPTY STATE */}
        {!calculating && predictedRank == null && (
          <div style={{
            flex:1, display:'flex', flexDirection:'column',
            alignItems:'center', justifyContent:'center', gap:14, textAlign:'center',
          }}>
            <div style={{
              width:64, height:64, borderRadius:'50%',
              display:'flex', alignItems:'center', justifyContent:'center', fontSize:22,
              background:'rgba(0,242,255,0.05)',
              border:'1px solid rgba(0,242,255,0.1)',
              boxShadow:'inset 0 2px 6px rgba(0,0,0,0.4)',
            }}>◎</div>
            <div style={{ display:'flex', flexDirection:'column', gap:4 }}>
              <p style={{
                fontFamily:"'Outfit',sans-serif", fontSize:13, fontWeight:600,
                color:'rgba(255,255,255,0.35)',
              }}>No audit run yet</p>
              <p style={{
                fontFamily:"'JetBrains Mono',monospace", fontSize:9,
                letterSpacing:'0.15em', textTransform:'uppercase',
                color:'rgba(255,255,255,0.18)', lineHeight:1.8,
              }}>
                Fill in the profile<br/>and run the audit
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
