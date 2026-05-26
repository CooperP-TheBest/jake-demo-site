'use client'

import Image from 'next/image'
import { useState } from 'react'

interface MilitaryImageProps {
  src: string
  alt: string
  fill?: boolean
  width?: number
  height?: number
  className?: string
  priority?: boolean
  objectFit?: 'cover' | 'contain' | 'fill'
  objectPosition?: string
  placeholderLabel?: string
  quality?: number
}

export default function MilitaryImage({
  src,
  alt,
  fill = false,
  width,
  height,
  className = '',
  priority = false,
  objectFit = 'cover',
  objectPosition = 'center center',
  placeholderLabel,
  quality = 90,
}: MilitaryImageProps) {
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div
        className={`img-placeholder ${className}`}
        style={fill ? { position: 'absolute', inset: 0 } : { width, height }}
      >
        <div className="text-center px-4">
          <div className="w-12 h-12 border border-mil-olive/40 rotate-45 mx-auto mb-3 flex items-center justify-center">
            <span className="-rotate-45 text-mil-olive/60 text-lg">J</span>
          </div>
          {placeholderLabel && (
            <p className="text-mil-olive/50 text-xs tracking-[0.2em] uppercase">
              {placeholderLabel}
            </p>
          )}
        </div>
      </div>
    )
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        quality={quality}
        className={className}
        style={{ objectFit, objectPosition }}
        priority={priority}
        onError={() => setError(true)}
        sizes="(max-width: 768px) 80vw, 60vw"
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 800}
      height={height ?? 600}
      quality={quality}
      className={className}
      style={{ objectFit }}
      priority={priority}
      onError={() => setError(true)}
    />
  )
}
