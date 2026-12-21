import { IconCheck } from '@icons/index'
import type { ProductTag } from '@/content/products'
import { TextLink } from './blocks'
import styles from './Products.module.scss'

// Blocks for the two-product story (ElthDoc and MyElth, by Saple AI).
// Server components, no animation, matching the rest of src/components/site.

function Tag({ tag }: { tag: ProductTag }) {
  const tone =
    tag === 'ElthDoc' ? styles.tagDoc
    : tag === 'MyElth' ? styles.tagMy
    : tag === 'Saple AI' ? styles.tagSaple
    : styles.tagFlow
  return <span className={`${styles.tag} ${tone}`}>{tag}</span>
}

// ─── Two products around one record ─────────────────────────────────────────
interface Product {
  name: string
  audience: string
  line: string
  points: string[]
  link: { label: string; href: string }
}

interface ProductPairProps {
  products: Product[]
  flow: { centre: string; toPatient: string; toDoctor: string }
  by: string
}

function ProductCard({ p, variant }: { p: Product; variant: 'doc' | 'my' }) {
  return (
    <article className={`${styles.product} ${variant === 'doc' ? styles.productDoc : styles.productMy}`}>
      <span className={styles.audience}>{p.audience}</span>
      <h3 className={styles.productName}>{p.name}</h3>
      <p className={styles.productLine}>{p.line}</p>
      <ul className={styles.productPoints}>
        {p.points.map(pt => (
          <li key={pt}>
            <IconCheck size={16} strokeWidth={2} />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
      <div className={styles.productLink}><TextLink {...p.link} /></div>
    </article>
  )
}

export function ProductPair({ products, flow, by }: ProductPairProps) {
  const [doc, my] = products
  return (
    <div className={styles.pairWrap}>
      <div className={styles.pair}>
        <ProductCard p={doc} variant="doc" />

        <div className={styles.flow} aria-label={`${flow.centre}, shared by both products`}>
          <span className={styles.flowArrow}>
            {flow.toPatient} <b aria-hidden="true">→</b>
          </span>
          <span className={styles.flowCentre}>
            <i aria-hidden="true" />
            {flow.centre}
          </span>
          <span className={styles.flowArrow}>
            <b aria-hidden="true">←</b> {flow.toDoctor}
          </span>
        </div>

        <ProductCard p={my} variant="my" />
      </div>
      <p className={styles.by}>{by}</p>
    </div>
  )
}

// ─── Six pillars, each tagged with the product it belongs to ────────────────
export function Pillars({ items }: { items: { title: string; body: string; tag: ProductTag }[] }) {
  return (
    <ul className={styles.pillars}>
      {items.map((item, i) => (
        <li key={item.title} className={styles.pillar}>
          <div className={styles.pillarHead}>
            <span className={styles.pillarIndex} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <Tag tag={item.tag} />
          </div>
          <h3 className={styles.pillarTitle}>{item.title}</h3>
          <p className={styles.pillarBody}>{item.body}</p>
        </li>
      ))}
    </ul>
  )
}

// ─── One patient across both apps ───────────────────────────────────────────
export function Journey({ steps }: { steps: { when: string; title: string; body: string; tag: ProductTag }[] }) {
  return (
    <ol className={styles.journey}>
      {steps.map(s => (
        <li key={s.title} className={styles.journeyStep}>
          <span className={styles.journeyDot} aria-hidden="true" />
          <div className={styles.journeyMeta}>
            <span className={styles.journeyWhen}>{s.when}</span>
            <Tag tag={s.tag} />
          </div>
          <h3 className={styles.journeyTitle}>{s.title}</h3>
          <p className={styles.journeyBody}>{s.body}</p>
        </li>
      ))}
    </ol>
  )
}

// ─── Closing brand line ─────────────────────────────────────────────────────
export function ClosingLine({ line, by }: { line: string; by: string }) {
  return (
    <section className={styles.closing}>
      <div className={styles.closingInner}>
        <p className={styles.closingLine}>{line}</p>
        <p className={styles.closingBy}>{by}</p>
      </div>
    </section>
  )
}
