import type { Metadata } from 'next'
import { getHomepageLinks } from '@/lib/homepage-links'
import { getHomepagePortrait } from '@/lib/homepage-portrait'
import { HomepageArtwork } from './homepage-artwork'
import { HomepagePortraitImage } from './homepage-portrait-image'

export const metadata: Metadata = {
  title: 'Troiiika',
  description: 'Troiiika',
  icons: { icon: '/assets/img/favicon.svg' },
  openGraph: { title: 'Troiiika', description: 'Troiiika', images: ['/og-image_v1.png'] },
}

function ProfileLink({
  icon,
  value,
}: {
  icon: 'linkedin' | 'twitter' | 'figma' | 'github'
  value?: { label?: string | null; url?: string | null } | null
}) {
  if (!value?.label || !value.url) return <>{value?.label}</>

  return (
    <a className={`p-lead-link -${icon} focus-visible:outline-2 focus-visible:outline-offset-4`} href={value.url}>
      <svg width="32" height="32" className="c-icon" aria-hidden="true"><use href={`#${icon}`} /></svg>
      {value.label}
    </a>
  )
}

export default async function HomePage() {
  const [links, portrait] = await Promise.all([getHomepageLinks(), getHomepagePortrait()])

  return (
    <div className="min-h-screen bg-[#faf8f3] text-[#221811]">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@400;700&display=swap" />
      <link rel="stylesheet" precedence="default" href="/assets/css/style.css" />
      <main className="p-cover">
        <h1 className="p-title">
          <svg width="92" height="92" viewBox="0 0 256 256" className="p-title-logo inline-block fill-current" aria-hidden="true"><use href="#troiiika" /></svg>
          <span className="p-title-name">Troiiika</span>
        </h1>
        {(links.linkedin?.label || links.twitter?.label || links.figma?.label || links.github?.label) && (
          <p className="p-lead">
            I’m <ProfileLink icon="linkedin" value={links.linkedin} /> <br />
            a.k.a <ProfileLink icon="twitter" value={links.twitter} />.<br />
            Designing with <ProfileLink icon="figma" value={links.figma} /> <br />
            and <ProfileLink icon="github" value={links.github} />.
          </p>
        )}
        {portrait && (
          <div className="p-me">
            <HomepagePortraitImage key={portrait.url} {...portrait} />
          </div>
        )}
      </main>
      <HomepageArtwork />
    </div>
  )
}
