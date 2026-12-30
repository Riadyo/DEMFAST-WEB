
import { redirect } from "next/navigation";
import LoginForm from "./LoginForm";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  const adminEmail = process.env.CMS_ADMIN_EMAIL?.trim().toLowerCase();
  const userEmail = data?.claims?.email?.toString().toLowerCase();

  if (!error && userEmail && adminEmail && userEmail === adminEmail) {
    redirect("/admin/editor");
  }

  return <LoginForm />;
}
