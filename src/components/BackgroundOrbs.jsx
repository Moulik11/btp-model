import React from 'react'

export default function BackgroundOrbs({ orbMult = 1 }) {
  const m = parseFloat(orbMult)
  // base opacities × multiplier, clamped to [0, 1]
  const clamp = (v) => Math.min(1, Math.max(0, v))
  const o1 = clamp(0.28 * m)
  const o2 = clamp(0.22 * m)
  const o3 = clamp(0.18 * m)
  const o4 = clamp(0.16 * m)

  return (
    <div style={{ position:'fixed', inset:0, pointerEvents:'none', overflow:'hidden', zIndex:0 }}>
      {/* Base */}
      <div style={{
        position:'absolute', inset:0,
        background:'linear-gradient(135deg,#080d18 0%,#0d1228 50%,#080c16 100%)',
      }}/>

      {/* Purple — top-left */}
      <div style={{
        position:'absolute', width:800, height:800, top:-280, left:-200,
        borderRadius:'50%',
        background:'radial-gradient(circle,#7c3aed 0%,#a855f7 30%,transparent 68%)',
        filter:'blur(80px)', opacity:o1,
        animation:'orbDrift1 22s ease-in-out infinite alternate',
        transition:'opacity 0.4s ease',
      }}/>

      {/* Cyan — bottom-right */}
      <div style={{
        position:'absolute', width:700, height:700, bottom:-200, right:-160,
        borderRadius:'50%',
        background:'radial-gradient(circle,#00f2ff 0%,#0ea5e9 30%,transparent 68%)',
        filter:'blur(90px)', opacity:o2,
        animation:'orbDrift2 18s ease-in-out infinite alternate',
        transition:'opacity 0.4s ease',
      }}/>

      {/* Purple — center */}
      <div style={{
        position:'absolute', width:500, height:500, top:'35%', left:'50%',
        borderRadius:'50%',
        background:'radial-gradient(circle,#a855f7 0%,transparent 70%)',
        filter:'blur(70px)', opacity:o3,
        animation:'orbDrift3 26s ease-in-out infinite alternate',
        transition:'opacity 0.4s ease',
      }}/>

      {/* Cyan — top-right */}
      <div style={{
        position:'absolute', width:400, height:400, top:-80, right:'15%',
        borderRadius:'50%',
        background:'radial-gradient(circle,#00f2ff 0%,transparent 70%)',
        filter:'blur(65px)', opacity:o4,
        animation:'orbDrift2 14s ease-in-out infinite alternate-reverse',
        transition:'opacity 0.4s ease',
      }}/>

      <style>{`
        @keyframes orbDrift1 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(100px,70px) scale(1.15); }
        }
        @keyframes orbDrift2 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(-90px,-60px) scale(1.1); }
        }
        @keyframes orbDrift3 {
          from { transform: translate(0,0); }
          to   { transform: translate(-60px,80px); }
        }
      `}</style>
    </div>
  )
}
