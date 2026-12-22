export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f4f7f8",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        background: "white",
        padding: "50px",
        borderRadius: "16px",
        textAlign: "center",
        boxShadow: "0 10px 40px rgba(0,0,0,0.08)"
      }}>
        <h1 style={{color: "#087f72", fontSize: "32px"}}>
          NYAKABUNGO HEALTH CENTER
        </h1>

        <h2 style={{marginTop: "20px"}}>
          Health Center Management System
        </h2>

        <p style={{marginTop: "12px", color: "#64748b"}}>
          Welcome to HCMIS.
        </p>
      </div>
    </main>
  );
}
