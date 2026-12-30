
export default function ContactFormPreview() {
  return (
    <div
      className="form"
      role="group"
      aria-label="Aperçu du formulaire de demande de devis"
      aria-disabled="true"
    >
      <p className="field--wide">
        Aperçu du formulaire : l'envoi des demandes sera disponible sur le site publié.
      </p>

      <div className="field">
        <label htmlFor="preview-nom">Nom ou raison sociale</label>
        <input id="preview-nom" type="text" disabled />
      </div>

      <div className="field">
        <label htmlFor="preview-telephone">Téléphone</label>
        <input id="preview-telephone" type="tel" disabled />
      </div>

      <div className="field">
        <label htmlFor="preview-email">Email (facultatif)</label>
        <input id="preview-email" type="email" disabled />
      </div>

      <div className="field">
        <label htmlFor="preview-adresse">Adresse (facultatif)</label>
        <input id="preview-adresse" type="text" disabled />
      </div>

      <div className="field field--wide">
        <label htmlFor="preview-formule">Formule</label>
        <select id="preview-formule" disabled>
          <option>Je ne sais pas encore</option>
          <option>Rouge</option>
          <option>Bleue</option>
          <option>Blanche</option>
        </select>
      </div>

      <div className="field field--wide">
        <label htmlFor="preview-message">Votre déménagement</label>
        <textarea
          id="preview-message"
          rows={6}
          disabled
          placeholder="Ville de départ, ville d’arrivée, date souhaitée, volume approximatif"
        />
      </div>

      <button className="btn" type="button" disabled>
        Envoyer la demande
      </button>
    </div>
  );
}
