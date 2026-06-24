const paths = {
  mother: <><path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11Z" /><path d="M12 11v5m-2.5-2.5h5" /></>,
  baby: <><circle cx="12" cy="8" r="4" /><path d="M6.5 21c.8-5 2.4-7 5.5-7s4.7 2 5.5 7M8.5 8C7 7.5 6 6.5 5.5 5M15.5 8c1.5-.5 2.5-1.5 3-3" /></>,
  nurse: <><path d="M8 3h8v5a4 4 0 0 1-8 0V3Z" /><path d="M10 5h4M12 3v4M5 21v-3a7 7 0 0 1 14 0v3" /></>,
  doctor: <><circle cx="12" cy="7" r="4" /><path d="M5 21v-3a7 7 0 0 1 14 0v3M8.5 14.5 12 19l3.5-4.5M18 7h3m-1.5-1.5v3" /></>,
  lab: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 18l-5-9V3" /><path d="M7.5 16h9" /></>,
  elder: <><circle cx="9" cy="5" r="2" /><path d="m9 7-1 6 3 2v6M8 13l-3 4M14 9h3l2 3v9M17 12l-3 4" /></>,
  physio: <><circle cx="8" cy="5" r="2" /><path d="m8 7 2 5 4 2M10 12l-4 3-1 6M14 14l4-2 2 3M12 8l4-3" /></>,
  shield: <><path d="M12 3 4.5 6v5c0 5 3.2 8.4 7.5 10 4.3-1.6 7.5-5 7.5-10V6L12 3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v11h14V10M9 21v-7h6v7" /></>,
  phone: <path d="M6.5 3h3l1.5 5-2 1.5a15 15 0 0 0 5.5 5.5l1.5-2 5 1.5v3A3.5 3.5 0 0 1 17.5 21C9.5 20.5 3.5 14.5 3 6.5A3.5 3.5 0 0 1 6.5 3Z" />,
}

export default function MedicalIcon({ name, className = 'w-6 h-6' }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>{paths[name] || paths.shield}</svg>
}
