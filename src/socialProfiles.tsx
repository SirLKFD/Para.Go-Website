import FacebookIcon from './components/FacebookIcon'

function LinkedInIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="4" cy="4" r="2" />
      <path d="M2 9h4v13H2zM10 9h4v1.8a4.6 4.6 0 0 1 3.8-2C21 8.8 22 11 22 14v8h-4v-7.4c0-1.6-.7-2.3-1.9-2.3S14 13.2 14 15v7h-4z" />
    </svg>
  )
}

export const socialProfiles = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61579400990238',
    Icon: FacebookIcon,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/para-go/',
    Icon: LinkedInIcon,
  },
]
