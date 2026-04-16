import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { signOut } from "@/auth";
import { Shield, Users, TrendingUp, Activity, LogOut, Bell, Settings } from "lucide-react";

export default async function AdminDashboard() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") redirect("/login");

  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      {/* Navbar */}
      <nav style={{
        padding: "0 32px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,13,26,0.8)",
        backdropFilter: "blur(20px)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "linear-gradient(135deg,#f43f5e,#f97316)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Shield size={16} color="white" />
          </div>
          <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: "18px" }}>Admin Portal</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img
            src={session.user.image ?? `https://ui-avatars.com/api/?name=${encodeURIComponent(session.user.name ?? "A")}&background=f43f5e&color=fff`}
            alt="Avatar"
            style={{ width: "36px", height: "36px", borderRadius: "50%", border: "2px solid rgba(244,63,94,0.4)" }}
          />
          <span style={{ fontSize: "14px", color: "#94a3b8" }}>{session.user.name}</span>
          <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}>
            <button type="submit" style={{ background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.2)", borderRadius: "8px", padding: "8px", cursor: "pointer", color: "#f43f5e", display: "flex", alignItems: "center" }}>
              <LogOut size={15} />
            </button>
          </form>
        </div>
      </nav>

      <div style={{ padding: "40px 32px" }}>
        <div style={{ marginBottom: "32px" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.2)", borderRadius: "100px", padding: "4px 12px", fontSize: "12px", color: "#f87171", fontWeight: 600, marginBottom: "12px" }}>
            <Shield size={11} /> ADMINISTRATOR
          </span>
          <h1 style={{ fontFamily: "'Outfit',sans-serif", fontSize: "32px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Welcome back, {session.user.name?.split(" ")[0]} 👋
          </h1>
          <p style={{ color: "#64748b", fontSize: "15px", marginTop: "6px" }}>Here&apos;s your gym overview for today</p>
        </div>

        {/* Stats Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "16px", marginBottom: "32px" }}>
          {[
            { label: "Total Members", value: "1,247", change: "+12%", icon: Users, color: "#10b981" },
            { label: "Active Trainers", value: "28", change: "+3", icon: Activity, color: "#8b5cf6" },
            { label: "Revenue (Month)", value: "₹4.2L", change: "+8%", icon: TrendingUp, color: "#06b6d4" },
            { label: "Alerts", value: "5", change: "pending", icon: Bell, color: "#f43f5e" },
          ].map((stat) => (
            <div key={stat.label} style={{
              background: "rgba(15,18,35,0.8)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "16px",
              padding: "24px",
              backdropFilter: "blur(12px)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ fontSize: "13px", color: "#64748b" }}>{stat.label}</span>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: `rgba(${stat.color === "#10b981" ? "16,185,129" : stat.color === "#8b5cf6" ? "139,92,246" : stat.color === "#06b6d4" ? "6,182,212" : "244,63,94"},0.15)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <stat.icon size={16} color={stat.color} />
                </div>
              </div>
              <div style={{ fontSize: "28px", fontWeight: 700, fontFamily: "'Outfit',sans-serif" }}>{stat.value}</div>
              <div style={{ fontSize: "12px", color: "#10b981", marginTop: "4px" }}>{stat.change} this month</div>
            </div>
          ))}
        </div>

        <div style={{ background: "rgba(15,18,35,0.6)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "16px", padding: "24px" }}>
          <h2 style={{ fontFamily: "'Outfit',sans-serif", fontSize: "18px", fontWeight: 600, marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <Settings size={18} color="#8b5cf6" /> Quick Actions
          </h2>
          <p style={{ color: "#475569", fontSize: "14px" }}>Admin dashboard content will be populated here. Manage members, trainers, finances, and gym settings.</p>
        </div>
      </div>
    </div>
  );
}
