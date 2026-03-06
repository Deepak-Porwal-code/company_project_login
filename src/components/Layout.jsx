function Layout({ children }) {
  return (
    <div className="app-shell">
      <main className="app-main">
        <div className="mobile-frame">
          <div className="mobile-frame__content">{children}</div>
        </div>
      </main>
    </div>
  );
}

export default Layout;
