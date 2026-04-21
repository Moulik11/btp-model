import React from 'react'

const TIPS = [
  { icon: '⚡', text: 'Use <strong>specific keywords</strong> in your title for higher rank accuracy. Avoid generic words like "video" or "channel".' },
  { icon: '🌍', text: 'Selecting the <strong>correct Region</strong> dramatically affects rank precision — match it to your primary audience.' },
  { icon: '📊', text: 'Channels with <strong>1M+ subscribers</strong> rank within the top 50. Be realistic with subscriber count inputs.' },
  { icon: '🔄', text: 'Results are <strong>cached instantly</strong> — re-running the exact same inputs returns your rank in milliseconds.' },
  { icon: '🏷️', text: 'Match your <strong>Meta Data Language</strong> to your content language for the most accurate regional rank.' },
]

export default function ProTipCard() {
  const [tipIndex, setTipIndex] = React.useState(0)

  React.useEffect(() => {
    const id = setInterval(() => {
      setTipIndex(i => (i + 1) % TIPS.length)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  const tip = TIPS[tipIndex]

  return (
    <div className="card-content">
      <div className="tip-header">
        <span className="tip-icon">{tip.icon}</span>
        <span className="tip-title">Pro Tip</span>
        <span style={{ marginLeft: 'auto', display: 'flex', gap: 5 }}>
          {TIPS.map((_, i) => (
            <span
              key={i}
              onClick={() => setTipIndex(i)}
              style={{
                width: 5, height: 5,
                borderRadius: '50%',
                background: i === tipIndex ? '#00f5ff' : 'rgba(255,255,255,0.15)',
                cursor: 'pointer',
                transition: 'background 0.3s',
                display: 'inline-block',
              }}
            />
          ))}
        </span>
      </div>
      <p
        className="tip-text"
        dangerouslySetInnerHTML={{ __html: tip.text }}
        key={tipIndex}
        style={{ animation: 'fadeSlideIn 0.4s ease both' }}
      />
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
