// Small tag that says which Kensa module does each of the six steps (Inicio and Funciones).
const STEP_MODULE = {
  Recibe: 'Kensa Responde',
  Agenda: 'Kensa Agenda',
  Prepara: 'Kensa Formatos',
  Llena: 'Kensa Formatos',
  'Firma y sella': 'Kensa Expedientes',
  Recupera: 'Kensa Agenda',
};

export default function StepModule({ step }) {
  const name = STEP_MODULE[step];
  if (!name) return null;
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '3px 10px',
        borderRadius: '999px',
        fontSize: '12px',
        lineHeight: '18px',
        fontWeight: 500,
        letterSpacing: '0',
        whiteSpace: 'nowrap',
        background: '#EAF2F6',
        color: '#18648A',
      }}
    >
      {name}
    </span>
  );
}
