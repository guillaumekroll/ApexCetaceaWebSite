// Icônes au trait (remplacent les emojis, dont le rendu change selon le téléphone).
const PATHS = {
  // Jumelles — expéditions d'observation
  observation: (
    <>
      <circle cx="6.5" cy="16" r="4" />
      <circle cx="17.5" cy="16" r="4" />
      <path d="M10.5 16h3M2.7 14.7 5 6.5A1.5 1.5 0 0 1 6.5 5.4h1A1.5 1.5 0 0 1 9 6.9V13M21.3 14.7 19 6.5a1.5 1.5 0 0 0-1.5-1.1h-1A1.5 1.5 0 0 0 15 6.9V13M9 9h6" />
    </>
  ),
  // Microscope — recherche
  research: (
    <path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2ZM12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
  ),
  // Bouée — sauvetage
  rescue: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="4" />
      <path d="m4.93 4.93 4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24" />
    </>
  ),
  // Livre ouvert — sensibilisation
  education: (
    <path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3Z" />
  ),
  pin: (
    <>
      <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  gift: (
    <path d="M3 8h18v4H3ZM12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" />
  ),
};

export default function Icon({ name, size = 24, style }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" style={{ flexShrink: 0, ...style }}
    >
      {PATHS[name]}
    </svg>
  );
}
