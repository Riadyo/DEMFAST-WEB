"use server";

import { company, isFormula } from "@/lib/content";

export type ContactState = {
  status: "idle" | "sent" | "invalid" | "failed";
  errors?: Partial<Record<"nom" | "telephone" | "email" | "message", string>>;
};

const LIMITS = { nom: 120, telephone: 40, email: 200, adresse: 300, message: 5000 };

export async function sendRequest(_: ContactState, data: FormData): Promise<ContactState> {
  const read = (key: keyof typeof LIMITS) =>
    String(data.get(key) ?? "").trim().slice(0, LIMITS[key]);

  // Champ piège, invisible pour les visiteurs : seuls les robots le remplissent
  if (data.get("site_web")) return { status: "sent" };

  const nom = read("nom").replace(/\s+/g, " ");
  const telephone = read("telephone");
  const email = read("email");
  const adresse = read("adresse");
  const message = read("message");
  const formule = data.get("formule");

  const errors: ContactState["errors"] = {};
  if (!nom) errors.nom = "Indiquez votre nom ou votre raison sociale.";
  if (!/^[\d\s+().-]+$/.test(telephone) || telephone.replace(/\D/g, "").length < 8)
    errors.telephone = "Indiquez un numéro complet, par exemple 0560 93 43 43.";
  if (email && !/^[^\s@<>,]+@[^\s@<>,]+\.[^\s@<>,]+$/.test(email))
    errors.email = "Vérifiez l’adresse, par exemple nom@exemple.com.";
  if (!message) errors.message = "Décrivez votre besoin en quelques mots.";
  if (Object.keys(errors).length) return { status: "invalid", errors };

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("RESEND_API_KEY manquante : la demande de devis n’a pas été envoyée.");
    return { status: "failed" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "DEMFAST <devis@demfast-dz.com>",
        to: [process.env.CONTACT_TO_EMAIL || company.email],
        ...(email && { reply_to: email }),
        subject: `Demande de devis : ${nom}`,
        text: [
          `Nom ou raison sociale : ${nom}`,
          `Téléphone : ${telephone}`,
          `Email : ${email || "non renseigné"}`,
          `Adresse : ${adresse || "non renseignée"}`,
          `Formule : ${isFormula(formule) ? formule : "à définir"}`,
          "",
          message,
        ].join("\n"),
      }),
    });
    if (!res.ok) {
      console.error("Resend a refusé l’envoi :", res.status, await res.text());
      return { status: "failed" };
    }
    return { status: "sent" };
  } catch (error) {
    console.error("Envoi de la demande impossible :", error);
    return { status: "failed" };
  }
}
