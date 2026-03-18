function IconBase({
  children,
  className = '',
  strokeWidth = 2,
  fill = 'none',
  ...props
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export function IconSparkles(props) {
  return (
    <IconBase {...props}>
      <path d="M12 2l1.5 6L20 10l-6.5 2L12 22l-1.5-10L4 10l6.5-2L12 2z" />
    </IconBase>
  )
}

export function IconShield(props) {
  return (
    <IconBase {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </IconBase>
  )
}

export function IconLeaf(props) {
  return (
    <IconBase {...props}>
      <path d="M21 3s-9 1-14 6S3 21 3 21s9-1 14-6 4-12 4-12z" />
      <path d="M9 15c0-2 2-4 6-6" />
    </IconBase>
  )
}

export function IconFlame(props) {
  return (
    <IconBase {...props}>
      <path d="M12 22s8-4 8-11c0-4-3-7-3-7s1 6-5 7c0-5-4-9-4-9S4 7 4 12c0 7 8 10 8 10z" />
    </IconBase>
  )
}

export function IconTruck(props) {
  return (
    <IconBase {...props}>
      <path d="M3 7h12v10H3z" />
      <path d="M15 11h4l2 2v4h-6v-6z" />
      <circle cx="7.5" cy="18" r="1.5" />
      <circle cx="18.5" cy="18" r="1.5" />
    </IconBase>
  )
}

export function IconHeart(props) {
  return (
    <IconBase {...props}>
      <path d="M20.8 4.6c-1.4-1.4-3.6-1.4-5 0l-.8.8-.8-.8c-1.4-1.4-3.6-1.4-5 0-1.4 1.4-1.4 3.6 0 5l.8.8L12 18l2.2-2.2.8-.8 3.8-3.8c1.4-1.4 1.4-3.6 0-5z" />
    </IconBase>
  )
}

export function IconStar(props) {
  return (
    <IconBase fill="currentColor" stroke="none" {...props}>
      <path d="M12 17.3l-6.18 3.7L7 14l-5-4.33 6.6-.57L12 2l3.4 6.1 6.6.57L17 14l1.18 7-6.18-3.7z" />
    </IconBase>
  )
}

export function IconSun(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </IconBase>
  )
}

export function IconMoon(props) {
  return (
    <IconBase {...props}>
      <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8z" />
    </IconBase>
  )
}

export function IconInstagram(props) {
  return (
    <IconBase {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <path d="M16 11.37a4 4 0 1 1-7.75 1.26 4 4 0 0 1 7.75-1.26z" />
      <path d="M17.5 6.5h.01" />
    </IconBase>
  )
}

export function IconFacebook(props) {
  return (
    <IconBase {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v9h4v-9h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </IconBase>
  )
}

export function IconTwitter(props) {
  return (
    <IconBase {...props}>
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 12 8v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
    </IconBase>
  )
}

export function IconMenu(props) {
  return (
    <IconBase {...props}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </IconBase>
  )
}

export function IconX(props) {
  return (
    <IconBase {...props}>
      <path d="M18 6L6 18M6 6l12 12" />
    </IconBase>
  )
}

export function IconChevronDown(props) {
  return (
    <IconBase {...props}>
      <path d="M6 9l6 6 6-6" />
    </IconBase>
  )
}

