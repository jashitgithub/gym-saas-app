"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Eye, EyeOff, LogIn, Shield, Dumbbell, Users, ChevronDown } from "lucide-react";
import { loginSchema, type LoginInput } from "@/lib/validations/login";
import { getRoleDashboard } from "@/lib/utils";

const ROLES = [
  {
    value: "ADMIN",
    label: "Administrator",
    icon: Shield,
    description: "Full platform control",
    color: "#f43f5e",
  },
  {
    value: "TRAINER",
    label: "Trainer",
    icon: Dumbbell,
    description: "Manage members & workouts",
    color: "#8b5cf6",
  },
  {
    value: "MEMBER",
    label: "Member",
    icon: Users,
    description: "Access your fitness journey",
    color: "#10b981",
  },
] as const;

export default function LoginPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isGooglePending, setIsGooglePending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [selectedRole, setSelectedRole] = useState<"ADMIN" | "TRAINER" | "MEMBER">("MEMBER");
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { role: "MEMBER" },
  });

  const currentRole = ROLES.find((r) => r.value === selectedRole)!;

  const handleRoleSelect = (role: typeof selectedRole) => {
    setSelectedRole(role);
    setValue("role", role);
    setIsRoleDropdownOpen(false);
  };

  const onSubmit = (data: LoginInput) => {
    setServerError("");
    startTransition(async () => {
      try {
        const result = await signIn("credentials", {
          email: data.email,
          password: data.password,
          role: data.role,
          redirect: false,
        });

        if (result?.error) {
          setServerError(result.error === "CredentialsSignin"
            ? "Invalid email or password. Please try again."
            : result.error
          );
          return;
        }

        toast.success(`Welcome back! Redirecting to your ${currentRole.label} dashboard...`);
        router.push(getRoleDashboard(data.role));
        router.refresh();
      } catch {
        setServerError("Something went wrong. Please try again.");
      }
    });
  };

  const handleGoogleSignIn = async () => {
    setIsGooglePending(true);
    try {
      await signIn("google", {
        callbackUrl: getRoleDashboard(selectedRole),
      });
    } catch {
      toast.error("Google sign-in failed. Please try again.");
      setIsGooglePending(false);
    }
  };

  return (
    <div style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      {/* Animated Background */}
      <div className="auth-bg">
        <div className="auth-grid" />
      </div>

      {/* Logo + Branding */}
      <div
        className="animate-fade-up"
        style={{
          position: "absolute",
          top: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          zIndex: 10,
        }}
      >
        <div style={{
          width: "40px",
          height: "40px",
          borderRadius: "10px",
          background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 0 20px rgba(139,92,246,0.4)",
        }}>
          <Dumbbell size={20} color="white" />
        </div>
        <span style={{
          fontFamily: "'Outfit', sans-serif",
          fontWeight: 800,
          fontSize: "22px",
          background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "-0.02em",
        }}>
          GymPro
        </span>
      </div>

      {/* Login Card */}
      <div
        className="glass-card glass-card-glow animate-fade-up"
        style={{
          width: "100%",
          maxWidth: "440px",
          padding: "40px",
          position: "relative",
          zIndex: 10,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{
            width: "56px",
            height: "56px",
            borderRadius: "16px",
            background: "linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.1))",
            border: "1px solid rgba(139,92,246,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            boxShadow: "0 0 24px rgba(139,92,246,0.2)",
          }}>
            <LogIn size={24} color="#8b5cf6" />
          </div>
          <h1 style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 700,
            fontSize: "26px",
            color: "#f8fafc",
            letterSpacing: "-0.02em",
            marginBottom: "8px",
          }}>
            Welcome back
          </h1>
          <p style={{ color: "#64748b", fontSize: "14px" }}>
            Sign in to continue your fitness journey
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Role Selector */}
          <div style={{ marginBottom: "20px" }}>
            <label className="field-label">Sign in as</label>
            <div style={{ position: "relative" }}>
              <button
                type="button"
                id="role-dropdown-btn"
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  background: `rgba(${currentRole.color === "#f43f5e" ? "244,63,94" : currentRole.color === "#8b5cf6" ? "139,92,246" : "16,185,129"}, 0.08)`,
                  border: `1px solid rgba(${currentRole.color === "#f43f5e" ? "244,63,94" : currentRole.color === "#8b5cf6" ? "139,92,246" : "16,185,129"}, 0.25)`,
                  borderRadius: "12px",
                  color: "#f8fafc",
                  fontSize: "14px",
                  fontFamily: "'Inter', sans-serif",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transition: "all 0.2s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: `rgba(${currentRole.color === "#f43f5e" ? "244,63,94" : currentRole.color === "#8b5cf6" ? "139,92,246" : "16,185,129"}, 0.15)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}>
                    <currentRole.icon size={16} color={currentRole.color} />
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontWeight: 600, fontSize: "14px" }}>{currentRole.label}</div>
                    <div style={{ color: "#64748b", fontSize: "11px" }}>{currentRole.description}</div>
                  </div>
                </div>
                <ChevronDown
                  size={16}
                  color="#64748b"
                  style={{
                    transform: isRoleDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                  }}
                />
              </button>

              {/* Dropdown Options */}
              {isRoleDropdownOpen && (
                <div
                  className="animate-fade-in"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 6px)",
                    left: 0,
                    right: 0,
                    background: "rgba(15, 18, 35, 0.98)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "12px",
                    overflow: "hidden",
                    zIndex: 100,
                    boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
                    backdropFilter: "blur(20px)",
                  }}
                >
                  {ROLES.map((role) => {
                    const colorRgb = role.color === "#f43f5e" ? "244,63,94" : role.color === "#8b5cf6" ? "139,92,246" : "16,185,129";
                    return (
                      <button
                        key={role.value}
                        type="button"
                        id={`role-option-${role.value.toLowerCase()}`}
                        onClick={() => handleRoleSelect(role.value)}
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          background: selectedRole === role.value ? `rgba(${colorRgb}, 0.1)` : "transparent",
                          border: "none",
                          color: "#f8fafc",
                          fontSize: "14px",
                          fontFamily: "'Inter', sans-serif",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          transition: "background 0.15s ease",
                          textAlign: "left",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = `rgba(${colorRgb}, 0.08)`)
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background =
                            selectedRole === role.value ? `rgba(${colorRgb}, 0.1)` : "transparent")
                        }
                      >
                        <div style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "8px",
                          background: `rgba(${colorRgb}, 0.15)`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}>
                          <role.icon size={16} color={role.color} />
                        </div>
                        <div>
                          <div style={{ fontWeight: selectedRole === role.value ? 600 : 400 }}>{role.label}</div>
                          <div style={{ color: "#64748b", fontSize: "11px" }}>{role.description}</div>
                        </div>
                        {selectedRole === role.value && (
                          <div style={{
                            marginLeft: "auto",
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            background: role.color,
                          }} />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            {errors.role && <p className="error-msg">⚠ {errors.role.message}</p>}
          </div>

          {/* Email */}
          <div style={{ marginBottom: "16px" }}>
            <label htmlFor="email" className="field-label">Email address</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={`input-field ${errors.email ? "error" : ""}`}
              {...register("email")}
            />
            {errors.email && <p className="error-msg">⚠ {errors.email.message}</p>}
          </div>

          {/* Password */}
          <div style={{ marginBottom: "8px" }}>
            <label htmlFor="password" className="field-label">Password</label>
            <div style={{ position: "relative" }}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                className={`input-field ${errors.password ? "error" : ""}`}
                style={{ paddingRight: "44px" }}
                {...register("password")}
              />
              <button
                type="button"
                id="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#64748b",
                  display: "flex",
                  alignItems: "center",
                  padding: "4px",
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="error-msg">⚠ {errors.password.message}</p>}
          </div>

          {/* Forgot Password */}
          <div style={{ textAlign: "right", marginBottom: "20px" }}>
            <Link
              href="/forgot-password"
              style={{
                fontSize: "12px",
                color: "#8b5cf6",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
            >
              Forgot password?
            </Link>
          </div>

          {/* Server Error */}
          {serverError && (
            <div className="error-banner animate-fade-in" style={{ marginBottom: "16px" }}>
              ⚠ {serverError}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            id="login-submit-btn"
            className="btn-primary"
            disabled={isPending}
            style={{ marginBottom: "16px" }}
          >
            {isPending ? (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <span className="loader" />
                Signing in...
              </span>
            ) : (
              <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <LogIn size={16} />
                Sign in as {currentRole.label}
              </span>
            )}
          </button>

          {/* Divider */}
          <div className="or-divider" style={{ marginBottom: "16px" }}>or continue with</div>

          {/* Google OAuth */}
          <button
            type="button"
            id="google-signin-btn"
            onClick={handleGoogleSignIn}
            disabled={isGooglePending}
            className="btn-google"
          >
            {isGooglePending ? (
              <span className="loader" />
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            )}
            Continue with Google
          </button>
        </form>

        {/* Footer */}
        <p style={{
          textAlign: "center",
          fontSize: "13px",
          color: "#64748b",
          marginTop: "28px",
        }}>
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            style={{
              color: "#8b5cf6",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Create one free →
          </Link>
        </p>
      </div>
    </div>
  );
}
