
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data, error }) => {
      if (error || !data.session) {
        setMessage("Lien invalide ou expiré. Demandez un nouveau lien.");
      } else {
        setReady(true);
      }
    });
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Mot de passe modifié. Vous pouvez maintenant vous connecter.");
    }

    setLoading(false);
  }

  return (
    <main style={{ maxWidth: 440, margin: "70px auto", padding: 24 }}>
      <h1>Nouveau mot de passe</h1>
      {ready ? (
        <form onSubmit={handleSubmit}>
          <label htmlFor="password">Nouveau mot de passe</label>
          <input
            id="password"
            type="password"
            minLength={8}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            style={{ display: "block", width: "100%", padding: 12, margin: "12px 0" }}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Modification..." : "Modifier le mot de passe"}
          </button>
        </form>
      ) : null}
      {message && <p>{message}</p>}
      {message.includes("modifié") && (
        <a href="/admin/login">Retour à la connexion</a>
      )}
    </main>
  );
}
