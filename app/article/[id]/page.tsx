import { notFound } from 'next/navigation'
import Link from 'next/link'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { getArticle, Article } from '@/lib/api'
import { config } from '@/lib/config'
import ArticleImage from '@/components/ArticleImage'
import RewrittenColumn from '@/components/RewrittenColumn'

const VALID_BIASES = ['neutral', 'left', 'center', 'right']

interface Props {
  params: Promise<{ id: string }>
  searchParams: Promise<{ bias?: string }>
}

function renderBody(text: string) {
  return text.split('\n\n').map((para, i) => {
    if (para.startsWith('# '))   return <h2 key={i} className="font-playfair text-2xl font-bold mt-6 mb-2">{para.slice(2)}</h2>
    if (para.startsWith('## '))  return <h3 key={i} className="font-playfair text-xl font-bold mt-5 mb-2">{para.slice(3)}</h3>
    if (para.startsWith('### ')) return <h4 key={i} className="font-playfair text-lg font-bold mt-4 mb-1">{para.slice(4)}</h4>
    if (para.startsWith('> '))   return <blockquote key={i} className="border-l-2 border-gray-400 pl-4 italic text-gray-600 my-3"><p>{para.slice(2)}</p></blockquote>
    return para.trim() ? <p key={i} className="mb-4 leading-relaxed">{para}</p> : null
  })
}

export default async function ArticlePage({ params, searchParams }: Props) {
  const { id } = await params
  const sp = await searchParams
  const initialBias = sp.bias && VALID_BIASES.includes(sp.bias) ? sp.bias : config.bias

  let article: Article
  try {
    article = await getArticle(Number(id), initialBias)
  } catch {
    notFound()
  }

  const publishedAt = article.published_at
    ? format(new Date(article.published_at), "d 'de' MMMM 'de' yyyy", { locale: es })
    : null

  const hasRewrite = article.rewrite_approved && !!article.content_rewritten
  const singleContent = article.content_markdown || article.content

  return (
    <div className={hasRewrite ? 'max-w-7xl mx-auto' : 'max-w-2xl mx-auto'}>

      <Link href="/" className="text-[11px] uppercase tracking-widest font-sans text-gray-400 hover:text-gray-700 transition-colors">
        ← Portada
      </Link>

      {/* Header — always full width */}
      <div className="mt-4 mb-2">
        {article.section && (
          <p className="text-[11px] uppercase tracking-widest font-sans font-bold text-gray-500 mb-2">
            {article.section}
          </p>
        )}
        <h1 className="font-playfair text-3xl sm:text-4xl font-bold leading-tight mb-4">
          {article.title}
        </h1>
        {article.summary && (
          <p className="text-lg text-gray-600 leading-relaxed font-serif border-l-2 border-gray-900 pl-4 mb-4">
            {article.summary}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest font-sans text-gray-500 pb-4 border-b-2 border-gray-900">
          <span className="font-bold text-gray-800">{article.source_name}</span>
          {article.author && <span>· Por {article.author}</span>}
          {publishedAt && <span>· {publishedAt}</span>}
          <span>· {article.reading_time} min de lectura</span>
          {hasRewrite && <span className="text-purple-600">· ✦ Reescrito</span>}
        </div>
      </div>

      {/* Hero image — full width */}
      {article.main_image && (
        <ArticleImage
          src={article.main_image}
          alt={article.title}
          containerClassName="my-6"
          className="w-full object-cover grayscale-[10%]"
        />
      )}

      {/* Body — side by side if rewritten, single column otherwise */}
      {hasRewrite ? (
        <div className="grid grid-cols-2 gap-0 divide-x divide-gray-300 mt-6">
          {/* Original */}
          <div className="pr-8">
            <p className="text-[11px] uppercase tracking-widest font-sans font-bold text-gray-400 mb-3 pb-2 border-b border-gray-200">
              Original
            </p>
            <h2 className="font-playfair text-2xl font-bold leading-tight mb-4 text-gray-700">
              {article.title_original || article.title}
            </h2>
            <div className="prose prose-gray max-w-none font-serif prose-p:leading-relaxed prose-p:text-base text-gray-700">
              {renderBody(article.content_original)}
            </div>
          </div>
          <RewrittenColumn
            initialBias={initialBias}
            availableBiases={article.available_biases ?? []}
            titleVariants={article.title_variants ?? {}}
            contentVariants={article.content_variants ?? {}}
            fallbackTitle={article.title}
          />
        </div>
      ) : (
        <div className="prose prose-gray max-w-none font-serif prose-headings:font-playfair prose-p:leading-relaxed prose-p:text-base">
          {renderBody(singleContent)}
        </div>
      )}

      {/* Image gallery */}
      {article.images.length > 1 && (
        <div className="mt-8 pt-6 border-t border-gray-300">
          <p className="text-[11px] uppercase tracking-widest font-sans text-gray-400 mb-4">Galería</p>
          <div className="grid grid-cols-2 gap-3">
            {article.images.slice(1, 7).map((img, i) => (
              <figure key={i}>
                <ArticleImage
                  src={img.url}
                  alt={img.alt}
                  className="w-full object-cover aspect-video grayscale-[15%]"
                />
                {img.caption && (
                  <figcaption className="text-[11px] text-gray-400 mt-1 leading-snug font-sans">{img.caption}</figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* Tags */}
      {article.tags.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-300 flex flex-wrap gap-2">
          {article.tags.map(tag => (
            <span key={tag} className="text-[11px] uppercase tracking-widest font-sans text-gray-500 border border-gray-300 px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Source link */}
      <div className="mt-6 pt-4 border-t border-gray-300">
        <a
          href={article.canonical_url || article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] uppercase tracking-widest font-sans text-gray-500 hover:text-gray-900 transition-colors"
        >
          Leer en {article.source_name} ↗
        </a>
      </div>
    </div>
  )
}
