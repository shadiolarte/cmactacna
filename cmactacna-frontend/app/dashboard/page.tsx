"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface User {
  id: string;
  email: string;
  name: string;
}

interface Cuenta {
  id: string;
  tipo: string;
  numero_cuenta: string;
  saldo: number;
  moneda: string;
}

interface CuentaAhorro {
  id: string;
  saldo: number;
  meta_ahorro: number;
  tasa_interes: number;
  fecha_apertura: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [cuentasAhorro, setCuentasAhorro] = useState<CuentaAhorro[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const response = await fetch(`http://localhost:8000/api/user/dashboard?token=${token}`);
        if (!response.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        const data = await response.json();
        setUser(data.user);
        setCuentas(data.cuentas || []);
        setCuentasAhorro(data.cuentas_ahorro || []);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        localStorage.removeItem("token");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [router]);

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <h2>Cargando...</h2>
      </div>
    );
  }

  return (
    <div className="dashboard-container" style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px", paddingBottom: "20px", borderBottom: "1px solid #eee" }}>
        <div className="logo">
          <Image src="/logo.svg" alt="Caja Tacna" width={160} height={50} priority />
        </div>
        <div>
          <button 
            onClick={() => {
              localStorage.removeItem("token");
              router.push("/login");
            }}
            style={{ padding: "8px 16px", backgroundColor: "#d3222a", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      <main>
        <h1 style={{ fontSize: "28px", color: "#333", marginBottom: "10px" }}>
          ¡Hola, {user?.name}!
        </h1>
        <p style={{ color: "#666", marginBottom: "40px" }}>Bienvenido a tu Banca por Internet</p>

        <h2 style={{ fontSize: "22px", color: "#0070c0", marginBottom: "20px", borderBottom: "2px solid #0070c0", display: "inline-block" }}>
          Mis Productos
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "20px", marginTop: "20px" }}>
          {/* Cuentas Regulares */}
          {cuentas.map((cuenta) => (
            <div key={cuenta.id} style={{ border: "1px solid #e0e0e0", borderRadius: "8px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", backgroundColor: "white" }}>
              <h3 style={{ fontSize: "18px", color: "#333", textTransform: "capitalize", marginBottom: "8px" }}>
                Cuenta {cuenta.tipo}
              </h3>
              <p style={{ color: "#666", fontFamily: "monospace", fontSize: "14px", marginBottom: "20px" }}>
                {cuenta.numero_cuenta}
              </p>
              <div style={{ marginTop: "10px" }}>
                <p style={{ fontSize: "12px", color: "#888", textTransform: "uppercase" }}>Saldo Disponible</p>
                <p style={{ fontSize: "28px", fontWeight: "bold", color: "#222" }}>
                  {cuenta.moneda === "PEN" ? "S/ " : "$ "}
                  {Number(cuenta.saldo).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          ))}

          {/* Cuentas de Ahorro */}
          {cuentasAhorro.map((ahorro) => (
            <div key={ahorro.id} style={{ border: "1px solid #e0e0e0", borderRadius: "8px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", backgroundColor: "#f0f8ff" }}>
              <h3 style={{ fontSize: "18px", color: "#0070c0", marginBottom: "8px" }}>
                Ahorro Meta
              </h3>
              <div style={{ marginTop: "10px", marginBottom: "20px" }}>
                <p style={{ fontSize: "12px", color: "#888", textTransform: "uppercase" }}>Saldo Acumulado</p>
                <p style={{ fontSize: "28px", fontWeight: "bold", color: "#0070c0" }}>
                  S/ {Number(ahorro.saldo).toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#555" }}>
                <span>Meta: S/ {Number(ahorro.meta_ahorro).toLocaleString('es-PE', { minimumFractionDigits: 2 })}</span>
                <span>Tasa: {ahorro.tasa_interes}%</span>
              </div>
              <div style={{ width: "100%", backgroundColor: "#e0e0e0", height: "8px", borderRadius: "4px", marginTop: "10px", overflow: "hidden" }}>
                <div style={{ width: `${Math.min(100, (ahorro.saldo / ahorro.meta_ahorro) * 100)}%`, backgroundColor: "#4caf50", height: "100%" }}></div>
              </div>
            </div>
          ))}

          {cuentas.length === 0 && cuentasAhorro.length === 0 && (
            <div style={{ padding: "30px", backgroundColor: "#f9f9f9", borderRadius: "8px", color: "#666", gridColumn: "1 / -1" }}>
              No tienes productos registrados en este momento.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
