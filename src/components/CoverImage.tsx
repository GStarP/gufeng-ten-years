import { useState } from 'react'

interface Props {
  src: string
  alt: string
  className?: string
}

export default function CoverImage({ src, alt, className }: Props) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return <div data-testid="cover-placeholder" className={className} role="img" aria-label={alt} />
  }
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      crossOrigin="anonymous"
      onError={() => setFailed(true)}
    />
  )
}
