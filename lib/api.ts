import { config } from './config'

const headers = { Authorization: `Bearer ${config.apiKey}` }

export interface Article {
  id: number
  title: string
  title_original: string
  title_rewritten: string
  url: string
  canonical_url: string
  content: string
  content_original: string
  content_rewritten: string
  content_markdown: string
  summary: string
  author: string
  section: string
  tags: string[]
  images: { url: string; alt: string; caption: string }[]
  main_image: string
  word_count: number
  reading_time: number
  published_at: string | null
  scraped_at: string
  source_name: string
  topic_name: string
  relevance_score: number
  rewrite_approved: boolean
  available_biases: string[]
  title_variants:   Record<string, string>
  content_variants: Record<string, string>
  pin_order?: number | null
  pinned_until?: string | null
}

export interface PaginatedArticles {
  count: number
  page: number
  page_size: number
  total_pages: number
  results: Article[]
}

export interface Topic {
  id: number
  name: string
  description: string
  article_count: number
}

export async function getArticles(params: {
  topic_id?: number
  topic_name?: string
  page?: number
  page_size?: number
  min_relevance?: number
} = {}): Promise<PaginatedArticles> {
  const qs = new URLSearchParams()

  // Apply site-level topic lock from env, then allow page-level override
  const tid = params.topic_id ?? config.topicId
  const tname = params.topic_name ?? config.topicName
  if (tid)    qs.set('topic_id',   String(tid))
  if (tname)  qs.set('topic_name', tname)

  if (params.page)        qs.set('page',        String(params.page))
  if (params.page_size)   qs.set('page_size',   String(params.page_size))
  if (params.min_relevance !== undefined) qs.set('min_relevance', String(params.min_relevance))
  qs.set('bias', config.bias)

  const res = await fetch(`${config.apiUrl}/articles?${qs}`, { headers, next: { revalidate: 60 } })
  if (!res.ok) throw new Error(`API error ${res.status}`)
  return res.json()
}

export async function getArticle(id: number, bias?: string): Promise<Article> {
  const qs = new URLSearchParams({ bias: bias ?? config.bias })
  const res = await fetch(`${config.apiUrl}/articles/${id}?${qs}`, { headers, cache: 'no-store' })
  if (!res.ok) throw new Error(`API error ${res.status}`)
  return res.json()
}

export async function getTopics(): Promise<Topic[]> {
  // If scoped to a single topic, no need to list all topics
  if (config.isSingleTopic) return []
  const res = await fetch(`${config.apiUrl}/topics`, { headers, next: { revalidate: 300 } })
  if (!res.ok) throw new Error(`API error ${res.status}`)
  return res.json()
}
