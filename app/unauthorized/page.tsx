import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#05070f", color: "#f8fafc", fontFamily: "'Inter',sans-serif", textAlign: "center", padding: "24px" }}>
      <div>
        <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "rgba(244,63,94,0.1)", border: "2px solid rgba(244,63,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
          <ShieldAlert size={36} color="#f43f5e" />
        </div>
        <h1 style={{ fontFamily: "'Outfit',sans-serif", fontSize: "28px", fontWeight: 700, marginBottom: "8px" }}>Access Denied</h1>
        <p style={{ color: "#64748b", marginBottom: "24px", fontSize: "15px" }}>
          You don&apos;t have permission to view this page.
        </p>
        <Link href="/login" style={{ display: "inline-block", padding: "12px 24px", background: "linear-gradient(135deg,#8b5cf6,#06b6d4)", borderRadius: "10px", color: "white", textDecoration: "none", fontWeight: 600, fontSize: "14px" }}>
          Go to Login
        </Link>
      </div>
    </div>
  );
}
