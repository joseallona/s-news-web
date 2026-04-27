import Link from 'next/link'
import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'
import { Article } from '@/lib/api'
import ArticleImage from './ArticleImage'

export type Variant = 'hero' | 'featured' | 'text' | 'standard' | 'brief'
export type Layout  = 'top' | 'bottom' | 'left' | 'right'

interface Props {
  article: Article
  variant?: Variant
  layout?: Layout
  showImage?: boolean
}

function articleImage(article: Article): string {
  if (article.main_image) return article.main_image
  if (article.images?.length) return article.images[0].url
  return ''
}

function ImagePlaceholder({ className }: { className?: string }) {
  return (
    <div className={`bg-gray-100 flex items-center justify-center ${className ?? ''}`}>
      <span className="text-gray-300 text-xs uppercase tracking-widest font-sans select-none">—</span>
    </div>
  )
}

function isPinned(article: Article): boolean {
  if (article.pin_order == null) return false
  if (!article.pinned_until) return true
  return new Date(article.pinned_until) > new Date()
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return ''
  try {
    return format(parseISO(dateStr), "d MMM yyyy", { locale: es })
  } catch {
    return ''
  }
}

function PinBadge() {
  return <span className="text-[10px] uppercase tracking-widest text-amber-700 font-sans font-bold">📌 Destacado · </span>
}

function Section({ label }: { label: string }) {
  return <p className="text-[10px] uppercase tracking-widest text-gray-400 font-sans mb-1">{label}</p>
}

function Byline({ article, size = 'sm' }: { article: Article; size?: 'xs' | 'sm' }) {
  const date = formatDate(article.published_at)
  const cls = size === 'xs'
    ? 'text-[10px] uppercase tracking-wider text-gray-400 font-sans'
    : 'text-[11px] uppercase tracking-wider text-gray-500 font-sans'
  return (
    <p className={cls}>
      <span className="font-semibold text-gray-600">{article.source_name}</span>
      {article.author && <span> · {article.author}</span>}
      {date && <span> · {date}</span>}
      <span> · {article.reading_time} min</span>
    </p>
  )
}

// Reusable image block with consistent aspect ratio
function Img({
  article,
  aspect = 'aspect-video',
  className = '',
}: {
  article: Article
  aspect?: string
  className?: string
}) {
  const src = articleImage(article)
  return src ? (
    <ArticleImage
      src={src}
      alt={article.title}
      containerClassName={`${aspect} overflow-hidden rounded-sm ${className}`}
      className="w-full h-full object-cover"
    />
  ) : (
    <ImagePlaceholder className={`${aspect} rounded-sm ${className}`} />
  )
}

function CardLayout({
  imageEl,
  textEl,
  layout,
  imageWidth = 'w-36',
}: {
  imageEl: React.ReactNode
  textEl: React.ReactNode
  layout: Layout
  imageWidth?: string
}) {
  if (layout === 'left') {
    return (
      <article className="flex gap-3">
        <div className={`${imageWidth} shrink-0`}>{imageEl}</div>
        <div className="flex-1 min-w-0">{textEl}</div>
      </article>
    )
  }
  if (layout === 'right') {
    return (
      <article className="flex flex-row-reverse gap-3">
        <div className={`${imageWidth} shrink-0`}>{imageEl}</div>
        <div className="flex-1 min-w-0">{textEl}</div>
      </article>
    )
  }
  if (layout === 'bottom') {
    return (
      <article>
        {textEl}
        <div className="mt-3">{imageEl}</div>
      </article>
    )
  }
  return (
    <article>
      <div className="mb-3">{imageEl}</div>
      {textEl}
    </article>
  )
}

function Hero({ article, layout }: { article: Article; layout: Layout }) {
  const pinned = isPinned(article)
  const isHorizontal = layout === 'left' || layout === 'right'

  const imageEl = <Img article={article} aspect={isHorizontal ? 'aspect-[4/3]' : 'aspect-[16/9]'} className="w-full" />

  const textEl = (
    <div>
      {article.section && <Section label={article.section} />}
      {pinned && <PinBadge />}
      <Link href={`/article/${article.id}`} className="group">
        <h1 className="font-playfair text-4xl lg:text-5xl font-bold leading-tight mb-3 group-hover:text-gray-600 transition-colors">
          {article.title}
        </h1>
      </Link>
      {article.summary && (
        <p className="text-base text-gray-600 leading-relaxed mb-3 font-serif max-w-2xl">
          {article.summary}
        </p>
      )}
      <Byline article={article} />
    </div>
  )

  return <CardLayout imageEl={imageEl} textEl={textEl} layout={layout} imageWidth="w-2/5" />
}

function Featured({ article, layout }: { article: Article; layout: Layout }) {
  const pinned = isPinned(article)
  const isHorizontal = layout === 'left' || layout === 'right'

  const imageEl = <Img article={article} aspect={isHorizontal ? 'aspect-square' : 'aspect-[4/3]'} className="w-full" />

  const textEl = (
    <div>
      {article.section && <Section label={article.section} />}
      {pinned && <PinBadge />}
      <Link href={`/article/${article.id}`} className="group">
        <h2 className="font-playfair text-2xl font-bold leading-snug mb-2 group-hover:text-gray-600 transition-colors">
          {article.title}
        </h2>
      </Link>
      {article.summary && (
        <p className="text-sm text-gray-600 leading-relaxed mb-2 font-serif line-clamp-2">
          {article.summary}
        </p>
      )}
      <Byline article={article} />
    </div>
  )

  return <CardLayout imageEl={imageEl} textEl={textEl} layout={layout} imageWidth="w-36" />
}

function Standard({ article, layout }: { article: Article; layout: Layout }) {
  const pinned = isPinned(article)
  const isHorizontal = layout === 'left' || layout === 'right'

  const imageEl = <Img article={article} aspect={isHorizontal ? 'aspect-square' : 'aspect-video'} className="w-full" />

  const textEl = (
    <div>
      {article.section && <Section label={article.section} />}
      {pinned && <PinBadge />}
      <Link href={`/article/${article.id}`} className="group">
        <h3 className="font-playfair text-lg font-bold leading-snug mb-2 group-hover:text-gray-600 transition-colors line-clamp-3">
          {article.title}
        </h3>
      </Link>
      {article.summary && (
        <p className="text-sm text-gray-600 leading-relaxed mb-2 font-serif line-clamp-2">
          {article.summary}
        </p>
      )}
      <Byline article={article} size="xs" />
    </div>
  )

  return <CardLayout imageEl={imageEl} textEl={textEl} layout={layout} imageWidth="w-24" />
}

// Text: used in hero section secondary columns
// showImage=true (center col) → small left thumbnail
// showImage=false (right col) → text only, more compact, fits 4 items
function Text({ article, showImage = true }: { article: Article; showImage?: boolean }) {
  const pinned = isPinned(article)
  const src = articleImage(article)

  return (
    <article className="h-full flex gap-3">
      {showImage && (
        <div className="w-20 shrink-0">
          {src ? (
            <ArticleImage
              src={src}
              alt={article.title}
              containerClassName="aspect-square overflow-hidden rounded-sm"
              className="w-full h-full object-cover"
            />
          ) : (
            <ImagePlaceholder className="aspect-square rounded-sm" />
          )}
        </div>
      )}
      <div className="flex-1 min-w-0 flex flex-col">
        {article.section && <Section label={article.section} />}
        {pinned && <PinBadge />}
        <Link href={`/article/${article.id}`} className="group">
          <h2 className={`font-playfair font-bold leading-snug mb-1 group-hover:text-gray-600 transition-colors ${showImage ? 'text-base line-clamp-3' : 'text-sm line-clamp-2'}`}>
            {article.title}
          </h2>
        </Link>
        {article.summary && showImage && (
          <p className="text-xs text-gray-500 leading-relaxed font-serif line-clamp-2 mb-1 mt-auto">
            {article.summary}
          </p>
        )}
        <Byline article={article} size="xs" />
      </div>
    </article>
  )
}

// Brief: lowest hierarchy — compact row with small thumbnail
function Brief({ article }: { article: Article }) {
  const pinned = isPinned(article)
  const date = formatDate(article.published_at)
  const src = articleImage(article)

  return (
    <article className="py-2 border-b border-gray-200 last:border-b-0 flex items-center gap-3">
      {src && (
        <div className="w-14 shrink-0">
          <ArticleImage
            src={src}
            alt={article.title}
            containerClassName="aspect-square overflow-hidden rounded-sm"
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        {pinned && <PinBadge />}
        <Link href={`/article/${article.id}`} className="group">
          <span className="font-playfair text-sm font-bold leading-snug group-hover:text-gray-600 transition-colors line-clamp-2">
            {article.title}
          </span>
        </Link>
      </div>
      <p className="text-[10px] uppercase tracking-wider text-gray-400 font-sans whitespace-nowrap shrink-0">
        {article.source_name}{date ? ` · ${date}` : ''}
      </p>
    </article>
  )
}

export default function ArticleCard({ article, variant = 'standard', layout = 'top', showImage = true }: Props) {
  switch (variant) {
    case 'hero':     return <Hero     article={article} layout={layout} />
    case 'featured': return <Featured article={article} layout={layout} />
    case 'text':     return <Text     article={article} showImage={showImage} />
    case 'brief':    return <Brief    article={article} />
    default:         return <Standard article={article} layout={layout} />
  }
}
