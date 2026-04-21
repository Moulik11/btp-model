import React from 'react'

const REGIONS        = ['Metro', 'Regional Hub', 'Institutional']
const GENDERS        = ['All', 'Male', 'Female', 'Non-Binary']
const LANGUAGES      = ['Hindi', 'Bhojpuri', 'Marathi', 'Punjabi', 'English']
const META_LANGUAGES = ['Hindi', 'Bhojpuri', 'Marathi', 'Punjabi', 'English', 'Auto-Detect']

function Chevron() {
  return (
    <svg width="11" height="7" viewBox="0 0 11 7" fill="none" aria-hidden="true" style={{ flexShrink:0 }}>
      <path d="M1 1l4.5 4.5L10 1" stroke="rgba(0,242,255,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

/* ── Mini glass dropdown box ── */
function MiniGlass({ children, g }) {
  const [focused, setFocused] = React.useState(false)
  const sheenTop = g?.sheenTop || '0.12'
  const sheenMid = g?.sheenMid || '0.03'
  const bg       = focused
    ? `rgba(255,255,255,${parseFloat(g?.cardBg?.match(/[\d.]+(?=\))/)?.[0] || 0.07) + 0.05})`
    : (g?.cardBg || 'rgba(255,255,255,0.07)')
  const blur     = g?.blur || 'blur(40px) saturate(200%)'
  const bTop     = focused ? 'rgba(0,242,255,0.65)' : (g?.borderTop || 'rgba(255,255,255,0.5)')
  const bLeft    = focused ? 'rgba(0,242,255,0.3)'  : (g?.borderLeft || 'rgba(255,255,255,0.18)')
  const shadow   = focused
    ? `0 0 0 1.5px rgba(0,242,255,0.28), 0 0 22px rgba(0,242,255,0.14), 0 8px 24px rgba(0,0,0,0.35), inset 0 1px 0 ${g?.insetHighlight || 'rgba(255,255,255,0.5)'}`
    : `0 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 ${g?.insetHighlight || 'rgba(255,255,255,0.45)'}`

  return (
    <div
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        position:'relative', borderRadius:16, overflow:'hidden',
        background: bg,
        backdropFilter: blur,
        WebkitBackdropFilter: blur,
        borderTop:    `1px solid ${bTop}`,
        borderLeft:   `1px solid ${bLeft}`,
        borderRight:  `1px solid ${g?.borderRight || 'rgba(255,255,255,0.08)'}`,
        borderBottom: `1px solid ${g?.borderBottom || 'rgba(255,255,255,0.06)'}`,
        boxShadow: shadow,
        padding:'12px 14px',
        transition:'all 0.2s ease',
      }}
    >
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:'50%',
        borderRadius:'16px 16px 50% 50% / 16px 16px 20px 20px',
        pointerEvents:'none', zIndex:0,
        background:`linear-gradient(180deg, rgba(255,255,255,${sheenTop}) 0%, rgba(255,255,255,${sheenMid}) 65%, transparent 100%)`,
      }}/>
      <div style={{ position:'relative', zIndex:1 }}>{children}</div>
    </div>
  )
}

/* ── Pill text / number input ── */
function PillInput({ id, type='text', value, onChange, placeholder, label, glyph, g }) {
  const [focused, setFocused] = React.useState(false)
  const sheenTop = g?.sheenTop || '0.16'
  const sheenMid = g?.sheenMid || '0.04'
  const bg       = focused
    ? `rgba(255,255,255,${parseFloat(g?.cardBg?.match(/[\d.]+(?=\))/)?.[0] || 0.07) + 0.05})`
    : (g?.cardBg || 'rgba(255,255,255,0.07)')
  const blur     = g?.blur || 'blur(40px) saturate(200%)'
  const bTop     = focused ? 'rgba(0,242,255,0.7)'  : (g?.borderTop  || 'rgba(255,255,255,0.55)')
  const bLeft    = focused ? 'rgba(0,242,255,0.35)' : (g?.borderLeft || 'rgba(255,255,255,0.2)')
  const shadow   = focused
    ? `0 0 0 2px rgba(0,242,255,0.3), 0 0 28px rgba(0,242,255,0.16), 0 8px 24px rgba(0,0,0,0.35), inset 0 1px 0 ${g?.insetHighlight || 'rgba(255,255,255,0.55)'}`
    : `0 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 ${g?.insetHighlight || 'rgba(255,255,255,0.45)'}`
  const labelColor = g?.labelColor || 'rgba(255,255,255,0.38)'

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
      {label && (
        <label htmlFor={id} style={{
          fontFamily:"'JetBrains Mono',monospace", fontSize:10, letterSpacing:'0.18em',
          textTransform:'uppercase', color:labelColor,
          display:'flex', alignItems:'center', gap:6,
        }}>
          <span style={{ color:'rgba(0,242,255,0.5)' }}>{glyph}</span>
          {label}
        </label>
      )}
      <div style={{ position:'relative', display:'flex', alignItems:'center' }}>
        {/* Top sheen overlay */}
        <div style={{
          position:'absolute', top:0, left:0, right:0, height:'50%',
          borderRadius:'999px 999px 60% 60% / 999px 999px 20px 20px',
          pointerEvents:'none', zIndex:1,
          background:`linear-gradient(180deg, rgba(255,255,255,${sheenTop}) 0%, rgba(255,255,255,${sheenMid}) 65%, transparent 100%)`,
        }}/>
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete="off"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width:'100%',
            borderRadius:999,
            padding:'13px 20px',
            background: bg,
            backdropFilter: blur,
            WebkitBackdropFilter: blur,
            borderTop:    `1px solid ${bTop}`,
            borderLeft:   `1px solid ${bLeft}`,
            borderRight:  `1px solid ${g?.borderRight  || 'rgba(255,255,255,0.08)'}`,
            borderBottom: `1px solid ${g?.borderBottom || 'rgba(255,255,255,0.06)'}`,
            boxShadow: shadow,
            color:'#ffffff',
            fontSize:14,
            fontFamily:"'Sora',sans-serif",
            fontWeight:500,
            outline:'none',
            transition:'all 0.2s ease',
            position:'relative',
            zIndex:0,
          }}
        />
      </div>
    </div>
  )
}

/* ── Glass select ── */
function GlassSelect({ id, value, onChange, options, label, glyph, g }) {
  return (
    <MiniGlass g={g}>
      <label htmlFor={id} style={{
        fontFamily:"'JetBrains Mono',monospace", fontSize:10, letterSpacing:'0.18em',
        textTransform:'uppercase', color: g?.labelColor || 'rgba(255,255,255,0.38)',
        display:'flex', alignItems:'center', gap:6, marginBottom:8,
      }}>
        <span style={{ color:'rgba(0,242,255,0.5)' }}>{glyph}</span>
        {label}
      </label>
      <div style={{ position:'relative', display:'flex', alignItems:'center' }}>
        <select
          id={id}
          value={value}
          onChange={onChange}
          style={{
            width:'100%',
            background:'transparent',
            border:'none',
            outline:'none',
            color:'#ffffff',
            fontSize:14,
            fontWeight:500,
            appearance:'none',
            WebkitAppearance:'none',
            cursor:'pointer',
            paddingRight:20,
            fontFamily:"'Sora',sans-serif",
          }}
        >
          {options.map(o => (
            <option key={o} style={{ background:'#0d1422', color:'#f0f0f0' }}>{o}</option>
          ))}
        </select>
        <div style={{ position:'absolute', right:0, pointerEvents:'none' }}><Chevron/></div>
      </div>
    </MiniGlass>
  )
}

export default function InputForm({ values, onChange, onPredict, loading, g }) {
  const hc = (field) => (e) => onChange(field, e.target.value)
  const labelColor = g?.labelColor || 'rgba(255,255,255,0.38)'

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:18, height:'100%' }}>

      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        <span className="card-dot"/>
        <span className="field-label" style={{ color:labelColor }}>Channel DNA</span>
      </div>

      <PillInput
        id="search-title"
        value={values.title}
        onChange={hc('title')}
        placeholder="Topic you want to search..."
        label="Search Topic"
        glyph="✦"
        g={g}
      />

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
        <GlassSelect id="region"        value={values.region}       onChange={hc('region')}       options={REGIONS}        label="Region"        glyph="◎" g={g}/>
        <GlassSelect id="gender"        value={values.gender}       onChange={hc('gender')}       options={GENDERS}        label="Gender"        glyph="◈" g={g}/>
        <GlassSelect id="language"      value={values.language}     onChange={hc('language')}     options={LANGUAGES}      label="Language"      glyph="◐" g={g}/>
        <GlassSelect id="meta-language" value={values.metaLanguage} onChange={hc('metaLanguage')} options={META_LANGUAGES} label="Meta-Language" glyph="⟡" g={g}/>
      </div>

      <PillInput
        id="subscriber-count"
        type="number"
        value={values.subscriberCount}
        onChange={hc('subscriberCount')}
        placeholder="Enter subscriber count..."
        label="Subscriber Count"
        glyph="⬡"
        g={g}
      />

      <button
        onClick={onPredict}
        disabled={loading}
        className="predict-btn"
        style={{ width:'100%', borderRadius:999, padding:'14px 24px', fontSize:13, marginTop:'auto' }}
      >
        <span style={{ display:'inline-block', marginRight:8 }} className={loading ? 'animate-spin' : ''}>
          {loading ? '⚙' : '◈'}
        </span>
        {loading ? 'Running Audit...' : 'Run Visibility Audit'}
      </button>
    </div>
  )
}
