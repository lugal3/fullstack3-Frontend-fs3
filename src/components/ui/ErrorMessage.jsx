export function ErrorMessage({ mensaje }) {
  return (
    <div style={{
      background: '#fef2f2',
      border: '1px solid #fecaca',
      borderRadius: '8px',
      padding: '1.5rem',
      textAlign: 'center',
      color: '#dc2626',
      margin: '1rem 0'
    }}>
      <p>⚠️ {mensaje}</p>
    </div>
  );
}
