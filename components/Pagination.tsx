interface Props {
  currentPage: number
  totalPages: number
  topicId?: string
}

function pageHref(page: number, topicId?: string) {
  const qs = new URLSearchParams()
  qs.set('page', String(page))
  if (topicId) qs.set('topic', topicId)
  return `/?${qs}`
}

export default function Pagination({ currentPage, totalPages, topicId }: Props) {
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center gap-6 mt-10 border-t border-gray-300 pt-6">
      {currentPage > 1 ? (
        <a
          href={pageHref(currentPage - 1, topicId)}
          className="text-xs uppercase tracking-widest font-sans font-semibold text-gray-600 hover:text-gray-900 transition-colors"
        >
          ← Anterior
        </a>
      ) : (
        <span className="text-xs uppercase tracking-widest font-sans font-semibold text-gray-300">← Anterior</span>
      )}

      <span className="text-xs uppercase tracking-widest font-sans text-gray-400">
        Página {currentPage} de {totalPages}
      </span>

      {currentPage < totalPages ? (
        <a
          href={pageHref(currentPage + 1, topicId)}
          className="text-xs uppercase tracking-widest font-sans font-semibold text-gray-600 hover:text-gray-900 transition-colors"
        >
          Siguiente →
        </a>
      ) : (
        <span className="text-xs uppercase tracking-widest font-sans font-semibold text-gray-300">Siguiente →</span>
      )}
    </div>
  )
}
