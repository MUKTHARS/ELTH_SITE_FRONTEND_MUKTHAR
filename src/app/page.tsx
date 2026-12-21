import HaloMotion from '@components/halo/HaloMotion'
import {
  HaloHero, HaloDusk, HaloProducts, HaloOffer, HaloStories, HaloWhy, HaloTrust, HaloCta,
} from '@components/halo/sections'

// Home: the Halo-theme design (design-samples/Saple-website-design-direction.pdf).
// Copy lives in src/content/halo.ts. The previous enterprise homepage is kept
// in src/components/enterprise.
export default function HomePage() {
  return (
    <>
      <HaloMotion />
      <HaloHero />
      <HaloDusk />
      <HaloProducts />
      <HaloOffer />
      <HaloStories />
      <HaloWhy />
      <HaloTrust />
      <HaloCta />
    </>
  )
}
