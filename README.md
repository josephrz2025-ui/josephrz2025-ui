<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Portafolio & Perfil GitHub | Full Stack & Ciberseguridad</title>
  <style>
    :root {
      --bg: #0d1117;
      --surface: #161b22;
      --border: #30363d;
      --text: #e6edf3;
      --muted: #8b949e;
      --accent: #2ea043;
      --accent-blue: #58a6ff;
      --accent-purple: #a371f7;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.6;
      padding: 2rem 1rem;
    }

    .container {
      max-width: 960px;
      margin: 0 auto;
    }

    /* Header / Perfil */
    header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1.5rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 2rem;
      margin-bottom: 1.5rem;
    }

    .avatar {
      width: 96px;
      height: 96px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple));
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      font-weight: bold;
      color: #fff;
      flex-shrink: 0;
    }

    .profile-info h1 {
      font-size: 1.75rem;
      margin-bottom: 0.25rem;
    }

    .profile-info .handle {
      color: var(--muted);
      font-size: 1rem;
      margin-bottom: 0.75rem;
      display: block;
    }

    .profile-info p {
      color: var(--text);
      max-width: 600px;
      font-size: 0.95rem;
    }

    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      margin-top: 0.75rem;
      padding: 0.25rem 0.75rem;
      background: rgba(46, 160, 67, 0.15);
      border: 1px solid var(--accent);
      color: #56d364;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 500;
    }

    /* Secciones */
    section {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.5rem 2rem;
      margin-bottom: 1.5rem;
    }

    section h2 {
      font-size: 1.2rem;
      margin-bottom: 1rem;
      padding-bottom: 0.5rem;
      border-bottom: 1px solid var(--border);
      color: var(--accent-blue);
    }

    /* Stack / Etiquetas */
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .tag {
      background: var(--bg);
      border: 1px solid var(--border);
      padding: 0.35rem 0.75rem;
      border-radius: 6px;
      font-size: 0.85rem;
      color: var(--text);
    }

    .tag.sec {
      border-color: var(--accent-purple);
      color: #d2a8ff;
    }

    /* Grid de Proyectos */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1rem;
    }

    .project-card {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: border-color 0.2s;
    }

    .project-card:hover {
      border-color: var(--accent-blue);
    }

    .project-card h3 {
      font-size: 1.05rem;
      margin-bottom: 0.5rem;
      color: var(--accent-blue);
    }

    .project-card p {
      font-size: 0.88rem;
      color: var(--muted);
      margin-bottom: 1rem;
    }

    .project-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.8rem;
      color: var(--muted);
    }

    .project-meta a {
      color: var(--accent-blue);
      text-decoration: none;
      font-weight: 500;
    }

    .project-meta a:hover {
      text-decoration: underline;
    }

    /* Botones / Contacto */
    .links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .btn {
      display: inline-block;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      border: 1px solid var(--border);
      color: var(--text);
      background: var(--bg);
      transition: background 0.2s, border-color 0.2s;
    }

    .btn:hover {
      background: #21262d;
      border-color: var(--muted);
    }

    .btn.primary {
      background: var(--accent);
      border-color: var(--accent);
      color: #fff;
    }

    .btn.primary:hover {
      background: #3fb950;
    }

    footer {
      text-align: center;
      color: var(--muted);
      font-size: 0.82rem;
      margin-top: 2rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- HEADER / PERFIL -->
    <header>
      <div class="avatar">JR</div>
      <div class="profile-info">
        <h1>Tu Nombre o Marca</h1>
        <span class="handle">@tu_usuario · Full Stack Developer & Ciberseguridad</span>
        <p>
          Desarrollo aplicaciones web y de escritorio enfocadas en rendimiento, código limpio y seguridad desde el diseño. Construyendo el camino hacia soluciones tecnológicas propias.
        </p>
        <span class="status-badge">● Disponible para proyectos y colaboraciones</span>
      </div>
    </header>

    <!-- STACK TÉCNICO -->
    <section>
      <h2>Stack & Enfoque</h2>
      <div class="tags">
        <span class="tag">HTML5 / CSS3</span>
        <span class="tag">JavaScript (ES6+)</span>
        <span class="tag">Node.js</span>
        <span class="tag">Electron</span>
        <span class="tag">SQLite</span>
        <span class="tag">Free Pascal</span>
        <span class="tag">Git & GitHub</span>
        <span class="tag sec">Linux (Kali)</span>
        <span class="tag sec">Seguridad de Redes</span>
        <span class="tag sec">Hardening & Auditoría</span>
      </div>
    </section>

    <!-- PROYECTOS DESTACADOS -->
    <section>
      <h2>Proyectos Destacados</h2>
      <div class="projects-grid">
        <article class="project-card">
          <div>
            <h3>Sistema de Registro de Multas</h3>
            <p>
              Aplicación de escritorio construida con Electron, JavaScript y SQLite para gestión administrativa, adjunto de comprobantes y reportes mensuales.
            </p>
          </div>
          <div class="project-meta">
            <span>Electron · SQLite</span>
            <a href="https://github.com/tu_usuario" target="_blank">Ver código →</a>
          </div>
        </article>

        <article class="project-card">
          <div>
            <h3>Pulso — Gestor de Rutinas</h3>
            <p>
              Aplicación web ligera para organización diaria y seguimiento de horarios usando HTML, CSS, JavaScript y almacenamiento estructurado en JSON.
            </p>
          </div>
          <div class="project-meta">
            <span>HTML · JS · JSON</span>
            <a href="https://github.com/tu_usuario" target="_blank">Ver código →</a>
          </div>
        </article>

        <article class="project-card">
          <div>
            <h3>Guía de Prevención Digital</h3>
            <p>
              Iniciativa enfocada en educar a usuarios sobre estafas virtuales comunes, buenas prácticas de seguridad y protección de cuentas.
            </p>
          </div>
          <div class="project-meta">
            <span>Ciberseguridad · Web</span>
            <a href="https://github.com/tu_usuario" target="_blank">Ver código →</a>
          </div>
        </article>
      </div>
    </section>

    <!-- CONTACTO / REDES -->
    <section>
      <h2>Conecta conmigo</h2>
      <div class="links">
        <a href="https://github.com/tu_usuario" class="btn primary" target="_blank">GitHub</a>
        <a href="https://linkedin.com/in/tu_usuario" class="btn" target="_blank">LinkedIn</a>
        <a href="https://x.com/tu_usuario" class="btn" target="_blank">X / Twitter</a>
        <a href="mailto:tu_correo@ejemplo.com" class="btn">Correo</a>
      </div>
    </section>

    <footer>
      <p>© 2026 Tu Nombre o Marca · Publicado en GitHub Pages</p>
    </footer>
  </div>
</body>
</html>
