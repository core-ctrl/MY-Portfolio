// ── Professional Inquiry Moderation Filter ────────────────────────────────
// Blocks profanity, swear words, and romantic/flirtatious terms (including
// common obfuscations like leetspeak, repeated letters, and punctuation splits).
// Used both client-side (instant UX) and server-side (cannot be bypassed).

export type ModerationResult = {
  allowed: boolean
  category?: 'profanity' | 'romantic' | 'spam'
  reason?: string
}

const PROFANITY_TERMS = [
  'fuck', 'fucker', 'fucking', 'fck', 'fuk', 'fuq', 'stfu', 'wtf', 'lmfao',
  'motherfucker', 'mf', 'mfer',
  'shit', 'bullshit', 'shitty',
  'bitch', 'biatch',
  'asshole', 'arsehole', 'dumbass', 'jackass', 'bastard',
  'dick', 'dickhead', 'cock', 'pussy', 'cunt', 'whore', 'slut', 'hoe',
  'nigger', 'nigga', 'faggot', 'retard', 'retarded',
  'damn', 'piss', 'crap', 'prick', 'douche', 'douchebag', 'wanker', 'bollocks',
  // Common regional transliterated swear words
  'chutiya', 'madarchod', 'bhenchod', 'behenchod', 'bc', 'mc', 'gaand', 'gandu',
  'harami', 'kamina', 'kutta', 'kutte', 'sala', 'saala', 'randi', 'lund',
  'lanja', 'pooka', 'puku', 'modda', 'erripuka', 'dengey', 'dengu', 'kodaka',
]

const ROMANTIC_TERMS = [
  'baby', 'babe', 'bby', 'bae', 'bbg',
  'darling', 'sweetheart', 'sweety', 'sweetie', 'honey', 'hun', 'hon',
  'cutie', 'cutiepie', 'qt', 'hottie', 'sexy', 'sexi', 'gorgeous', 'stunning',
  'handsome', 'pretty', 'beautiful', 'angel', 'princess', 'queen', 'goddess',
  'crush', 'love', 'loveyou', 'iloveyou', 'ily', 'ilysm', 'luv', 'adore',
  'kiss', 'kisses', 'xoxo', 'hug', 'hugs', 'cuddle', 'cuddles',
  'marry', 'marriage', 'wife', 'wifey', 'husband', 'hubby', 'soulmate',
  'girlfriend', 'boyfriend', 'gf', 'bf', 'valentine', 'romance', 'romantic',
  'flirt', 'flirting', 'date', 'dating', 'hookup', 'nude', 'nudes', 'dmme',
  'single', 'taken', 'missyou', 'missu', 'misu', 'janu', 'jaan', 'jaanu',
  'shona', 'sona', 'babu', 'bujji', 'bangaram', 'chinna', 'kanna', 'chella',
  'thangam', 'pyaar', 'pyar', 'ishq', 'mohabbat', 'dil',
]

const MULTI_WORD_ROMANTIC_PATTERNS = [
  /\bi\s*l+o+v+e+\s*y+o+u+\b/i,
  /\bl+u+v+\s*u+\b/i,
  /\bm+i+s+s+\s*y+o+u+\b/i,
  /\bgo\s*out\s*with\s*me\b/i,
  /\bbe\s*my\s*(gf|girlfriend|bf|boyfriend|valentine|date|wife|partner)\b/i,
  /\bwill\s*you\s*marry\s*me\b/i,
  /\bare\s*you\s*single\b/i,
  /\bsend\s*(me\s*)?(pics?|photos?|selfies?|nudes?|number|whatsapp)\b/i,
  /\bmarry\s*me\b/i,
  /\bmy\s*(love|baby|babe|jaan|jaanu|sweetheart|darling|cutie)\b/i,
  /\bhey\s*(baby|babe|cutie|sexy|beautiful|gorgeous|handsome|hot)\b/i,
  /\bhi\s*(baby|babe|cutie|sexy|beautiful|gorgeous|handsome|hot)\b/i,
  /\bsuck\s*(my|a)\b/i,
  /\bgo\s*to\s*hell\b/i,
  /\bpiece\s*of\s*shit\b/i,
  /\bson\s*of\s*a\s*bitch\b/i,
  /\bshut\s*the\s*fuck\s*up\b/i,
  /\bwhats\s*your\s*number\b/i,
  /\bwhat'?s\s*your\s*(whatsapp|snap|insta|number)\b/i,
]

function normalizeLeet(input: string): string {
  return input
    .toLowerCase()
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/!/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/@/g, 'a')
    .replace(/5/g, 's')
    .replace(/\$/g, 's')
    .replace(/7/g, 't')
    .replace(/\+/g, 't')
    .replace(/8/g, 'b')
    .replace(/9/g, 'g')
    .replace(/\*/g, '')
    .replace(/_/g, ' ')
}

function collapseRepeats(input: string): string {
  // e.g. "baaaabyyy" -> "baby", "fuuuuck" -> "fuck"
  return input.replace(/([a-z])\1{2,}/g, '$1$1').replace(/([a-z])\1+/g, (m, ch) => {
    // Keep double letters for words like "miss", "kiss", "ass", "pass"
    return m.length >= 2 ? ch + ch : ch
  })
}

function squeezeLetters(input: string): string {
  // e.g. "b.a.b.y" or "f u c k" -> "baby" / "fuck"
  return input.replace(/[^a-z]/g, '')
}

function tokenizeWords(input: string): string[] {
  const cleaned = normalizeLeet(input).replace(/[^a-z\s]/g, ' ')
  const rawTokens = cleaned.split(/\s+/).filter(Boolean)
  const expanded = new Set<string>()

  for (const tok of rawTokens) {
    expanded.add(tok)
    expanded.add(collapseRepeats(tok))
    expanded.add(tok.replace(/([a-z])\1+/g, '$1'))
  }

  return Array.from(expanded)
}

export function moderateProfessionalMessage(text: string): ModerationResult {
  if (!text || !text.trim()) {
    return { allowed: true }
  }

  const normalized = normalizeLeet(text)

  // 1. Check multi-word phrases first (before stripping punctuation)
  for (const pattern of MULTI_WORD_ROMANTIC_PATTERNS) {
    if (pattern.test(normalized) || pattern.test(text)) {
      const isProfane = /fuck|shit|bitch|hell|suck/i.test(pattern.source)
      return {
        allowed: false,
        category: isProfane ? 'profanity' : 'romantic',
        reason: isProfane
          ? 'Profane or abusive language is not permitted. This inbox is strictly for professional inquiries.'
          : 'Personal, romantic, or flirtatious messages are not permitted. Please keep this inbox strictly for professional inquiries.',
      }
    }
  }

  // 2. Check tokenized words (catches leetspeak & elongated letters)
  const tokens = tokenizeWords(text)
  const profanitySet = new Set(PROFANITY_TERMS)
  const romanticSet = new Set(ROMANTIC_TERMS)

  for (const tok of tokens) {
    if (profanitySet.has(tok)) {
      return {
        allowed: false,
        category: 'profanity',
        reason: 'Profane or abusive language is not permitted. This inbox is strictly for professional inquiries.',
      }
    }
    if (romanticSet.has(tok)) {
      return {
        allowed: false,
        category: 'romantic',
        reason: 'Personal, romantic, or flirtatious messages (e.g. pet names or dating remarks) are not permitted. Please use this form strictly for professional inquiries.',
      }
    }
  }

  // 3. Catch obfuscated single-word splits like "b.a.b.y" or "f-u-c-k"
  const splitWordMatches = normalized.match(/\b(?:[a-z][\s.\-*_]+){2,}[a-z]\b/g) || []
  for (const match of splitWordMatches) {
    const squeezed = squeezeLetters(match)
    if (profanitySet.has(squeezed)) {
      return {
        allowed: false,
        category: 'profanity',
        reason: 'Profane or abusive language is not permitted. This inbox is strictly for professional inquiries.',
      }
    }
    if (romanticSet.has(squeezed)) {
      return {
        allowed: false,
        category: 'romantic',
        reason: 'Personal, romantic, or flirtatious messages are not permitted. Please keep this inbox strictly for professional inquiries.',
      }
    }
  }

  return { allowed: true }
}

export const INQUIRY_CATEGORIES = [
  'Software Engineering Role / Hiring',
  'AI/ML & Search Engineering',
  'Cybersecurity & AppSec',
  'THE ORBIT / Technical Collaboration',
  'Research / Speaking / Press',
] as const
