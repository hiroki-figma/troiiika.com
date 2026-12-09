import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import { homepagePortraitSlug } from './homepage-portrait-cache'

async function readHomepagePortrait() {
  const payload = await getPayload({ config })
  const { portrait } = await payload.findGlobal({
    slug: homepagePortraitSlug,
    depth: 1,
    overrideAccess: false,
  })

  if (typeof portrait !== 'object' || !portrait?.url) return null
  return { url: portrait.url, alt: portrait.alt }
}

const readCachedHomepagePortrait = unstable_cache(
  readHomepagePortrait,
  [homepagePortraitSlug],
  { tags: [homepagePortraitSlug] },
)

export const getHomepagePortrait =
  process.env.NODE_ENV === 'development' ? readHomepagePortrait : readCachedHomepagePortrait
