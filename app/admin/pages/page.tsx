
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import CreatePageForm from "./CreatePageForm";

export const dynamic = "force-dynamic";

type CmsPage = {
  slug: string;
  title: string;
  status: "draft" | "published";
  is_system: boolean;
  published_at: string | null;
  updated_at: string;
  sort_order: number;
};

export default async function AdminPagesPage() {
  const supabase = await createClient();

  const { data: authData, error: authError } =
    await supabase.auth.getClaims();

  const adminEmail = process.env.CMS_ADMIN_EMAIL?.trim().toLowerCase();
  const userEmail = authData?.claims?.email?.toString().toLowerCase();

  if (authError || !userEmail || !adminEmail || userEmail !== adminEmail) {
    redirect("/admin/login");
  }

  const { data, error } = await supabase
    .from("cms_pages")
    .select(
      "slug,title,status,is_system,published_at,updated_at,sort_order"
    )
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  const pages = (data ?? []) as CmsPage[];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f5f6fa",
        color: "#20243a",
        padding: "32px 20px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
            marginBottom: 28,
          }}
        >
          <div>
            <p style={{ color: "#2a3890", fontWeight: 700, margin: 0 }}>
              DEMFAST — ADMINISTRATION
            </p>
            <h1 style={{ fontSize: 30, margin: "8px 0" }}>
              Gestion des pages
            </h1>
            <p style={{ color: "#687086", margin: 0 }}>
              Consultez et gérez les pages de votre site.
            </p>
          </div>

          <Link href="/admin/editor" style={linkStyle}>
            Retour à l'éditeur
          </Link>
        </header>

        <section style={tableContainerStyle}>
          <h2 style={{ fontSize: 18, margin: "0 0 6px" }}>
            Créer une nouvelle page
          </h2>
          <p style={{ color: "#687086", fontSize: 13, margin: "0 0 18px" }}>
            La page sera créée en brouillon. Vous pourrez ensuite modifier
            son contenu avant de la publier.
          </p>
          <CreatePageForm />
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: 12,
            marginTop: 24,
            marginBottom: 24,
          }}
        >
          <StatCard label="Toutes les pages" value={pages.length} />
          <StatCard
            label="Publiées"
            value={pages.filter((page) => page.status === "published").length}
          />
          <StatCard
            label="Brouillons"
            value={pages.filter((page) => page.status === "draft").length}
          />
        </section>

        {error ? (
          <section style={messageStyle}>
            <strong>Impossible de charger les pages.</strong>
            <p style={{ marginBottom: 0 }}>{error.message}</p>
          </section>
        ) : pages.length === 0 ? (
          <section style={emptyStyle}>
            <h2>Aucune page enregistrée</h2>
            <p>
              Les pages apparaîtront ici dès qu'elles seront enregistrées
              dans la base de données.
            </p>
          </section>
        ) : (
          <section style={tableContainerStyle}>
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
                <thead>
                  <tr>
                    {[
                      "Page",
                      "URL",
                      "Statut",
                      "Type",
                      "Dernière modification",
                      "Actions",
                    ].map((heading) => (
                      <th key={heading} style={thStyle}>
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pages.map((page) => (
                    <tr key={page.slug}>
                      <td style={tdStyle}>
                        <strong>{page.title}</strong>
                      </td>
                      <td style={tdStyle}>
                        <code>
                          {page.slug === "accueil" ? "/" : `/${page.slug}`}
                        </code>
                      </td>
                      <td style={tdStyle}>
                        <span
                          style={{
                            ...statusStyle,
                            background:
                              page.status === "published"
                                ? "#e9f7ef"
                                : "#fff4df",
                            color:
                              page.status === "published"
                                ? "#176b3a"
                                : "#946200",
                          }}
                        >
                          {page.status === "published"
                            ? "Publiée"
                            : "Brouillon"}
                        </span>
                      </td>
                      <td style={tdStyle}>
                        {page.is_system
                          ? "Page principale"
                          : "Page personnalisée"}
                      </td>
                      <td style={tdStyle}>
                        {new Date(page.updated_at).toLocaleString("fr-FR")}
                      </td>
                      <td style={tdStyle}>
                        {page.is_system ? (
                          <Link href="/admin/editor" style={actionLinkStyle}>
                            Éditeur principal
                          </Link>
                        ) : (
                          <Link
                            href={`/admin/editor/${encodeURIComponent(page.slug)}`}
                            style={actionLinkStyle}
                          >
                            Modifier →
                          </Link>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <p style={{ color: "#687086", fontSize: 13, marginTop: 18 }}>
          Les pages principales sont conservées séparément des pages
          personnalisées.
        </p>
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div style={statCardStyle}>
      <p style={{ color: "#687086", margin: 0, fontSize: 13 }}>{label}</p>
      <strong style={{ fontSize: 26 }}>{value}</strong>
    </div>
  );
}

const linkStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  padding: "10px 14px",
  border: "1px solid #d8dce7",
  borderRadius: 8,
  color: "#20243a",
  textDecoration: "none",
  background: "#fff",
  fontWeight: 600,
};

const actionLinkStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  padding: "7px 11px",
  border: "1px solid #d8dce7",
  borderRadius: 7,
  color: "#2a3890",
  textDecoration: "none",
  background: "#fff",
  fontWeight: 600,
  whiteSpace: "nowrap",
};

const statCardStyle: React.CSSProperties = {
  background: "#fff",
  border: "1px solid #e2e5ed",
  borderRadius: 12,
  padding: 18,
};

const tableContainerStyle: React.CSSProperties = {
  background: "#fff",
  border: "1px solid #e2e5ed",
  borderRadius: 12,
  padding: 18,
};

const thStyle: React.CSSProperties = {
  padding: "14px 12px",
  borderBottom: "1px solid #e2e5ed",
  color: "#687086",
  fontSize: 13,
  whiteSpace: "nowrap",
};

const tdStyle: React.CSSProperties = {
  padding: "16px 12px",
  borderBottom: "1px solid #edf0f5",
  fontSize: 14,
};

const statusStyle: React.CSSProperties = {
  display: "inline-block",
  padding: "5px 9px",
  borderRadius: 20,
  fontSize: 12,
  fontWeight: 700,
};

const messageStyle: React.CSSProperties = {
  padding: 18,
  background: "#fff0f0",
  color: "#a32626",
  borderRadius: 12,
};

const emptyStyle: React.CSSProperties = {
  textAlign: "center",
  background: "#fff",
  border: "1px dashed #cbd0df",
  borderRadius: 12,
  padding: "50px 20px",
};
