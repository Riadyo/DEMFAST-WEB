
import { redirect } from "next/navigation";
import EditorClient from "./EditorClient";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminEditorPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  const adminEmail = process.env.CMS_ADMIN_EMAIL?.trim().toLowerCase();
  const userEmail = data?.claims?.email?.toString().toLowerCase();

  if (error || !userEmail || !adminEmail || userEmail !== adminEmail) {
    redirect("/admin/login");
  }

  return <EditorClient />;
}
