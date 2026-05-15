export function Spinner({ mensaje = 'Cargando...' }) {
  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <div style={{
        width: '40px', height: '40px',
        border: '4px solid #e2e8f0',
        borderTop: '4px solid #3b82f6',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
        margin: '0 auto'
      }} />
      <p style={{ color: '#64748b', marginTop: '1rem' }}>{mensaje}</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
