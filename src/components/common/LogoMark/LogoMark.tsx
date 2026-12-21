// Saple AI logo mark, traced from the saple.ai wordmark: an upper "‹" stroke
// (the top of the s) over the lower violet-blue "›" chevron. The mark only; the
// name is set as text beside it.
//
// tone="onDark" (default) draws the upper stroke light so it shows on the
// dark header and footer; tone="onLight" draws it in the brand charcoal.

interface LogoMarkProps {
  size?: number            // height in px; width follows the mark's ratio
  tone?: 'onDark' | 'onLight'
  className?: string
}

// Halo theme: periwinkle on the navy header and footer, violet on light.
const LOWER = { onDark: '#7C8CFF', onLight: '#3719CA' }
const UPPER = { onDark: '#FFFFFF', onLight: '#02021E' }

export default function LogoMark({ size = 28, tone = 'onDark', className }: LogoMarkProps) {
  return (
    <svg
      height={size}
      width={(size * 36) / 61}
      viewBox="0 0 36 61"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M35 1.5 4 15v7l31 13.5v-6L11 18.5 35 7.5z" fill={UPPER[tone]} />
      <path d="M1 23l31 14.5V45L1 59.5v-6.5L24 41.5 1 29.5z" fill={LOWER[tone]} />
    </svg>
  )
}
