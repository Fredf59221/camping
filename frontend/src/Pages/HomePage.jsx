import axios from 'axios'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import AvisCard from '../Components/AvisCard'
import HeroBackgroundSlider from '../Components/HeroBackgroundSlider'
import Header from '../Components/Header'
import HebergementCard from '../Components/HebergementCard'
import { API_URL } from '../Services/url'

function HomePage() {
    const [hebergements, setHebergements] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState('')
    const [activites, setActivites] = useState([])
    const [isActivitesLoading, setIsActivitesLoading] = useState(true)
    const [erreurActivites, setErreurActivites] = useState('')
    const [avis, setAvis] = useState([])
    const [isAvisLoading, setIsAvisLoading] = useState(true)
    const [erreurAvis, setErreurAvis] = useState('')
    const avisListeRef = useRef(null)

    useEffect(() => {
//on définit une variable isCurrent pour vérifier si le composant est toujours monté avant de mettre à jour l'état
        var isCurrent = true

//HEBERGEMENT
        async function chargerHebergements() {
            try {
                const { data } = await axios.get(`${API_URL}hebergements`)
                if (Array.isArray(data)) {
                    if (isCurrent) setHebergements(data)
                } else {
                    if (isCurrent) {
                        setErrorMessage('La réponse de l’API n’est pas une liste.')
                    }
                }
            } catch (error) {
                console.error('Impossible de charger les hébergements.', error)
                if (isCurrent) {
                    setErrorMessage('Les hébergements ne peuvent pas être chargés pour le moment.')
                }
            } finally {
                if (isCurrent) setIsLoading(false)
            }
        }

        chargerHebergements()
        return () => {
            isCurrent = false
        }
    }, [])

    useEffect(() => {
        var isCurrent = true

//ACTIVITES
        async function chargerActivites() {
            try {
                const { data } = await axios.get(`${API_URL}activites`)
                if (Array.isArray(data)) {
                    if (isCurrent) setActivites(data)
                } else {
                    if (isCurrent) {
                        setErreurActivites('La réponse de l’API des activités n’est pas une liste.')
                    }
                }
            } catch (error) {
                console.error('Impossible de charger les activités.', error)
                if (isCurrent) {
                    setErreurActivites('Les activités ne peuvent pas être chargées pour le moment.')
                }
            } finally {
                if (isCurrent) setIsActivitesLoading(false)
            }
        }

        chargerActivites()
        return () => {
            isCurrent = false
        }
    }, [])

    useEffect(() => {
        if (isLoading) {
            return
        }
//AVIS
        var isCurrent = true

        const requetesAvis = hebergements.map((hebergement) =>
            axios.get(`${API_URL}hebergements/${hebergement.id_hebergement}`)
                .then(({ data }) => ({
                    id: hebergement.id_hebergement,
                    avis: data.avis,
                }))
        )

        Promise.all(requetesAvis)
            .then((hebergementsAvecAvis) => {
                if (errorMessage) return

                const avisRecus = []
                for (const hebergement of hebergementsAvecAvis) {
                    if (Array.isArray(hebergement.avis)) {
                        for (let index = 0; index < hebergement.avis.length; index += 1) {
                            avisRecus.push({
                                ...hebergement.avis[index],
                                id: `${hebergement.id}-${index}`,
                                estExemple: false,
                            })
                        }
                    }
                }

                const commentairesExemple = [
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae purus condimentum odio urna id.',
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vitae purus non ipsum vehicula feugiat.',
                ]

                let numeroExemple = 1
                while (avisRecus.length < 3) {
                    const indexCommentaire = avisRecus.length % commentairesExemple.length
                    avisRecus.push({
                        id: `exemple-${numeroExemple}`,
                        note: 4,
                        commentaire: commentairesExemple[indexCommentaire],
                        date_avis: null,
                        estExemple: true,
                    })
                    numeroExemple += 1
                }

                if (isCurrent) setAvis(avisRecus)
            })
            .catch((error) => {
                console.error('Impossible de charger les avis.', error)
                if (isCurrent) {
                    setErreurAvis('Les avis ne peuvent pas être chargés pour le moment.')
                }
            })
            .finally(() => {
                if (isCurrent) setIsAvisLoading(false)
            })

        return () => {
            isCurrent = false
        }
    }, [hebergements, isLoading, errorMessage])

//CARTES HEBERGEMENT
    var affichageCartes

    if (isLoading) {
        affichageCartes = (
            <p className="hebergements-cartes__message" role="status">
                Chargement des hébergements…
            </p>
        )
    } else if (errorMessage) {
        affichageCartes = (
            <p className="hebergements-cartes__message" role="alert">
                {errorMessage}
            </p>
        )
    } else if (hebergements.length === 0) {
        affichageCartes = (
            <p className="hebergements-cartes__message">
                Aucun hébergement disponible pour le moment.
            </p>
        )
    } else {
        affichageCartes = hebergements.map((item) => {
            let photo = null
            if (Array.isArray(item.photos) && item.photos.length > 0) {
                photo = item.photos[0]
            }

            let tarifs = []
            if (Array.isArray(item.tarifs)) {
                tarifs = item.tarifs
                    .map((tarif) => Number(tarif.prix))
                    .filter(Number.isFinite)
            }

            let image
            if (photo !== null && photo.fichier_img) {
                image = photo.fichier_img
            } else {
                image = undefined
            }

            let surface
            if (item.surface_habitable !== undefined && item.surface_habitable !== null) {
                surface = item.surface_habitable
            } else {
                surface = undefined
            }

            let animauxAffiches
            if (item.accepte_animaux) {
                animauxAffiches = 'Animaux admis'
            } else {
                animauxAffiches = 'Animaux non admis'
            }

            let caracteristique
            if (item.gamme) {
                const gammeAffichee = item.gamme.charAt(0).toUpperCase() + item.gamme.slice(1)
                caracteristique = `${gammeAffichee} · ${animauxAffiches}`
            } else {
                caracteristique = animauxAffiches
            }

            let prix
            if (tarifs.length > 0) {
                prix = Math.min(...tarifs)
            } else {
                prix = undefined
            }

            let legendePhoto
            if (photo !== null && photo.legende) {
                legendePhoto = photo.legende
            } else {
                legendePhoto = undefined
            }

            return (
                <HebergementCard
                    hebergement={{
                        id_hebergement: item.id_hebergement,
                        nom: item.nom,
                        photo: image,
                        legendePhoto: legendePhoto,
                        capacite: item.capacite,
                        surface: surface,
                        caracteristique: caracteristique,
                        prix: prix,
                    }}
                />
            )
        })
    }

    //CARTES ACTIVITES
    var affichageActivites

    if (isActivitesLoading) {
        affichageActivites = (
            <p className="activites-message" role="status">
                Chargement des activités…
            </p>
        )
    } else if (erreurActivites) {
        affichageActivites = (
            <p className="activites-message" role="alert">
                {erreurActivites}
            </p>
        )
    } else if (activites.length === 0) {
        affichageActivites = (
            <p className="activites-message">
                Aucune activité disponible pour le moment.
            </p>
        )
    } else {
        affichageActivites = activites.map((activite) => {
            let imageActivite
            if (activite.fichier_img) {
                imageActivite = <img src={activite.fichier_img} alt="" />
            } else {
                imageActivite = null
            }

            return (
                <Link
                    key={activite.id_activite}
                    to={`/activites/${activite.id_activite}`}
                    className="activite-card"
                >
                    {imageActivite}
                    <span className="activite-card__caption">
                        <strong>{activite.nom}</strong>
                        <small>
                            {activite.prix_personne} € / personne / heure
                            {' · Max. '}
                            {activite.nb_maxi_participants}
                        </small>
                    </span>
                </Link>
            )
        })
    }

    function defilerAvis(direction) {
        if (avisListeRef.current) {
            avisListeRef.current.scrollBy({
                left: avisListeRef.current.clientWidth * direction,
                behavior: 'smooth',
            })
        }
    }

    var affichageAvis

    if (isAvisLoading) {
        affichageAvis = (
            <p className="avis-section__message" role="status">
                Chargement des avis…
            </p>
        )
    } else if (errorMessage || erreurAvis) {
        affichageAvis = (
            <p className="avis-section__message" role="alert">
                {errorMessage || erreurAvis}
            </p>
        )
    } else {
        affichageAvis = (
            <div className="avis-section__carousel">
                <button
                    type="button"
                    className="avis-section__commande"
                    aria-label="Afficher les avis précédents"
                    onClick={() => defilerAvis(-1)}
                >
                    <span aria-hidden="true">‹</span>
                </button>
                <div
                    className="avis-section__liste"
                    aria-label="Avis clients"
                    ref={avisListeRef}
                    tabIndex={0}
                >
                    {avis.map((avisItem) => (
                        <AvisCard key={avisItem.id} avis={avisItem} />
                    ))}
                </div>
                <button
                    type="button"
                    className="avis-section__commande"
                    aria-label="Afficher les avis suivants"
                    onClick={() => defilerAvis(1)}
                >
                    <span aria-hidden="true">›</span>
                </button>
            </div>
        )
    }

    return (
        <main>
            <Header variant="clair"/>
            <section aria-labelledby="accueil-title" id="hero-section">
                <HeroBackgroundSlider />
                <div className="hero-content">
                        <div className="Titres-sous-titres">
                            <h1 id="accueil-title">Séjours nature & glamping haut de gamme</h1>
                            <p id="accueil-description">
                                Lodges et hébergements d’exception pensés pour les familles, couples et groupes en quête de sérénité.
                            </p>
                            </div>
                            <div className="hero-buttons">
                            <button type="button" className="btnMain">Réserver mon séjour</button>
                            <a href="/Hebergements" id="lien-home-page">Explorer les hébergements -</a>
                        </div>
                </div>
            </section>

            <section aria-labelledby="hebergements-title" className="home-hebergements">
                <div className="titre-lien home-hebergements__header">
                    <h2 id="hebergements-title">Nos hébergements</h2>
                    <a href="/Hebergements" className="lien-sombre">Voir tout les hébergements -</a>
                </div>
                <div className="hebergements-cartes">
                    {affichageCartes}
                </div>
            </section>

            <section aria-labelledby="activites-title" id="activites-section">
                <div className="activites-section__inner">
                    <div className="activites-section__content">
                        <h2 id="activites-title">Des instants pensés pour ralentir</h2>
                        <p>
                            Du lever du soleil au bord de l'eau jusqu'aux soirées sous la voûte étoilée,
                            profitez d'activités douces incluses ou à la carte pour déconnecter en couple,
                            en famille ou entre amis.
                        </p>
                        <Link to="/activites" className="btnMain activites-section__cta">
                            Découvrir toutes nos activités
                        </Link>
                    </div>
                    <div className="activites-cartes">
                        {affichageActivites}
                    </div>
                </div>
            </section>

            <section id="avis-section" aria-labelledby="avis-title">
                <div className="avis-section__inner">
                    <h2 id="avis-title">Ils ont ralenti le rythme chez nous</h2>
                    {affichageAvis}
                </div>
            </section>

            <section aria-labelledby="contact-title">
                <h2 id="contact-title">Une question ?</h2>
                <p>Ajoutez ici les informations utiles pour contacter le camping.</p>
                <button type="button">Nous contacter</button>
            </section>
        </main>
    );
}

export default HomePage;