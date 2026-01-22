export default function XIcon({ size = 15, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-label="X"
      className={className}
    >
      <path d="M18.36 2H21L14.44 9.5L22.15 22H15.97L11.13 14.79L4.87 22H2.22L9.24 13.98L1.85 2H8.19L12.54 8.63L18.36 2Z" />
    </svg>
  )
}
