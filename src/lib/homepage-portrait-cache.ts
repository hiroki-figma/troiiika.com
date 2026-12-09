import { revalidatePath, revalidateTag } from 'next/cache.js'
import type { PayloadRequest } from 'payload'

export const homepagePortraitSlug = 'homepage-portrait' as const

export function revalidateHomepagePortrait(req: PayloadRequest) {
  try {
    revalidateTag(homepagePortraitSlug, { expire: 0 })
    revalidatePath('/')
  } catch (error) {
    // The Payload CLI runs outside of Next's request context.
    if (
      req.payloadAPI !== 'local' ||
      !(error instanceof Error && error.message.includes('static generation store missing'))
    ) throw error
  }
}
