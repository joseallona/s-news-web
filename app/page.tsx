import { getArticles, getTopics, Article } from '@/lib/api'
import { config } from '@/lib/config'
import ArticleCard from '@/components/ArticleCard'
import TopicFilter from '@/components/TopicFilter'
import Pagination from '@/components/Pagination'

interface Props {
  searchParams: Promise<{ topic?: string; page?: string }>
}

function hasImage(a: Article): boolean {
  return !!(a.main_image || a.images?.length)
}

function isActivePinned(a: Article): boolean {
  if (a.pin_order == null) return false
  if (!a.pinned_until) return true
  return new Date(a.pinned_until) > new Date()
}

function withImages(articles: Article[]): Article[] {
  return articles.filter(a => hasImage(a) || isActivePinned(a))
}

function Divider({ heavy }: { heavy?: boolean }) {
  return <hr className={`my-6 ${heavy ? 'border-t-2 border-gray-900' : 'border-t border-gray-300'}`} />
}

function HeroSection({ articles }: { articles: Article[] }) {
  const main   = articles[0]
  const center = articles.slice(1, 4)   // 3 articles with thumbnails
  const side   = articles.slice(4, 8)   // 4 articles, text only

  return (
    <div className="grid grid-cols-[5fr_4fr_3fr] items-stretch divide-x divide-gray-300">
      {/* Left — main hero */}
      <div className="pr-6">
        <ArticleCard article={main} variant="hero" />
      </div>
      {/* Center — 3 articles with small thumbnails */}
      <div className="px-6 flex flex-col h-full">
        {center.map(a => (
          <div key={a.id} className="flex-1 min-h-0 overflow-hidden py-3 first:pt-0 last:pb-0 border-b border-gray-200 last:border-b-0">
            <ArticleCard article={a} variant="text" showImage={true} />
          </div>
        ))}
      </div>
      {/* Right — 4 articles, text only, no images */}
      <div className="pl-6 flex flex-col h-full">
        {side.map(a => (
          <div key={a.id} className="flex-1 min-h-0 overflow-hidden py-2 first:pt-0 last:pb-0 border-b border-gray-200 last:border-b-0">
            <ArticleCard article={a} variant="text" showImage={false} />
          </div>
        ))}
      </div>
    </div>
  )
}

function FrontPage({ articles }: { articles: Article[] }) {
  const hero     = articles.slice(0, 8)
  const featured = articles.slice(8, 14)
  const standard = articles.slice(14, 46)
  const briefs   = articles.slice(46, 66)

  return (
    <>
      {/* Tier 1 — Hero (1 main + 2 secondary) */}
      <HeroSection articles={hero} />

      {/* Tier 2 — Featured (2 columns) */}
      {featured.length > 0 && (
        <>
          <Divider heavy />
          <div className="flex divide-x divide-gray-200">
            {featured.map(a => (
              <div key={a.id} className="flex-1 px-5 first:pl-0 last:pr-0">
                <ArticleCard article={a} variant="featured" />
              </div>
            ))}
          </div>
        </>
      )}

      {/* Tier 3 — Standard (3 columns) */}
      {standard.length > 0 && (
        <>
          <Divider />
          <div className="grid grid-cols-4 gap-x-4 gap-y-6">
            {standard.map(a => (
              <ArticleCard key={a.id} article={a} variant="standard" />
            ))}
          </div>
        </>
      )}

      {/* Tier 4 — Brief (compact list) */}
      {briefs.length > 0 && (
        <>
          <Divider heavy />
          {briefs.map(a => (
            <ArticleCard key={a.id} article={a} variant="brief" />
          ))}
        </>
      )}
    </>
  )
}

function InnerPage({ articles }: { articles: Article[] }) {
  const standard = articles.slice(0, 6)
  const briefs   = articles.slice(6)

  return (
    <>
      <div className="grid grid-cols-4 gap-x-4 gap-y-6">
        {standard.map(a => (
          <ArticleCard key={a.id} article={a} variant="standard" />
        ))}
      </div>

      {briefs.length > 0 && (
        <>
          <Divider heavy />
          {briefs.map(a => (
            <ArticleCard key={a.id} article={a} variant="brief" />
          ))}
        </>
      )}
    </>
  )
}

export default async function Home({ searchParams }: Props) {
  const params = await searchParams
  const page = Number(params.page) || 1
  const topicParam = params.topic || ''

  const topicId = config.isSingleTopic
    ? config.topicId
    : topicParam ? Number(topicParam) : undefined

  const [data, topics] = await Promise.all([
    getArticles({ topic_id: topicId, page, page_size: 100 }),
    getTopics(),
  ])

  return (
    <div>
      {!config.isSingleTopic && topics.length > 0 && (
        <TopicFilter topics={topics} currentTopic={topicParam} />
      )}

      {data.results.length === 0 ? (
        <div className="text-center py-20 text-gray-400 font-serif">
          <p className="text-4xl mb-3">📰</p>
          <p>No hay artículos disponibles.</p>
        </div>
      ) : page === 1 ? (
        <FrontPage articles={withImages(data.results)} />
      ) : (
        <InnerPage articles={withImages(data.results)} />
      )}

      <Pagination
        currentPage={page}
        totalPages={data.total_pages}
        topicId={topicParam}
      />
    </div>
  )
}
