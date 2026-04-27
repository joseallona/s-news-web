import { Topic } from '@/lib/api'

interface Props {
  topics: Topic[]
  currentTopic: string
}

export default function TopicFilter({ topics, currentTopic }: Props) {
  return (
    <nav className="flex flex-wrap gap-0 mb-6 border-y border-gray-300">
      {[{ id: '', name: 'Todo', article_count: 0 }, ...topics].map(t => (
        <a
          key={t.id}
          href={t.id ? `/?topic=${t.id}` : '/'}
          className={`px-4 py-2 text-xs uppercase tracking-widest font-sans font-semibold transition-colors border-r border-gray-300 last:border-r-0 ${
            (t.id === '' && !currentTopic) || (t.id !== '' && currentTopic === String(t.id))
              ? 'bg-gray-900 text-white'
              : 'hover:bg-gray-100 text-gray-600'
          }`}
        >
          {t.name}
        </a>
      ))}
    </nav>
  )
}
