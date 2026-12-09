import type { CollectionConfig } from 'payload'

import { createFolderField, createTagField } from 'payload'
import { revalidateHomepagePortrait } from '../lib/homepage-portrait-cache'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
    createFolderField({ relationTo: 'folders' }),
    createTagField({ relationTo: 'tags' }),
  ],
  hooks: {
    afterChange: [({ doc, operation, req }) => {
      if (operation === 'update') revalidateHomepagePortrait(req)
      return doc
    }],
    afterDelete: [({ doc, req }) => {
      revalidateHomepagePortrait(req)
      return doc
    }],
  },
  upload: {
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=0, must-revalidate')
      return headers
    },
  },
}
