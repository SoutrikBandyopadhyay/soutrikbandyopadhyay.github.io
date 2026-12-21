import { ref, computed } from 'vue'
import bibtexParse from '@orcid/bibtex-parse-js'
import site from '@/data/site.json'

const MONTH_MAP = {
  jan: 1, january: 1,
  feb: 2, february: 2,
  mar: 3, march: 3,
  apr: 4, april: 4,
  may: 5,
  jun: 6, june: 6,
  jul: 7, july: 7,
  aug: 8, august: 8,
  sep: 9, sept: 9, september: 9,
  oct: 10, october: 10,
  nov: 11, november: 11,
  dec: 12, december: 12,
}

const publications = ref([])
const loading = ref(false)
const error = ref(null)
let fetchPromise = null

function normalizeBibtex(raw) {
  let out = ''
  let i = 0
  const len = raw.length
  let depth = 0
  let inQuote = false
  let expectValue = false

  while (i < len) {
    const ch = raw[i]

    if (inQuote) {
      out += ch
      if (ch === '\\' && i + 1 < len) {
        out += raw[++i]
      } else if (ch === '"') {
        inQuote = false
      }
      i++
      continue
    }

    if (ch === '{') {
      depth++
      expectValue = false
      out += ch
      i++
      continue
    }

    if (ch === '}') {
      depth = Math.max(0, depth - 1)
      expectValue = false
      out += ch
      i++
      continue
    }

    if (ch === '"') {
      inQuote = true
      expectValue = false
      out += ch
      i++
      continue
    }

    if (depth === 1 && ch === '=') {
      expectValue = true
      out += ch
      i++
      continue
    }

    if (depth === 1 && expectValue) {
      if (/\s/.test(ch)) {
        out += ch
        i++
        continue
      }
      // Bare (unbraced, unquoted) value such as year = 2022 or month = jul
      let token = ''
      while (i < len && !/[\s,}]/.test(raw[i])) {
        token += raw[i]
        i++
      }
      if (token) {
        out += `{${token}}`
      }
      expectValue = false
      continue
    }

    out += ch
    i++
  }

  return out
}

function cleanLatex(value) {
  if (!value) return ''
  return String(value)
    .replace(/\s+/g, ' ')
    .replace(/\{([^{}]*)\}/g, '$1')
    .replace(/\u2014/g, '-')
    .trim()
}

function normalizePages(pages) {
  if (!pages) return ''
  return cleanLatex(pages).replace(/--+/g, '\u2013')
}

function extractArxivId(entry) {
  const tags = entry.entryTags || {}
  if (tags.eprint) return cleanLatex(tags.eprint)
  const haystack = `${cleanLatex(tags.journal)} ${cleanLatex(tags.note)} ${cleanLatex(tags.howpublished)}`
  const match = haystack.match(/arXiv:\s*([0-9]{4}\.[0-9]{4,5}(?:v\d+)?)/i)
  return match ? match[1] : ''
}

function normalizeLink(doi, fallbackUrl, arxivId) {
  if (doi) {
    const trimmed = cleanLatex(doi)
    if (trimmed) {
      return {
        url: /^https?:\/\//i.test(trimmed) ? trimmed : `https://doi.org/${trimmed}`,
        linkLabel: 'DOI',
      }
    }
  }
  if (arxivId) {
    return {
      url: `https://arxiv.org/abs/${arxivId}`,
      linkLabel: 'arXiv',
    }
  }
  if (fallbackUrl) {
    const trimmed = cleanLatex(fallbackUrl)
    if (trimmed) return { url: trimmed, linkLabel: 'Link' }
  }
  return { url: '', linkLabel: '' }
}

function parseMonth(month) {
  if (!month) return 0
  const key = String(month).trim().toLowerCase().slice(0, 9)
  if (MONTH_MAP[key]) return MONTH_MAP[key]
  const num = parseInt(key, 10)
  return Number.isNaN(num) ? 0 : num
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function isAuthorMe(author) {
  const normalized = author.replace(/\s+/g, ' ').trim()
  const patterns = site.author.namePatterns || [site.author.name]
  return patterns.some((pattern) => {
    const regex = new RegExp(`^${escapeRegex(pattern).replace(/\\ /g, '\\s+')}$`, 'i')
    return regex.test(normalized)
  })
}

export function formatAuthorsHtml(authorsString) {
  if (!authorsString) return ''
  return authorsString
    .split(/\s+and\s+/i)
    .map((raw) => {
      const cleaned = cleanLatex(raw).replace(/\s+/g, ' ').trim()
      let display = cleaned
      if (cleaned.includes(',')) {
        const [last, first] = cleaned.split(',').map((s) => s.trim())
        if (first && last) {
          display = `${first} ${last}`
        }
      }
      const safe = escapeHtml(display)
      return isAuthorMe(display) || isAuthorMe(cleaned)
        ? `<strong class="author-me">${safe}</strong>`
        : safe
    })
    .join(', ')
}

function buildRawBibtex(entry) {
  const lines = [`@${entry.entryType}{${entry.citationKey},`]
  for (const [key, val] of Object.entries(entry.entryTags || {})) {
    lines.push(`  ${key} = {${val}},`)
  }
  lines.push('}')
  return lines.join('\n')
}

function normalizeEntry(entry) {
  const tags = entry.entryTags || {}
  const year = parseInt(cleanLatex(tags.year), 10) || 0
  const month = parseMonth(tags.month)
  const title = cleanLatex(tags.title)
  const venue = cleanLatex(tags.journal || tags.booktitle || tags.publisher || tags.howpublished || '')
  const volume = cleanLatex(tags.volume)
  const number = cleanLatex(tags.number)
  const pages = normalizePages(tags.pages)
  const arxivId = extractArxivId(entry)
  const doi = cleanLatex(tags.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//i, '')
  const { url, linkLabel } = normalizeLink(tags.doi, tags.url, arxivId)
  const authorRaw = cleanLatex(tags.author)
  const type = (entry.entryType || 'misc').toLowerCase()
  const isPreprint = Boolean(arxivId) && /arxiv/i.test(venue)

  return {
    citationKey: entry.citationKey,
    type,
    isPreprint,
    year,
    month,
    title,
    venue,
    volume,
    number,
    pages,
    doi,
    arxivId,
    url,
    linkLabel,
    authorRaw,
    authorsHtml: formatAuthorsHtml(authorRaw),
    rawBibtex: buildRawBibtex(entry),
  }
}

export function formatCitationHtml(pub) {
  const titleText = escapeHtml(pub.title)
  const parts = []
  if (pub.authorsHtml) parts.push(pub.authorsHtml)
  parts.push(`"${titleText}"`)
  if (pub.venue) {
    let venuePart = `<em>${escapeHtml(pub.venue)}</em>`
    if (pub.volume) venuePart += `, vol. ${escapeHtml(pub.volume)}`
    if (pub.number) venuePart += `, no. ${escapeHtml(pub.number)}`
    if (pub.pages) {
      const prefix = /[\u2013-]/.test(pub.pages) ? 'pp.' : 'p.'
      venuePart += `, ${prefix} ${escapeHtml(pub.pages)}`
    }
    parts.push(venuePart)
  }
  if (pub.year) parts.push(String(pub.year))
  return `${parts.join(', ')}.`
}

function sortNewestFirst(list) {
  return [...list].sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year
    if (b.month !== a.month) return b.month - a.month
    return a.title.localeCompare(b.title)
  })
}

async function loadPublications() {
  if (fetchPromise) return fetchPromise
  loading.value = true
  error.value = null

  fetchPromise = (async () => {
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}publications.bib`, {
        cache: 'no-cache',
      })
      if (!res.ok) throw new Error(`Failed to fetch publications.bib (${res.status})`)
      const text = await res.text()
      const parsed = bibtexParse.toJSON(normalizeBibtex(text))
      publications.value = sortNewestFirst(parsed.map(normalizeEntry))
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to load publications.'
      fetchPromise = null
    } finally {
      loading.value = false
    }
  })()

  return fetchPromise
}

export function usePublications() {
  loadPublications()

  const grouped = computed(() => {
    const journals = []
    const conferences = []
    const preprints = []
    const books = []
    const patents = []
    const others = []

    for (const pub of publications.value) {
      if (pub.isPreprint) preprints.push(pub)
      else if (pub.type === 'article') journals.push(pub)
      else if (pub.type === 'inproceedings' || pub.type === 'conference') conferences.push(pub)
      else if (pub.type === 'book' || pub.type === 'inbook') books.push(pub)
      else if (pub.type === 'patent') patents.push(pub)
      else others.push(pub)
    }

    return { journals, conferences, preprints, books, patents, others }
  })

  function getByKeys(keys) {
    if (!Array.isArray(keys) || !keys.length) return publications.value.slice(0, 4)
    const byKey = new Map(publications.value.map((p) => [p.citationKey, p]))
    const matched = keys.map((k) => byKey.get(k)).filter(Boolean)
    return matched.length ? matched : publications.value.slice(0, 4)
  }

  return {
    publications,
    grouped,
    loading,
    error,
    getByKeys,
    formatCitationHtml,
  }
}
