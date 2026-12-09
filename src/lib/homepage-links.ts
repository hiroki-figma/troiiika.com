import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import { homepageLinksSlug, homepageLinksTag } from './homepage-link-slots'

async function readHomepageLinks() {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: homepageLinksSlug, depth: 0, overrideAccess: false })
}

const readCachedHomepageLinks = unstable_cache(
  readHomepageLinks,
  [homepageLinksTag],
  { tags: [homepageLinksTag] },
)

export const getHomepageLinks =
  process.env.NODE_ENV === 'development' ? readHomepageLinks : readCachedHomepageLinks
