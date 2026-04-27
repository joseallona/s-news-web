'use client'

import { useState } from 'react'

const BIAS_LABEL: Record<string, string> = {
  neutral: 'Neutral',
  left:    'Izquierda',
  center:  'Centro',
  right:   'Derecha',
}

const BIAS_ORDER = ['left', 'center', 'neutral', 'right']

function renderBody(text: string) {
  return text.split('\n\n').map((para, i) => {
    if (para.startsWith('# '))   return <h2 key={i} className="font-playfair text-2xl font-bold mt-6 mb-2">{para.slice(2)}</h2>
    if (para.startsWith('## '))  return <h3 key={i} className="font-playfair text-xl font-bold mt-5 mb-2">{para.slice(3)}</h3>
    if (para.startsWith('### ')) return <h4 key={i} className="font-playfair text-lg font-bold mt-4 mb-1">{para.slice(4)}</h4>
    if (para.startsWith('> '))   return <blockquote key={i} className="border-l-2 border-gray-400 pl-4 italic text-gray-600 my-3"><p>{para.slice(2)}</p></blockquote>
    return para.trim() ? <p key={i} className="mb-4 leading-relaxed">{para}</p> : null
  })
}

interface Props {
  initialBias: string
  availableBiases: string[]
  titleVariants: Record<string, string>
  contentVariants: Record<string, string>
  fallbackTitle: string
}

export default function RewrittenColumn({
  initialBias,
  availableBiases,
  titleVariants,
  contentVariants,
  fallbackTitle,
}: Props) {
  const ordered = BIAS_ORDER.filter(b => availableBiases.includes(b))
  const safeInitial = availableBiases.includes(initialBias)
    ? initialBias
    : (ordered[0] ?? 'neutral')
  const [active, setActive] = useState(safeInitial)

  const title   = titleVariants[active]   || fallbackTitle
  const content = contentVariants[active] || ''

  return (
    <div className="pl-8">
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200">
        <p className="text-[11px] uppercase tracking-widest font-sans font-bold text-purple-500">
          ✦ Reescrito
        </p>
        {availableBiases.length > 1 && (
          <nav className="flex items-center gap-3 text-[11px] uppercase tracking-widest font-sans">
            {ordered.map(b => (
              b === active ? (
                <span key={b} className="font-bold text-purple-600">
                  {BIAS_LABEL[b]}
                </span>
              ) : (
                <button
                  key={b}
                  type="button"
                  onClick={() => setActive(b)}
                  className="text-gray-400 hover:text-gray-900 transition-colors cursor-pointer"
                >
                  {BIAS_LABEL[b]}
                </button>
              )
            ))}
          </nav>
        )}
      </div>
      <h2 className="font-playfair text-2xl font-bold leading-tight mb-4">
        {title}
      </h2>
      <div className="prose prose-gray max-w-none font-serif prose-p:leading-relaxed prose-p:text-base">
        {renderBody(content)}
      </div>
    </div>
  )
}
