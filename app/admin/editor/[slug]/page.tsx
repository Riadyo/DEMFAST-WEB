
import { notFound, redirect } from "next/navigation";
import CustomPageEditorClient from "./CustomPageEditorClient";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type AdminCustomPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function AdminCustomPage({
  params,
}: AdminCustomPageProps) {
  const { slug } = await params;

  const supabase = await createClient();

  const { data: authData, error: authError } =
    await supabase.auth.getClaims();

  const adminEmail = process.env.CMS_ADMIN_EMAIL?.trim().toLowerCase();
  const userEmail = authData?.claims?.email?.toString().toLowerCase();

  if (
    authError ||
    !userEmail ||
    !adminEmail ||
    userEmail !== adminEmail
  ) {
    redirect("/admin/login");
  }

  const { data: page, error } = await supabase
    .from("cms_pages")
    .select("slug, title, status, is_system, data")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("Custom page loading error:", error);
    notFound();
  }

  if (!page || page.is_system) {
    notFound();
  }

  return (
    <CustomPageEditorClient
      slug={page.slug}
      title={page.title}
      status={page.status}
      initialData={page.data}
    />
  );
}
