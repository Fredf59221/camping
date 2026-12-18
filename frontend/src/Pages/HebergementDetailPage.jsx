import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import Header from '../Components/Header'
import { API_URL } from '../Services/url'
import './HebergementDetailPage.css'

const fallbackImage = '/images/chalet-lavande-terrasse.jpg'

function HebergementDetailPage() {
    const { id } = useParams()
    const [hebergement, setHebergement] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState('')

    useEffect(() => {
        let isCurrent = true

        async function chargerHebergement() {
            try {
                const { data } = await axios.get(`${API_URL}hebergements/${id}`)
                if (isCurrent) setHebergement(data)
            } catch (error) {
                console.error('Impossible de charger cet hébergement.', error)
                if (isCurrent) {
                    setErrorMessage(
                        error.response?.status === 404
                            ? 'Cet hébergement est introuvable.'
                            : 'Cet hébergement ne peut pas être chargé pour le moment.',
                    )
                }
            } finally {
                if (isCurrent) setIsLoading(false)
            }
        }

        chargerHebergement()
        return () => {
            isCurrent = false
        }
    }, [id])

    const photos = hebergement?.photos?.filter((photo) => photo.fichier_img) ?? []
    const surface = hebergement?.surface_habitable ?? hebergement?.surface_terrain

    return (
        <>
            <Header variant="sombre" />
            <main className="hebergement-detail">
                <Link className="hebergement-detail__retour" to="/">
                    ← Retour aux hébergements
                </Link>

                {isLoading && <p role="status">Chargement de l’hébergement…</p>}
                {errorMessage && <p role="alert">{errorMessage}</p>}

                {hebergement && (
                    <article>
                        <div className="hebergement-detail__entete">
                            <h1>{hebergement.nom}</h1>
                            <p>{hebergement.gamme}</p>
                        </div>

                        <div className="hebergement-detail__photos">
                            {(photos.length > 0 ? photos : [{ id_photo: 'fallback' }]).map((photo) => (
                                <img
                                    key={photo.id_photo}
                                    src={photo.fichier_img || fallbackImage}
                                    alt={photo.legende || `Photo de ${hebergement.nom}`}
                                    onError={(event) => {
                                        event.currentTarget.onerror = null
                                        event.currentTarget.src = fallbackImage
                                    }}
                                />
                            ))}
                        </div>

                        <section aria-label="Caractéristiques de l’hébergement">
                            <h2>Caractéristiques</h2>
                            <ul className="hebergement-detail__caracteristiques">
                                <li>Capacité : {hebergement.capacite} personnes</li>
                                {surface !== undefined && surface !== null && (
                                    <li>Surface : {surface} m²</li>
                                )}
                                <li>
                                    Animaux : {hebergement.accepte_animaux ? 'acceptés' : 'non acceptés'}
                                </li>
                                {hebergement.nb_chambre !== undefined && (
                                    <li>Chambres : {hebergement.nb_chambre}</li>
                                )}
                            </ul>
                        </section>

                        <section>
                            <h2>Description</h2>
                            <p>{hebergement.description}</p>
                        </section>

                        {hebergement.tarifs?.length > 0 && (
                            <section>
                                <h2>Tarifs par saison</h2>
                                <ul>
                                    {hebergement.tarifs.map((tarif) => (
                                        <li key={`${tarif.nom}-${tarif.date_debut}`}>
                                            {tarif.nom} : {Number(tarif.prix).toLocaleString('fr-FR')} €
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}
                    </article>
                )}
            </main>
        </>
    )
}

export default HebergementDetailPage
