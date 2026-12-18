import { useNavigate } from 'react-router'
import './HebergementCard.css'

//on définit tout ce qui pourra être affiché/utile dans la carte sous forme de constantes
function HebergementCard({ hebergement }) {
    const navigate = useNavigate()
    const idHebergement = hebergement.id_hebergement
    const nom = hebergement.nom
    const photo = hebergement.photo
    const legendePhoto = hebergement.legendePhoto
    const capacite = hebergement.capacite
    const surface = hebergement.surface
    const caracteristique = hebergement.caracteristique
    const prix = hebergement.prix
    const surfaceAffichee = surface ?? ''

    var affichagePrix

    //condition pour afficher le prix, si il est null on ne l'affiche pas, sinon il s'affiche dans un span pour pouvoir le styliser
    if (prix !== undefined && prix !== null) {
        affichagePrix = <span className="hebergement-card__prix">{prix} €</span>
    } else {
        affichagePrix = null
    }

    return (
        <article className="hebergement-card">
            <img
                className="hebergement-card__image"
                src={photo}
                alt={legendePhoto || `Photo de ${nom}`}
            />

            <div className="hebergement-card__contenu">
                <h3>{nom}</h3>
                <p className="hebergement-card__details">
                    {capacite} personnes - {surfaceAffichee} m² - {caracteristique}
                </p>

                <div className="hebergement-card__bas">
                    {affichagePrix}
                    <button
                        className="hebergement-card__action"
                        type="button"
                        onClick={() => navigate(`/hebergements/${idHebergement}`)}
                    >
                        Découvrir
                    </button>
                </div>
            </div>
        </article>
    )
}

export default HebergementCard
