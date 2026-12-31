
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import MediaClient from "./MediaClient";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  const adminEmail = process.env.CMS_ADMIN_EMAIL?.trim().toLowerCase();
  const userEmail = data?.claims?.email?.toString().toLowerCase();

  if (error || !userEmail || !adminEmail || userEmail !== adminEmail) {
    redirect("/admin/login");
  }

  return <MediaClient />;
}
