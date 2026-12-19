export default function Home() {
  const style = {
    main: {
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      margin: 0, background: '#0a0a0a', color: '#f5f5f5',
      fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      textAlign: 'center',
    },
    wrap: { padding: '2rem' },
    h1: { fontSize: 'clamp(2rem, 6vw, 3.5rem)', letterSpacing: '0.02em', margin: '0 0 0.75rem', fontWeight: 600 },
    bar: { width: 64, height: 3, background: '#f5f5f5', margin: '1.5rem auto', borderRadius: 2, opacity: 0.35 },
    p: { color: '#a3a3a3', fontSize: '1.05rem', margin: 0 },
  };
  return (
    <main style={style.main}>
      <div style={style.wrap}>
        <h1 style={style.h1}>Konsulting</h1>
        <div style={style.bar} />
        <p style={style.p}>Site en préparation — Coming soon</p>
      </div>
    </main>
  );
}
