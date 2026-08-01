const paths = {
  Programming: 'M8 9 L4 13 L8 17 M16 9 L20 13 L16 17 M14 6 L10 20',
  Frontend: 'M4 6 H20 V18 H4 Z M4 10 H20 M8 14 H16',
  'Backend & Data': 'M5 6 C5 4.5 8 3.5 12 3.5 C16 3.5 19 4.5 19 6 V18 C19 19.5 16 20.5 12 20.5 C8 20.5 5 19.5 5 18 Z M5 6 C5 7.5 8 8.5 12 8.5 C16 8.5 19 7.5 19 6 M5 12 C5 13.5 8 14.5 12 14.5 C16 14.5 19 13.5 19 12',
  'Design & Tools': 'M12 3 L14.5 9 L21 9 L15.8 13 L17.8 20 L12 16 L6.2 20 L8.2 13 L3 9 L9.5 9 Z'
}

export default function CategoryIcon({ category }) {
  const d = paths[category] || paths.Programming
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
