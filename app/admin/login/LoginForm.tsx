
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const supabase = createClient();

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setError(signInError.message);
      setLoading(false);
      return;
    }

    router.replace("/admin/editor");
    router.refresh();
  }

  async function handlePasswordReset() {
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Veuillez saisir votre adresse e-mail.");
      return;
    }

    setResetLoading(true);

    const supabase = createClient();

    const { error: resetError } =
      await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/admin/reset-password`,
      });

    if (resetError) {
      console.error("Supabase password reset error:", resetError);
      setError(resetError.message);
    } else {
      setSuccess(
        "Si cette adresse est enregistrée, un e-mail de récupération va vous être envoyé."
      );
    }

    setResetLoading(false);
  }

  return (
    <section
      style={{
        width: "100%",
        maxWidth: "420px",
        margin: "64px auto",
        padding: "32px",
        boxSizing: "border-box",
        background: "#fff",
        border: "1px solid #e2e5ed",
        borderRadius: "12px",
        boxShadow: "0 12px 40px rgba(20, 30, 70, 0.08)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ marginBottom: "28px" }}>
        <div
          style={{
            color: "#2a3890",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "1.5px",
          }}
        >
          DEMFAST
        </div>

        <h1 style={{ margin: "10px 0 8px", fontSize: "25px", color: "#171a2b" }}>
          Espace administration
        </h1>

        <p style={{ margin: 0, color: "#69708a", fontSize: "14px" }}>
          Connectez-vous pour gérer le contenu du site.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <label
          htmlFor="admin-email"
          style={{
            display: "block",
            marginBottom: "7px",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          Adresse e-mail
        </label>

        <input
          id="admin-email"
          type="email"
          autoComplete="username"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "12px",
            marginBottom: "18px",
            border: "1px solid #cbd0df",
            borderRadius: "6px",
            fontSize: "15px",
          }}
        />

        <label
          htmlFor="admin-password"
          style={{
            display: "block",
            marginBottom: "7px",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          Mot de passe
        </label>

        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "12px",
            marginBottom: "8px",
            border: "1px solid #cbd0df",
            borderRadius: "6px",
            fontSize: "15px",
          }}
        />

        <div style={{ textAlign: "right", marginBottom: "18px" }}>
          <button
            type="button"
            onClick={handlePasswordReset}
            disabled={resetLoading}
            style={{
              padding: 0,
              border: 0,
              background: "transparent",
              color: "#2a3890",
              fontSize: "13px",
              fontWeight: 600,
              cursor: resetLoading ? "wait" : "pointer",
            }}
          >
            {resetLoading ? "Envoi en cours..." : "Mot de passe oublié ?"}
          </button>
        </div>

        {error && (
          <p role="alert" style={{ color: "#b42318", fontSize: "13px" }}>
            {error}
          </p>
        )}

        {success && (
          <p role="status" style={{ color: "#18794e", fontSize: "13px" }}>
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "13px",
            border: 0,
            borderRadius: "6px",
            background: loading ? "#6978bd" : "#2a3890",
            color: "#fff",
            fontSize: "15px",
            fontWeight: 700,
            cursor: loading ? "wait" : "pointer",
          }}
        >
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </section>
  );
}
