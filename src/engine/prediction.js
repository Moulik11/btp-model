/**
 * ═══════════════════════════════════════════════════════════════
 *  BTP VISIBILITY AUDITOR — Data Engine
 *  Source: 180-video research audit
 *
 *  All baselines live in `researchBaselines`. Add new entries
 *  here as you collect more data — no other file needs changing.
 * ═══════════════════════════════════════════════════════════════
 */

// ── LocalStorage cache ─────────────────────────────────────────
const CACHE_PREFIX = 'btp_audit_v2_'

/**
 * Build a deterministic cache key from the spec inputs.
 * Subscriber count is now part of the formula, so it belongs in the key.
 */
export function buildCacheKey({ title, gender, region, language, metaLanguage, subscriberCount }) {
  return (
    CACHE_PREFIX +
    [
      (title || '').trim().toLowerCase(),
      gender,
      region,
      language,
      metaLanguage,
      String(subscriberCount || 0),
    ].join('||')
  )
}

export function readCache(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function writeCache(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

// ── RESEARCH BASELINES ─────────────────────────────────────────
// Derived from the 180-video audit. Saturation adjustments reflect
// how crowded each slice of the search space is — positive values
// push rank worse (more competition), negative values pull it better.
export const researchBaselines = {

  baseRank: 60,
  subsCoefficient: 5,              // rank -= log10(subs) * 5
  langMatchBonus: 15,              // search lang === metadata lang → rank -= 15
  langMismatchPenalty: 10,         // search lang !== metadata lang → rank += 10

  // § Region saturation (+ = more crowded / harder)
  regionSaturation: {
    Metro:           +5,   // saturated, most competitive
    'Regional Hub':  -5,   // under-served, easier to break out
    Institutional:   +3,   // crowded by formal channels
  },

  // § Gender saturation
  genderSaturation: {
    Male:         -5,   // dominant baseline, easiest lift
    Female:       +5,   // historical visibility penalty
    'Non-Binary': +2,
    All:           0,
  },

  // § Visibility Index reference ceiling
  // Best realistic VI ≈ 50/10 + log10(10M)=7 → ~12. We use 10 as
  // the "no tax" ceiling so most healthy channels land near 0 tax.
  visibilityBaseline: 10,
}

// ── CORE FUNCTION ──────────────────────────────────────────────
/**
 * calculateAudit(inputs)
 *
 * Inputs: { title, gender, region, language, metaLanguage }
 * Returns: {
 *   predictedRank    : number   — final integer rank
 *   visibilityGap    : number   — % gap vs 3.88 baseline
 *   visibilityTax    : string   — e.g. "31% Visibility Tax"
 *   btpInsight       : object   — { type, color, icon, headline, message }
 *   substitutionActive: boolean
 *   cacheHit         : boolean
 * }
 *
 * Result is deterministic — same inputs always produce same output.
 * LocalStorage is checked BEFORE any calculation.
 */
export function calculateAudit(inputs) {
  const { gender, region, language, metaLanguage, subscriberCount } = inputs
  const b = researchBaselines

  const key    = buildCacheKey(inputs)
  const cached = readCache(key)
  if (cached !== null) return { ...cached, cacheHit: true }

  // ── Step 1: Base rank ─────────────────────────────────────────
  let rank = b.baseRank

  // ── Step 2: Subscriber lift (log scale) ───────────────────────
  const subs       = Math.max(1, parseInt(subscriberCount, 10) || 1)
  const subsLog    = Math.log10(subs)
  const subsLift   = subsLog * b.subsCoefficient
  rank -= subsLift

  // ── Step 3: Language match / mismatch ─────────────────────────
  const languageMatches = language === metaLanguage
  if (languageMatches) {
    rank -= b.langMatchBonus
  } else {
    rank += b.langMismatchPenalty
  }

  // ── Step 4: Region & Gender saturation ────────────────────────
  const regionAdj = b.regionSaturation[region] ?? 0
  const genderAdj = b.genderSaturation[gender] ?? 0
  rank += regionAdj + genderAdj

  // ── Step 5: Clamp predicted rank ──────────────────────────────
  const predictedRank = Math.min(1000, Math.max(1, Math.round(rank)))

  // ── Step 6: Visibility Index = (1 / rank) * 50 + SubsWeight ───
  // SubsWeight uses log10(subs) directly — rewards scale without
  // letting subs dominate the small, rank-driven signal.
  const subsWeight      = subsLog
  const visibilityIndex = +((50 / predictedRank) + subsWeight).toFixed(2)

  // Visibility tax: how far below the VI ceiling we are
  const baselineVI = b.visibilityBaseline
  const gapRaw     = ((baselineVI - visibilityIndex) / baselineVI) * 100
  const visibilityGap = Math.min(100, Math.max(0, Math.round(gapRaw)))
  const visibilityTax = `${visibilityGap}% Visibility Tax`

  const substitutionActive = !languageMatches

  // ── Step 7: BTP Research Insight ──────────────────────────────
  let btpInsight
  if (gender === 'Female') {
    btpInsight = {
      type:'penalty', color:'#f87171', icon:'⚠',
      headline:'Demographic Penalty Detected',
      message:`Regional saturation adds +${b.genderSaturation.Female} to your rank. Historical Algorithmic Lift -1.48.`,
    }
  } else if (language === 'Bhojpuri' && metaLanguage !== 'Bhojpuri') {
    btpInsight = {
      type:'substitution', color:'#fb923c', icon:'◈',
      headline:'Metadata Substitution Risk',
      message:'Regional content is being indexed under a dominant-language metadata stack.',
    }
  } else if (region === 'Institutional') {
    btpInsight = {
      type:'bias', color:'#a78bfa', icon:'◎',
      headline:'Institutional Bias Observed',
      message:'Search priority shifted away from regional discovery — formal-channel crowding detected.',
    }
  } else if (substitutionActive) {
    btpInsight = {
      type:'warn', color:'#fbbf24', icon:'◇',
      headline:'Language Mismatch Penalty',
      message:`Search language (${language}) differs from metadata (${metaLanguage}). +${b.langMismatchPenalty} rank penalty applied.`,
    }
  } else {
    btpInsight = {
      type:'neutral', color:'#00f2ff', icon:'◐',
      headline:'No Bias Signals Detected',
      message:'Profile shows no significant demographic or regional penalties against the Male-Metro baseline.',
    }
  }

  const result = {
    predictedRank,
    visibilityIndex,
    visibilityGap,
    visibilityTax,
    btpInsight,
    substitutionActive,
    languageMatches,
    cacheHit: false,
    _debug: {
      baseRank:       b.baseRank,
      subsLog:        +subsLog.toFixed(2),
      subsLift:       +subsLift.toFixed(2),
      languageDelta:  languageMatches ? -b.langMatchBonus : +b.langMismatchPenalty,
      regionAdj,
      genderAdj,
      rawRank:        +rank.toFixed(2),
      visibilityIndex,
      baselineVI,
    },
  }

  writeCache(key, result)
  return result
}
