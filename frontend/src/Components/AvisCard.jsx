function AvisCard({ avis }) {
    let nomClient
    let titre
    let dateAffichee

    if (avis.estExemple) {
        nomClient = 'Avis de démonstration'
        titre = 'Séjour exemple'
        dateAffichee = 'Contenu temporaire'
    } else {
        nomClient = 'Client'
        titre = 'Avis client'
        if (avis.date_avis) {
            dateAffichee = new Date(`${avis.date_avis}T00:00:00`).toLocaleDateString('fr-FR')
        } else {
            dateAffichee = 'Date indisponible'
        }
    }

    let note
    if (Number.isFinite(Number(avis.note))) {
        note = Math.min(5, Math.max(0, Math.round(Number(avis.note))))
    } else {
        note = 0
    }

    return (
        <article className="avis-card">
            <div className="avis-card__entete">
                <span className="avis-card__avatar" aria-hidden="true">C</span>
                <div>
                    <p className="avis-card__client">{nomClient}</p>
                    <p className="avis-card__date">{dateAffichee}</p>
                </div>
            </div>
            <h3>{titre}</h3>
            <p className="avis-card__commentaire">{avis.commentaire}</p>
            <div className="avis-card__note" aria-label={`Note ${note} sur 5`}>
                {[1, 2, 3, 4, 5].map((etoile) => (
                    <span
                        key={etoile}
                        className={etoile <= note ? 'avis-card__etoile avis-card__etoile--active' : 'avis-card__etoile'}
                        aria-hidden="true"
                    >
                        {etoile <= note ? '★' : '☆'}
                    </span>
                ))}
            </div>
        </article>
    )
}

export default AvisCard
