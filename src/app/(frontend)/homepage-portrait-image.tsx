'use client'

import Image from 'next/image'
import { useState } from 'react'

export function HomepagePortraitImage({ url, alt }: { url: string; alt: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) return (
    <div className="absolute right-20 bottom-10 min-[480px]:right-28 min-[480px]:bottom-14 whitespace-nowrap rounded bg-[#faf8f3] px-3 py-2 text-sm text-[#221811]" role="img" aria-label={alt}>
      Photo unavailable
    </div>
  )

  return (
    <Image
      src={url}
      alt={alt}
      width={512}
      height={512}
      sizes="(min-width: 480px) 384px, 256px"
      className="p-me-image aspect-square object-cover"
      onError={() => setFailed(true)}
    />
  )
}
