const icons = {
  mail: 'M4 6 H20 V18 H4 Z M4 6 L12 13 L20 6',
  phone: 'M7 4 H10 L11.5 8 L9.5 9.5 C10.3 11.6 12.4 13.7 14.5 14.5 L16 12.5 L20 14 V17 C20 18.1 19.1 19 18 19 C11.9 19 5 12.1 5 6 C5 4.9 5.9 4 7 4 Z',
  github: 'M9 19 C4 20.5 4 16.5 2 16 M16 22 V18.4 C16 17.3 15.6 16.6 15.1 16.2 C18.1 15.9 21 14.8 21 9.9 C21 8.6 20.5 7.5 19.7 6.6 C19.8 6.3 20.3 5 19.6 3.2 C19.6 3.2 18.5 2.9 16.1 4.5 C15.1 4.2 14 4.1 13 4.1 C12 4.1 10.9 4.2 9.9 4.5 C7.5 2.9 6.4 3.2 6.4 3.2 C5.7 5 6.2 6.3 6.3 6.6 C5.5 7.5 5 8.6 5 9.9 C5 14.8 7.9 15.9 10.9 16.2 C10.4 16.6 10 17.3 10 18.3 V22',
  linkedin: 'M4 4 H20 V20 H4 Z M8 10 V17 M8 7.3 V7.4 M12.5 17 V13 C12.5 11.5 13.3 10.5 14.5 10.5 C15.6 10.5 16.5 11.4 16.5 13 V17'
}

export default function ContactIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true">
      <path d={icons[name]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
