import { useState } from "react";

const initialServices = [
  { name: "Frontend Web", detail: "React application", status: "Running", port: "8080", icon: "◈" },
  { name: "API Service", detail: "Backend service", status: "Healthy", port: "5000", icon: "⌘" },
  { name: "Database", detail: "Data storage", status: "Healthy", port: "5432", icon: "▤" }
];

export default function App() {
  const [services, setServices] = useState(initialServices);
  const [deployments, setDeployments] = useState(12);
  const [notice, setNotice] = useState("");

  function simulateDeploy() {
    setDeployments((count) => count + 1);
    setServices((items) => items.map((item, index) =>
      index === 0 ? { ...item, status: "Running" } : item
    ));
    setNotice("Frontend deployment completed successfully.");
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">C</span><span>CloudLaunch</span></div>
        <p className="nav-label">WORKSPACE</p>
        <a className="nav-item active" href="#overview"><span>▦</span> Overview</a>
        <a className="nav-item" href="#services"><span>◈</span> Services</a>
        <a className="nav-item" href="#activity"><span>◷</span> Activity</a>
        <div className="sidebar-bottom">
          <div className="user-avatar">S</div>
          <div><strong>Student Workspace</strong><small>Free environment</small></div>
        </div>
      </aside>

      <section className="main-content" id="overview">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> Overview</div>
          <div className="topbar-right"><span className="live-dot"></span> All systems operational</div>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow">CLOUD INFRASTRUCTURE</p>
            <h1>Deployment overview</h1>
            <p className="subtitle">A simple view of your application environment and services.</p>
          </div>
          <button className="deploy-button" onClick={simulateDeploy}>＋ Simulate deployment</button>
        </section>

        {notice && <div className="notice" role="status">✓ {notice}</div>}

        <section className="stats-grid" aria-label="Deployment statistics">
          <article className="stat-card">
            <div className="stat-top"><span>Total deployments</span><span className="stat-icon purple">↗</span></div>
            <strong>{deployments}</strong><small className="positive">↑ Deployment activity</small>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>Active services</span><span className="stat-icon green">◈</span></div>
            <strong>{services.length}</strong><small>Across this environment</small>
          </article>
          <article className="stat-card">
            <div className="stat-top"><span>Environment health</span><span className="stat-icon blue">♥</span></div>
            <strong>100%</strong><small className="positive">All services healthy</small>
          </article>
        </section>

        <section className="panel" id="services">
          <div className="panel-heading">
            <div><h2>Running services</h2><p>Services currently available in your environment.</p></div>
            <span className="count-pill">{services.length} services</span>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <div className="service-row" key={service.name}>
                <div className="service-icon">{service.icon}</div>
                <div className="service-name"><strong>{service.name}</strong><small>{service.detail}</small></div>
                <div className="service-port">Port <b>{service.port}</b></div>
                <span className="status"><i></i>{service.status}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bottom-grid" id="activity">
          <article className="panel info-panel">
            <div className="panel-heading"><div><h2>Latest activity</h2><p>Recent workspace events.</p></div></div>
            <div className="activity-item"><span className="activity-check">✓</span><div><strong>Frontend service is ready</strong><small>Just now · Deployment environment</small></div></div>
            <div className="activity-item"><span className="activity-check">✓</span><div><strong>Container health check passed</strong><small>Today · Container runtime</small></div></div>
          </article>
          <article className="tip-card">
            <span className="tip-icon">✦</span>
            <p className="eyebrow">DOCKER READY</p>
            <h2>Built for your next deployment.</h2>
            <p>This React app can be packaged into a Docker image and published to Docker Hub.</p>
            <span className="tip-tag">React + Vite + Nginx</span>
          </article>
        </section>
        <footer>CloudLaunch demo application <span>·</span> Built for Cloud Computing / DevOps</footer>
      </section>
    </main>
  );
}