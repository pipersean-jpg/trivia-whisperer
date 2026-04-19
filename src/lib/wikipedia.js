const EXTRACT_MAX_CHARS = 1500

/**
 * wikiSearch
 * Takes an array of words, joins them into a query, returns the top result.
 * @param {string[]} words
 * @returns {Promise<{ title: string, pageid: number } | null>}
 */
export async function wikiSearch(words) {
  const query = words.filter(Boolean).join(' ')
  if (!query.trim()) throw new Error('No words provided')

  const url = new URL('https://en.wikipedia.org/w/api.php')
  url.searchParams.set('action', 'query')
  url.searchParams.set('list', 'search')
  url.searchParams.set('srsearch', query)
  url.searchParams.set('srlimit', '1')
  url.searchParams.set('format', 'json')
  url.searchParams.set('origin', '*')

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`Wikipedia search failed: ${res.status}`)

  const data = await res.json()
  const results = data?.query?.search
  if (!results || results.length === 0) return null

  return {
    title:  results[0].title,
    pageid: results[0].pageid,
  }
}

/**
 * wikiExtract
 * Fetches the plain-text intro extract for a given article title.
 * Truncates at EXTRACT_MAX_CHARS to keep LLM prompts lean.
 * @param {string} title
 * @returns {Promise<string>}
 */
export async function wikiExtract(title) {
  const url = new URL('https://en.wikipedia.org/w/api.php')
  url.searchParams.set('action', 'query')
  url.searchParams.set('prop', 'extracts')
  url.searchParams.set('exintro', 'true')
  url.searchParams.set('explaintext', 'true')
  url.searchParams.set('titles', title)
  url.searchParams.set('format', 'json')
  url.searchParams.set('origin', '*')

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`Wikipedia extract failed: ${res.status}`)

  const data = await res.json()
  const pages = data?.query?.pages
  if (!pages) throw new Error('No pages in Wikipedia response')

  const page = Object.values(pages)[0]
  if (!page || page.missing !== undefined) throw new Error(`Article not found: "${title}"`)

  const extract = page.extract || ''
  return extract.slice(0, EXTRACT_MAX_CHARS)
}
