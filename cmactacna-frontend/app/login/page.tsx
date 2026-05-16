"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [numeroTarjeta, setNumeroTarjeta] = useState("");
  const [dni, setDni] = useState("");
  const [clave, setClave] = useState("");
  const [tipoDocumento, setTipoDocumento] = useState("dni");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const router = useRouter();

  useEffect(() => {
    if (timeLeft <= 0) {
      // Intentar cerrar la ventana, como alternativa redirigir a inicio
      window.close();
      router.push("/");
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          email,
          numero_tarjeta: numeroTarjeta, 
          dni, 
          clave 
        }),
      });

      if (!response.ok) {
        throw new Error("Credenciales incorrectas");
      }

      const data = await response.json();
      localStorage.setItem("token", data.token);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Barra superior de Zona Segura */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', backgroundColor: '#ffffff', display: 'flex', justifyContent: 'center', padding: '12px 24px', zIndex: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', maxWidth: '1200px' }}>
          <div style={{ display: 'flex', alignItems: 'center', color: '#2e7d32', fontWeight: 'bold', fontSize: '16px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            Zona Segura
          </div>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: '15px', color: '#444' }}>
            <span>Esta ventana se cerrará en <strong style={{ fontSize: '18px', fontWeight: 'bold' }}>{timeLeft}</strong> segundos</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '8px' }}><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          </div>
        </div>
      </div>

      <div className="login-bg">
        <Image 
          src="/login-bg.png" 
          alt="Background" 
          layout="fill" 
          objectFit="cover" 
          quality={100} 
          priority 
          unoptimized
        />
      </div>
      
      <div className="login-card-wrapper">

        <div className="login-card">
          <div className="login-tabs">
            <button className="login-tab active">Personas</button>
            <button className="login-tab">Empresarial</button>
          </div>
          
          <div className="login-logo-container">
            <Image src="/logo.svg" alt="Caja Tacna" width={160} height={50} priority />
          </div>
          
          <h2 className="login-title">Te damos la bienvenida</h2>
          <p className="login-subtitle">
            ¿Eres nuevo? <Link href="#" className="login-link">Afíliate aquí.</Link>
          </p>
          
          <form className="login-form" onSubmit={handleLogin}>
            {error && (
              <div style={{ backgroundColor: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '4px', marginBottom: '15px', fontSize: '14px' }}>
                {error}
              </div>
            )}
            
            <div className="input-group">
              <input 
                type="email" 
                placeholder="Correo electrónico" 
                className="login-input" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Número de tarjeta" 
                className="login-input" 
                value={numeroTarjeta}
                onChange={(e) => setNumeroTarjeta(e.target.value)}
                maxLength={16}
                required
              />
              <button type="button" className="input-icon-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </button>
            </div>
            
            <div className="checkbox-group">
              <input type="checkbox" id="recordar-tarjeta" />
              <label htmlFor="recordar-tarjeta">Recordar tarjeta</label>
            </div>
            
            <div className="input-group combo-input">
              <div className="select-wrapper">
                <select 
                  className="login-select"
                  value={tipoDocumento}
                  onChange={(e) => setTipoDocumento(e.target.value)}
                >
                  <option value="dni">DNI</option>
                  <option value="ce">CE</option>
                </select>
                <span className="select-arrow">▼</span>
              </div>
              <input 
                type="text" 
                placeholder="Número de documento" 
                className="login-input with-select" 
                value={dni}
                onChange={(e) => setDni(e.target.value)}
                maxLength={12}
                required
              />
              <button type="button" className="input-icon-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </button>
            </div>
            
            <div className="checkbox-group">
              <input type="checkbox" id="recordar-documento" />
              <label htmlFor="recordar-documento">Recordar documento</label>
            </div>
            
            <div className="input-group" style={{ marginTop: '10px' }}>
              <input 
                type="password" 
                placeholder="Clave de 4 dígitos" 
                className="login-input" 
                value={clave}
                onChange={(e) => setClave(e.target.value)}
                maxLength={4}
                required
                style={{ letterSpacing: '4px', textAlign: 'center', fontSize: '20px' }}
              />
            </div>
            
            <button type="submit" className="login-submit-btn" disabled={loading}>
              {loading ? "Ingresando..." : "Ingresar"}
            </button>
          </form>
          
          <div className="login-footer">
            <button className="footer-action-btn">
              <span className="action-title" style={{color: "#d3222a"}}>Requerimientos</span>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#d3222a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><circle cx="12" cy="14" r="3"></circle><path d="M12 11v-1"></path><path d="M12 17v1"></path></svg>
            </button>
            <button className="footer-action-btn">
              <span className="action-title" style={{color: "#0070c0"}}>Libro de<br/>Reclamaciones</span>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
