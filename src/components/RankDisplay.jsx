import React from 'react'

function GeoSvg() {
  return (
    <svg
      style={{ position:'absolute', top:0, right:0, width:112, height:112, opacity:0.07, pointerEvents:'none' }}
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

export default function RankDisplay({ rank, cacheHit, calculating }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', position:'relative' }}>
      <GeoSvg/>

      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:16 }}>
        <span className="card-dot"/>
        <span className="field-label">Rank Prediction</span>
      </div>

      {/* Content */}
      <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', position:'relative' }}>

        {calculating ? (
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:20 }}>
            <div style={{ display:'flex', alignItems:'flex-end', gap:6 }}>
              {[1,2,3,4,5].map(i => <div key={i} className="calc-bar"/>)}
            </div>
            <p className="field-label" style={{ color:'#00f2ff', animation:'blink 1.2s ease-in-out infinite' }}>
              Processing Signal...
            </p>
          </div>

        ) : rank !== null ? (
          <>
            <div className="pulse-ring"/>
            <div className="pulse-ring pulse-ring-2"/>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:8, position:'relative', zIndex:1 }}>
              <p style={{
                fontFamily:"'JetBrains Mono',monospace", fontSize:10, letterSpacing:'0.3em',
                textTransform:'uppercase', color:'rgba(255,255,255,0.28)', marginBottom:4,
              }}>
                PREDICTED RANK
              </p>
              <div
                className="rank-number animate"
                key={rank}
                style={{ textShadow:'0 0 60px rgba(0,242,255,0.35)' }}
              >
                #{rank.toLocaleString()}
              </div>
              <span style={{
                display:'inline-flex', alignItems:'center', gap:6,
                padding:'6px 16px', borderRadius:999, fontSize:10,
                fontFamily:"'JetBrains Mono',monospace", letterSpacing:'0.1em', marginTop:8,
                background: cacheHit ? 'rgba(0,242,255,0.08)' : 'rgba(168,85,247,0.08)',
                border: `1px solid ${cacheHit ? 'rgba(0,242,255,0.28)' : 'rgba(168,85,247,0.28)'}`,
                color: cacheHit ? '#00f2ff' : '#a855f7',
              }}>
                {cacheHit ? '⚡ Cache Hit' : '✦ Freshly Generated'}
              </span>
            </div>
          </>

        ) : (
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:12, textAlign:'center' }}>
            <div style={{
              width:64, height:64, borderRadius:'50%',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:24,
              background:'rgba(0,242,255,0.05)',
              border:'1px solid rgba(0,242,255,0.1)',
              boxShadow:'inset 0 2px 6px rgba(0,0,0,0.4)',
            }}>◎</div>
            <p style={{
              fontFamily:"'JetBrains Mono',monospace", fontSize:10, letterSpacing:'0.18em',
              textTransform:'uppercase', color:'rgba(255,255,255,0.2)', lineHeight:1.8,
            }}>
              Fill in your channel<br/>profile and hit Reveal
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
