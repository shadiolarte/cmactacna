import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d3222a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span>Encuéntranos</span>
          </div>
          <div className="top-bar-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d3222a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span>Central Telefónica: (052) 583658</span>
          </div>
          <Link href="#" className="btn-abre-cuenta">
            Abre tu cuenta aquí
          </Link>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <div className="logo-container">
            <Image src="/logo.svg" alt="Caja Tacna Logo" width={220} height={70} priority />
          </div>
          
          <div className="search-bar">
            <input type="text" placeholder="Buscar" />
          </div>

          <Link href="/login" className="btn-tu-caja">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            Tu Caja por Internet
          </Link>
        </div>
      </header>

      <nav className="navbar">
        <div className="container">
          <ul className="nav-list">
            <li className="nav-item active" style={{backgroundColor: "var(--dark-red)"}}>INICIO</li>
            <li className="nav-item">NOSOTROS</li>
            <li className="nav-item">
              CRÉDITOS
              <span className="dropdown-arrow">▼</span>
            </li>
            <li className="nav-item">
              AHORROS
              <span className="dropdown-arrow">▼</span>
            </li>
            <li className="nav-item">
              SERVICIOS
              <span className="dropdown-arrow">▼</span>
            </li>
            <li className="nav-item">
              CANALES DE ATENCIÓN
              <span className="dropdown-arrow">▼</span>
            </li>
            <li className="nav-item">
              NUESTRAS AGENCIAS
              <span className="dropdown-arrow">▼</span>
            </li>
            <li className="nav-item">CAMPAÑAS</li>
            <li className="nav-item">
              TRANSPARENCIA
              <span className="dropdown-arrow">▼</span>
            </li>
            <li className="nav-item">DATOS PERSONALES</li>
            <li className="nav-item">
              AVISOS
              <span className="dropdown-arrow">▼</span>
            </li>
          </ul>
        </div>
      </nav>

      <section className="hero">
        <button className="hero-arrow left">❮</button>
        <Image 
          src="/banner.png" 
          alt="Lo ÚNICO FRÍO que tiene mamá... está en la refri" 
          width={1200} 
          height={450} 
          className="hero-banner"
          unoptimized
        />
        <button className="hero-arrow right">❯</button>
      </section>

      <section className="bottom-section">
        <div className="container bottom-cards">
          <div className="card">
            <img src="https://picsum.photos/id/119/400/200" alt="Placeholder 1" />
          </div>
          <div className="card">
            <img src="https://picsum.photos/id/160/400/200" alt="Placeholder 2" />
          </div>
          <div className="card">
            <img src="https://picsum.photos/id/201/400/200" alt="Placeholder 3" />
          </div>
        </div>
      </section>
    </>
  );
}
