// Small "Nuevo" pill shown next to Kensa Contigo wherever the module is listed.
export default function NewBadge({ dark = false }) {
  return (
    <span
      style={{
        display: 'inline-block',
        marginLeft: '8px',
        padding: '1px 8px',
        borderRadius: '999px',
        fontSize: '11px',
        lineHeight: '18px',
        fontWeight: 600,
        letterSpacing: '0.01em',
        verticalAlign: '2px',
        whiteSpace: 'nowrap',
        background: dark ? '#E0987A' : '#FBE6DC',
        color: dark ? '#0E2A3B' : '#8A3E20',
      }}
    >
      Nuevo
    </span>
  );
}
