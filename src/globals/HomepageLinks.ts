import { revalidatePath, revalidateTag } from 'next/cache.js'
import type { FieldAccess, GlobalConfig, Tab } from 'payload'
import { homepageLinksSlug, homepageLinksTag, homepageLinkSlots } from '../lib/homepage-link-slots'

const canEdit: FieldAccess = ({ req }) => req.user?.collection === 'admins'
const fieldAccess = { read: () => true, update: canEdit }

const tabs: Tab[] = Object.entries(homepageLinkSlots).map(([name, label]) => ({
  name,
  label,
  fields: [
    {
      name: 'label',
      label: 'Display label',
      type: 'text',
      access: fieldAccess,
      required: true,
      maxLength: 80,
      hooks: { beforeValidate: [({ value }) => typeof value === 'string' ? value.trim() : value] },
    },
    {
      name: 'url',
      label: 'Destination URL',
      type: 'text',
      access: fieldAccess,
      required: true,
      hooks: { beforeValidate: [({ value }) => typeof value === 'string' ? value.trim() : value] },
      validate: (value: unknown) => {
        if (typeof value === 'string' && /^https?:\/\//i.test(value)) {
          try {
            const url = new URL(value)
            if (url.hostname && !url.username && !url.password) return true
          } catch {
            // Invalid absolute URL.
          }
        }
        return 'Enter a valid URL starting with https:// or http://.'
      },
    },
  ],
}))

export const HomepageLinks: GlobalConfig = {
  slug: homepageLinksSlug,
  label: 'Homepage links',
  access: {
    read: () => true,
    update: ({ req }) => req.user?.collection === 'admins',
  },
  hooks: {
    afterChange: [
      ({ doc, req }) => {
        try {
          revalidateTag(homepageLinksTag, { expire: 0 })
          revalidatePath('/')
        } catch (error) {
          // The Payload CLI has no Next.js request cache to invalidate.
          if (
            req.payloadAPI !== 'local' ||
            !(error instanceof Error && error.message.includes('static generation store missing'))
          ) throw error
        }
        return doc
      },
    ],
  },
  fields: [{ type: 'tabs', tabs }],
}
