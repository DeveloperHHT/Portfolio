import type { SVGProps } from 'react'
import type { Job, PrivateProject } from '../../content/types'

type IconProps = SVGProps<SVGSVGElement>

function Base(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  )
}

export function CheckIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Base>
  )
}

function BriefcaseIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2.4" />
      <path d="M9 7.5V6a1.8 1.8 0 0 1 1.8-1.8h2.4A1.8 1.8 0 0 1 15 6v1.5M3.5 13h17" />
    </Base>
  )
}

function SproutIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 20.5v-9" />
      <path d="M12 11.5C12 8 9.6 5.5 5.5 5.5c0 4 2.4 6 6.5 6Z" />
      <path d="M12 14c0-3 2.2-5 6.5-5 0 3.4-2.4 5-6.5 5Z" />
    </Base>
  )
}

function CompassIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.6 8.4-2 5.2-5.2 2 2-5.2 5.2-2Z" />
    </Base>
  )
}

export function JobKindIcon({ kind, ...props }: { kind: Job['kind'] } & IconProps) {
  if (kind === 'intern') return <SproutIcon {...props} />
  if (kind === 'freelance') return <CompassIcon {...props} />
  return <BriefcaseIcon {...props} />
}

export function WorkIcon({ name, ...props }: { name: PrivateProject['icon'] } & IconProps) {
  switch (name) {
    case 'chat':
      return (
        <Base {...props}>
          <path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16.5h-7l-4.5 3.5v-3.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5Z" />
          <path d="M8 10h8M8 13h5" />
        </Base>
      )
    case 'sparkles':
      return (
        <Base {...props}>
          <path d="M11 4.5 12.8 9.2 17.5 11 12.8 12.8 11 17.5 9.2 12.8 4.5 11 9.2 9.2 11 4.5Z" />
          <path d="M18 3.5v3M16.5 5h3M18.5 16.5v3M17 18h3" />
        </Base>
      )
    case 'devices':
      return (
        <Base {...props}>
          <rect x="3.5" y="5" width="12.5" height="9" rx="1.8" />
          <path d="M7 18.5h5.5M9.75 14v4.5" />
          <rect x="17.5" y="9" width="3.5" height="9.5" rx="1.2" />
        </Base>
      )
    case 'workflow':
      return (
        <Base {...props}>
          <rect x="3.5" y="4" width="6" height="5" rx="1.4" />
          <rect x="14.5" y="4" width="6" height="5" rx="1.4" />
          <rect x="9" y="15" width="6" height="5" rx="1.4" />
          <path d="M9.5 6.5h5M6.5 9v2.5h11V9M12 11.5V15" />
        </Base>
      )
  }
}
