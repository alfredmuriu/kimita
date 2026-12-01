import { Metadata } from 'next'
import Link from 'next/link'
import Layout from '@/components/Layout'
import { getConditions, getHubPhotos, getSpecies, type PhotoCredit } from '@/lib/animal-health'
import { LightTheme, PageHero, Row } from '../shared'
import styles from '../signs.module.css'

export const metadata: Metadata = {
  title: 'Photo Credits — Spot the Signs | Agrikima',
  description: 'Who took the photos in the Spot the Signs animal health library, and the licences they are used under.',
}

export default function PhotoCredits() {
  // One row per photo: hub covers, then each condition's main photo and its gallery.
  const rows: { key: string; label: string; href: string; credit: PhotoCredit }[] = [
    ...getHubPhotos().map((p) => ({ key: p.src, label: `Spot the Signs cover: ${p.caption}`, href: '/animal-health-signs', credit: p })),
  ]
  for (const c of getConditions()) {
    const label = `${getSpecies(c.species)?.label}: ${c.name}`
    if (c.credit) rows.push({ key: c.image, label, href: c.href, credit: c.credit })
    c.gallery.forEach((g) => rows.push({ key: g.src, label: `${label} — ${g.caption}`, href: c.href, credit: g }))
  }
  return (
    <Layout>
      <LightTheme />
      <PageHero light>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/animal-health-signs">Spot the Signs</Link>
        </nav>
        <h1 className={styles.heroTitle}>Photo credits</h1>
        <p className={styles.heroDesc}>
          Real photos in this library come from Wikimedia Commons and are used under the licence shown for each one.
          They have been resized and cropped to fit. Photos not listed here are illustrations made for Agrikima.
        </p>
      </PageHero>
      <section style={{ padding: '24px 0 72px' }}>
        <Row>
          <div style={{ overflowX: 'auto' }}>
            <table className={styles.creditTable}>
              <thead>
                <tr>
                  <th>Photo</th>
                  <th>Photo by</th>
                  <th>Licence</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.key}>
                    <td>
                      <Link href={r.href}>{r.label}</Link>
                    </td>
                    <td>
                      <a href={r.credit.source} target="_blank" rel="noopener noreferrer">
                        {r.credit.author}
                      </a>
                    </td>
                    <td>
                      {r.credit.licenseUrl ? (
                        <a href={r.credit.licenseUrl} target="_blank" rel="noopener noreferrer license">
                          {r.credit.license}
                        </a>
                      ) : (
                        r.credit.license
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Row>
      </section>
    </Layout>
  )
}
