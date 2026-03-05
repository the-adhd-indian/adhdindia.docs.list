export function UnderConstruction({ pageName }) {
  return (
    <main style={{ 
      minHeight: 'calc(100vh - 140px)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: 'var(--space-8)'
    }}>
      <div className="container text-center">
        <div style={{ fontSize: '80px', marginBottom: 'var(--space-4)' }}>🚧</div>
        <h1 style={{ marginBottom: 'var(--space-4)' }}>Under Construction</h1>
        <p style={{ fontSize: 'var(--text-xl)', color: 'var(--text-secondary)', marginBottom: 'var(--space-2)' }}>
          {pageName} is coming soon!
        </p>
        <p style={{ color: 'var(--text-tertiary)' }}>
          We're working hard to bring you something amazing. Stay tuned! 🎉
        </p>
      </div>
    </main>
  );
}
