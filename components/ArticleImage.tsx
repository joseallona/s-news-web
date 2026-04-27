'use client'

interface Props {
  src: string
  alt: string
  className?: string
  containerClassName?: string
}

export default function ArticleImage({ src, alt, className, containerClassName }: Props) {
  return (
    <div
      className={containerClassName}
      ref={(el) => {
        // Hide container if image fails to load
        if (!el) return
        const img = el.querySelector('img')
        if (!img) return
        img.onerror = () => { el.style.display = 'none' }
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className={className} />
    </div>
  )
}
