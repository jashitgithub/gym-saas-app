import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { signOut } from "@/auth";
import { Dumbbell, Users, Calendar, Star, LogOut, Activity } from "lucide-react";

export default async function TrainerDashboard() {
  const session = await auth();
  if (!session?.user || (session.user.role !== "TRAINER" && session.user.role !== "ADMIN")) {
    redirect("/login");
  }

  return (
    <div style={{ minHeight: "100vh", background: "#05070f", color: "#f8fafc", fontFamily: "'Inter', sans-serif" }}>
      <nav style={{ padding: "0 32px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(10,13,26,0.8)", backdropFilter: "blur(20px)", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "linear-gradient(135deg,#8b5cf6,#06b6d4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Dumbbell size={16} color="white" />
          </div>
          <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: "18px" }}>Trainer Studio</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img src={session.user.image ?? `https://ui-avatars.com/api/?name=${encodeURIComponent(session.user.name ?? "T")}&background=8b5cf6&color=fff`} alt="Avatar" style={{ width: "36px", height: "36px", borderRadius: "50%", border: "2px solid rgba(139,92,246,0.4)" }} />
          <span style={{ fontSize: "14px", color: "#94a3b8" }}>{session.user.name}</span>
          <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}>
            <button type="submit" style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: "8px", padding: "8px", cursor: "pointer", color: "#8b5cf6", display: "flex" }}>
              <LogOut size={15} />
            </button>
          </form>
        </div>
      </nav>
      <div style={{ padding: "40px 32px" }}>
        <div style={{ marginBottom: "32px" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: "100px", padding: "4px 12px", fontSize: "12px", color: "#a78bfa", fontWeight: 600, marginBottom: "12px" }}>
            <Dumbbell size={11} /> TRAINER
          </span>
          <h1 style={{ fontFamily: "'Outfit',sans-serif", fontSize: "32px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Hey {session.user.name?.split(" ")[0]}, ready to train? 💪
          </h1>
          <p style={{ color: "#64748b", fontSize: "15px", marginTop: "6px" }}>You have 8 sessions scheduled today</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "16px" }}>
          {[
            { label: "My Members", value: "34", icon: Users, color: "#10b981" },
            { label: "Sessions Today", value: "8", icon: Calendar, color: "#8b5cf6" },
            { label: "Avg Rating", value: "4.9★", icon: Star, color: "#f59e0b" },
            { label: "Active Plans", value: "12", icon: Activity, color: "#06b6d4" },
          ].map((stat) => (
            <div key={stat.label} style={{ background: "rgba(15,18,35,0.8)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "16px", padding: "24px", backdropFilter: "blur(12px)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ fontSize: "13px", color: "#64748b" }}>{stat.label}</span>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "rgba(139,92,246,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <stat.icon size={16} color={stat.color} />
                </div>
              </div>
              <div style={{ fontSize: "28px", fontWeight: 700, fontFamily: "'Outfit',sans-serif" }}>{stat.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
