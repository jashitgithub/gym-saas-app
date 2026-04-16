"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  MapPin,
  Globe,
  Shield,
  Dumbbell,
  Users,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Building2,
  Hash,
  Flag,
} from "lucide-react";
import { registerSchema, type RegisterInput } from "@/lib/validations/register";

/* ─── Country / State Data ─────────────────────────────────────── */
const COUNTRIES = [
  { code: "IN", name: "India" },
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "AU", name: "Australia" },
  { code: "CA", name: "Canada" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "SG", name: "Singapore" },
  { code: "NZ", name: "New Zealand" },
  { code: "ZA", name: "South Africa" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "JP", name: "Japan" },
  { code: "BR", name: "Brazil" },
  { code: "MX", name: "Mexico" },
  { code: "NG", name: "Nigeria" },
  { code: "KE", name: "Kenya" },
  { code: "PH", name: "Philippines" },
  { code: "PK", name: "Pakistan" },
  { code: "BD", name: "Bangladesh" },
  { code: "LK", name: "Sri Lanka" },
];

const STATES_BY_COUNTRY: Record<string, string[]> = {
  IN: ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu & Kashmir","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"],
  US: ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"],
  GB: ["England","Scotland","Wales","Northern Ireland"],
  AU: ["New South Wales","Victoria","Queensland","South Australia","Western Australia","Tasmania","ACT","Northern Territory"],
  CA: ["Ontario","Quebec","British Columbia","Alberta","Manitoba","Saskatchewan","Nova Scotia","New Brunswick","Newfoundland","PEI"],
  AE: ["Abu Dhabi","Dubai","Sharjah","Ajman","Umm Al Quwain","Ras Al Khaimah","Fujairah"],
};

const NATIONALITIES = [
  "Afghan","Albanian","Algerian","American","Andorran","Angolan","Argentine","Armenian","Australian","Austrian","Azerbaijani","Bahraini","Bangladeshi","Belarusian","Belgian","Bolivian","Bosnian","Brazilian","British","Bulgarian","Cambodian","Cameroonian","Canadian","Chilean","Chinese","Colombian","Croatian","Cuban","Czech","Danish","Dominican","Dutch","Ecuadorian","Egyptian","Emirati","Estonian","Ethiopian","Filipino","Finnish","French","Georgian","German","Ghanaian","Greek","Guatemalan","Honduran","Hungarian","Indian","Indonesian","Iranian","Iraqi","Irish","Israeli","Italian","Jamaican","Japanese","Jordanian","Kazakhstani","Kenyan","Korean","Kuwaiti","Kyrgyz","Latvian","Lebanese","Libyan","Lithuanian","Luxembourgish","Malaysian","Maldivian","Maltese","Mexican","Moldovan","Mongolian","Moroccan","Mozambican","Myanmar","Namibian","Nepalese","New Zealander","Nicaraguan","Nigerian","Norwegian","Omani","Pakistani","Palestinian","Panamanian","Paraguayan","Peruvian","Polish","Portuguese","Qatari","Romanian","Russian","Rwandan","Saudi","Senegalese","Serbian","Singaporean","Slovak","Slovenian","Somali","South African","Spanish","Sri Lankan","Sudanese","Swedish","Swiss","Syrian","Taiwanese","Tajik","Tanzanian","Thai","Tunisian","Turkish","Turkmen","Ugandan","Ukrainian","Uruguayan","Uzbekistani","Venezuelan","Vietnamese","Yemeni","Zambian","Zimbabwean",
];

const ROLES = [
  { value: "MEMBER", label: "Member", icon: Users, description: "Access workouts & track progress", color: "#10b981" },
  { value: "TRAINER", label: "Trainer", icon: Dumbbell, description: "Coach members & create plans", color: "#8b5cf6" },
  { value: "ADMIN", label: "Administrator", icon: Shield, description: "Full platform management", color: "#f43f5e" },
] as const;

const STEPS = [
  { id: 1, label: "Identity", icon: User },
  { id: 2, label: "Location", icon: MapPin },
  { id: 3, label: "Account", icon: Lock },
];

/* ─── Input Component ──────────────────────────────────────────── */
function FormField({
  label,
  id,
  error,
  icon: Icon,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  icon?: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <label htmlFor={id} className="field-label" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        {Icon && <Icon size={13} style={{ color: "#8b5cf6" }} />}
        {label}
      </label>
      {children}
      {error && <p className="error-msg">⚠ {error}</p>}
    </div>
  );
}

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedRole, setSelectedRole] = useState<"ADMIN" | "TRAINER" | "MEMBER">("MEMBER");

  const {
    register,
    handleSubmit,
    control,
    watch,
    trigger,
    setValue,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "MEMBER" },
    mode: "onChange",
  });

  const watchedCountry = watch("country");

  const availableStates = watchedCountry
    ? STATES_BY_COUNTRY[
        COUNTRIES.find((c) => c.name === watchedCountry)?.code ?? ""
      ] ?? []
    : [];

  const STEP_FIELDS: Record<number, (keyof RegisterInput)[]> = {
    1: ["name", "email", "phone"],
    2: ["address", "pincode", "nationality", "country", "state", "city"],
    3: ["password", "confirmPassword", "role"],
  };

  const handleNext = async () => {
    const valid = await trigger(STEP_FIELDS[step]);
    if (valid) setStep((s) => Math.min(s + 1, 3));
  };

  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  const onSubmit = async (data: RegisterInput) => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        toast.error(json.error || "Registration failed. Please try again.");
        return;
      }

      setSuccess(true);
      toast.success("Account created! Redirecting to login...");
      setTimeout(() => router.push("/login"), 2000);
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div className="auth-bg"><div className="auth-grid" /></div>
        <div className="glass-card glass-card-glow animate-fade-up" style={{ padding: "60px 40px", textAlign: "center", maxWidth: "400px", zIndex: 10 }}>
          <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "rgba(16,185,129,0.15)", border: "2px solid #10b981", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: "0 0 30px rgba(16,185,129,0.3)" }}>
            <CheckCircle2 size={36} color="#10b981" />
          </div>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>Account Created!</h2>
          <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "20px" }}>Your GymPro account is ready. Redirecting to login...</p>
          <div style={{ width: "100%", height: "2px", background: "rgba(255,255,255,0.06)", borderRadius: "2px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: "100%", background: "linear-gradient(90deg,#10b981,#06b6d4)", animation: "progressBar 2s linear forwards" }} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div className="auth-bg"><div className="auth-grid" /></div>

      {/* Logo */}
      <div style={{ position: "absolute", top: "28px", left: "50%", transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: "10px", zIndex: 10 }}>
        <div style={{ width: "36px", height: "36px", borderRadius: "9px", background: "linear-gradient(135deg,#8b5cf6,#06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 18px rgba(139,92,246,0.4)" }}>
          <Dumbbell size={18} color="white" />
        </div>
        <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: "20px", background: "linear-gradient(135deg,#8b5cf6,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          GymPro
        </span>
      </div>

      <div className="glass-card glass-card-glow animate-fade-up" style={{ width: "100%", maxWidth: "520px", padding: "40px", position: "relative", zIndex: 10, marginTop: "20px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "24px", letterSpacing: "-0.02em", marginBottom: "6px" }}>
            Create your account
          </h1>
          <p style={{ color: "#64748b", fontSize: "13px" }}>Join GymPro community today — free forever</p>
        </div>

        {/* Step Indicator */}
        <div className="step-indicator" style={{ marginBottom: "32px" }}>
          {STEPS.map((s, idx) => (
            <div key={s.id} style={{ display: "flex", alignItems: "center", flex: idx < STEPS.length - 1 ? 1 : "initial" }}>
              <div className={`step-dot ${step === s.id ? "active" : step > s.id ? "completed" : ""}`}>
                {step > s.id ? <CheckCircle2 size={14} /> : s.id}
              </div>
              {idx < STEPS.length - 1 && (
                <div className={`step-line ${step > s.id ? "completed" : ""}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step Label */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "24px" }}>
          {(() => { const S = STEPS[step - 1]; return <S.icon size={16} color="#8b5cf6" />; })()}
          <span style={{ fontWeight: 600, fontSize: "15px", color: "#f8fafc" }}>
            Step {step}: {STEPS[step - 1].label}
          </span>
          <span style={{ marginLeft: "auto", fontSize: "12px", color: "#475569" }}>
            {step} of {STEPS.length}
          </span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>

          {/* ── STEP 1: Identity ── */}
          {step === 1 && (
            <div className="animate-fade-in">
              <FormField label="Full Name" id="name" error={errors.name?.message} icon={User}>
                <input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  className={`input-field ${errors.name ? "error" : ""}`}
                  autoComplete="name"
                  {...register("name")}
                />
              </FormField>

              <FormField label="Email Address" id="email" error={errors.email?.message} icon={Mail}>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className={`input-field ${errors.email ? "error" : ""}`}
                  autoComplete="email"
                  {...register("email")}
                />
              </FormField>

              <FormField label="Phone Number (optional)" id="phone" error={errors.phone?.message} icon={Flag}>
                <Controller
                  name="phone"
                  control={control}
                  render={({ field }) => (
                    <PhoneInput
                      international
                      defaultCountry="IN"
                      value={field.value}
                      onChange={(val) => {
                        field.onChange(val);
                        if (val) {
                          const country = val.slice(1, 3);
                          setValue("isdCode", "+" + country);
                        }
                      }}
                      inputComponent={({ ref, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { ref?: React.Ref<HTMLInputElement> }) => (
                        <input
                          {...props}
                          ref={ref}
                          id="phone"
                          className={`input-field ${errors.phone ? "error" : ""}`}
                          placeholder="Your phone number"
                        />
                      )}
                    />
                  )}
                />
              </FormField>
            </div>
          )}

          {/* ── STEP 2: Location ── */}
          {step === 2 && (
            <div className="animate-fade-in">
              <FormField label="Street Address" id="address" error={errors.address?.message} icon={Building2}>
                <textarea
                  id="address"
                  placeholder="123 Fitness Street, Suite 4"
                  className={`input-field ${errors.address ? "error" : ""}`}
                  rows={2}
                  style={{ resize: "none" }}
                  {...register("address")}
                />
              </FormField>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <FormField label="Pincode / Zip" id="pincode" error={errors.pincode?.message} icon={Hash}>
                  <input
                    id="pincode"
                    type="text"
                    placeholder="110001"
                    className={`input-field ${errors.pincode ? "error" : ""}`}
                    {...register("pincode")}
                  />
                </FormField>

                <FormField label="Nationality" id="nationality" error={errors.nationality?.message} icon={Globe}>
                  <select
                    id="nationality"
                    className={`select-field ${errors.nationality ? "error" : ""}`}
                    {...register("nationality")}
                  >
                    <option value="">Select nationality</option>
                    {NATIONALITIES.map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </FormField>
              </div>

              <FormField label="Country" id="country" error={errors.country?.message} icon={Globe}>
                <select
                  id="country"
                  className={`select-field ${errors.country ? "error" : ""}`}
                  {...register("country")}
                >
                  <option value="">Select country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </FormField>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <FormField label="State / Province" id="state" error={errors.state?.message} icon={MapPin}>
                  {availableStates.length > 0 ? (
                    <select
                      id="state"
                      className={`select-field ${errors.state ? "error" : ""}`}
                      {...register("state")}
                    >
                      <option value="">Select state</option>
                      {availableStates.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id="state"
                      type="text"
                      placeholder="Your state"
                      className={`input-field ${errors.state ? "error" : ""}`}
                      {...register("state")}
                    />
                  )}
                </FormField>

                <FormField label="City" id="city" error={errors.city?.message} icon={MapPin}>
                  <input
                    id="city"
                    type="text"
                    placeholder="Mumbai"
                    className={`input-field ${errors.city ? "error" : ""}`}
                    {...register("city")}
                  />
                </FormField>
              </div>
            </div>
          )}

          {/* ── STEP 3: Account ── */}
          {step === 3 && (
            <div className="animate-fade-in">
              {/* Role Selector */}
              <div style={{ marginBottom: "20px" }}>
                <label className="field-label" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Shield size={13} style={{ color: "#8b5cf6" }} />
                  Select your role
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
                  {ROLES.map((role) => {
                    const isSelected = selectedRole === role.value;
                    const colorRgb = role.color === "#f43f5e" ? "244,63,94" : role.color === "#8b5cf6" ? "139,92,246" : "16,185,129";
                    return (
                      <button
                        key={role.value}
                        type="button"
                        id={`reg-role-${role.value.toLowerCase()}`}
                        onClick={() => {
                          setSelectedRole(role.value);
                          setValue("role", role.value);
                        }}
                        style={{
                          padding: "14px 8px",
                          background: isSelected ? `rgba(${colorRgb}, 0.12)` : "rgba(255,255,255,0.03)",
                          border: `1px solid ${isSelected ? `rgba(${colorRgb},0.4)` : "rgba(255,255,255,0.07)"}`,
                          borderRadius: "12px",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "8px",
                          boxShadow: isSelected ? `0 0 16px rgba(${colorRgb},0.2)` : "none",
                        }}
                      >
                        <div style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "10px",
                          background: `rgba(${colorRgb},0.15)`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}>
                          <role.icon size={18} color={role.color} />
                        </div>
                        <span style={{ fontSize: "12px", fontWeight: isSelected ? 600 : 400, color: isSelected ? "#f8fafc" : "#64748b" }}>
                          {role.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.role && <p className="error-msg">⚠ {errors.role.message}</p>}
              </div>

              <FormField label="Password" id="password" error={errors.password?.message} icon={Lock}>
                <div style={{ position: "relative" }}>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 8 characters"
                    className={`input-field ${errors.password ? "error" : ""}`}
                    style={{ paddingRight: "44px" }}
                    autoComplete="new-password"
                    {...register("password")}
                  />
                  <button
                    type="button"
                    id="reg-toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#64748b", padding: "4px", display: "flex" }}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </FormField>

              <FormField label="Confirm Password" id="confirmPassword" error={errors.confirmPassword?.message} icon={Lock}>
                <div style={{ position: "relative" }}>
                  <input
                    id="confirmPassword"
                    type={showConfirm ? "text" : "password"}
                    placeholder="Repeat your password"
                    className={`input-field ${errors.confirmPassword ? "error" : ""}`}
                    style={{ paddingRight: "44px" }}
                    autoComplete="new-password"
                    {...register("confirmPassword")}
                  />
                  <button
                    type="button"
                    id="reg-toggle-confirm"
                    onClick={() => setShowConfirm(!showConfirm)}
                    style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#64748b", padding: "4px", display: "flex" }}
                  >
                    {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </FormField>

              <p style={{ fontSize: "11px", color: "#475569", marginTop: "-8px", marginBottom: "8px" }}>
                Must have 8+ chars, one uppercase, one number.
              </p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
            {step > 1 && (
              <button
                type="button"
                id="step-back-btn"
                onClick={handleBack}
                className="btn-outline"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}
              >
                <ChevronLeft size={16} /> Back
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                id="step-next-btn"
                onClick={handleNext}
                className="btn-primary"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}
              >
                Next <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="submit"
                id="register-submit-btn"
                className="btn-primary"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                    <span className="loader" /> Creating account...
                  </span>
                ) : (
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                    <CheckCircle2 size={16} /> Create Account
                  </span>
                )}
              </button>
            )}
          </div>
        </form>

        <p style={{ textAlign: "center", fontSize: "13px", color: "#64748b", marginTop: "24px" }}>
          Already have an account?{" "}
          <Link href="/login" style={{ color: "#8b5cf6", fontWeight: 600, textDecoration: "none" }}>
            Sign in →
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes progressBar {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}
