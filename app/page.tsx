import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getRoleDashboard } from "@/lib/utils";

export default async function HomePage() {
  const session = await auth();

  if (session?.user) {
    redirect(getRoleDashboard(session.user.role));
  }

  redirect("/login");
}
