import Link from 'next/link'
import { Button } from '@components/ui/button'
import { PLANS, PLAN_ROWS } from '@/content/pricing'
import styles from './Pricing.module.scss'

// Three plans side by side on wide screens; one card per plan on phones.
export default function PricingTable() {
  return (
    <>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <caption className={styles.caption}>Saple plans. Prices in INR a month, plus GST.</caption>
          <thead>
            <tr>
              <td />
              {PLANS.map(p => (
                <th key={p.name} scope="col">
                  <span className={styles.planName}>{p.name}</span>
                  <span className={styles.planPrice}>{p.price}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PLAN_ROWS.map(row => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((v, i) => <td key={PLANS[i].name}>{v}</td>)}
              </tr>
            ))}
            <tr>
              <td />
              {PLANS.map(p => (
                <td key={p.name}>
                  <Button asChild size="lg" className="w-full rounded-full bg-[#3719CA] font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#4A2EE0]">
                    <Link href={p.cta.href}>{p.cta.label}</Link>
                  </Button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className={styles.cards}>
        {PLANS.map((p, i) => (
          <div key={p.name} className={styles.card}>
            <span className={styles.planName}>{p.name}</span>
            <span className={styles.planPrice}>{p.price}</span>
            <dl className={styles.cardList}>
              {PLAN_ROWS.map(row => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.values[i]}</dd>
                </div>
              ))}
            </dl>
            <Button asChild size="lg" className="w-full rounded-full bg-[#3719CA] font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#4A2EE0]">
              <Link href={p.cta.href}>{p.cta.label}</Link>
            </Button>
          </div>
        ))}
      </div>
    </>
  )
}
