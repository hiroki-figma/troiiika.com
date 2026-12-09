import type { GlobalConfig } from 'payload'
import { homepagePortraitSlug, revalidateHomepagePortrait } from '../lib/homepage-portrait-cache'

export const HomepagePortrait: GlobalConfig = {
  slug: homepagePortraitSlug,
  label: 'Homepage portrait',
  access: {
    read: () => true,
    update: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [
    {
      name: 'portrait',
      label: 'Portrait image',
      type: 'upload',
      relationTo: 'media',
      filterOptions: {
        mimeType: { in: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'] },
      },
      admin: {
        description: 'Choose or upload a photo for the bottom-right corner of the homepage. A square photo works best. The homepage keeps the existing grayscale treatment and mask.',
      },
    },
  ],
  hooks: {
    afterChange: [({ doc, req }) => {
      revalidateHomepagePortrait(req)
      return doc
    }],
  },
}
