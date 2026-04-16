import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getRoleDashboard(role: string) {
  switch (role) {
    case "ADMIN":
      return "/admin/dashboard";
    case "TRAINER":
      return "/trainer/dashboard";
    case "MEMBER":
    default:
      return "/member/dashboard";
  }
}

export const ROLE_LABELS = {
  ADMIN: "Administrator",
  TRAINER: "Trainer",
  MEMBER: "Member",
} as const;

export const ROLE_COLORS = {
  ADMIN: "from-rose-500 to-orange-500",
  TRAINER: "from-violet-500 to-cyan-500",
  MEMBER: "from-emerald-500 to-teal-500",
} as const;
