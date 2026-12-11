import HeroBackgroundSlider from '../Components/HeroBackgroundSlider'
import Header from '../Components/Header'

function HomePage() {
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

            <section aria-labelledby="hebergements-title">
                <h2 id="hebergements-title">Nos hébergements</h2>
                <p>Texte de présentation des hébergements à personnaliser.</p>
                <button type="button">Voir les hébergements</button>
            </section>

            <section aria-labelledby="activites-title">
                <h2 id="activites-title">À découvrir</h2>
                <p>Présentez ici les activités et les services proposés au camping.</p>
                <button type="button">Découvrir les activités</button>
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