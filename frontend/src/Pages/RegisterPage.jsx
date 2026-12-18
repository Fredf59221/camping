import { useState } from "react";
import { useNavigate } from "react-router";
import authServices from "../Services/authServices";
import logo from '../../../Ressources/Images/logobis.svg';
import { Link } from "react-router";
import AuthSwitcher from "../Components/AuthSwitcher";

const RegisterPage = () => {
    const [user, setUser] = useState({
        nom: "",
        prenom: "",
        email: "",
        mot_de_passe: "",
        confirmation_mot_de_passe: ""
    });
    const [feedback, setFeedback] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFeedback(null);
        try {
            if (user.mot_de_passe !== user.confirmation_mot_de_passe) {
                setFeedback({ severity: "warning", message: "Les mots de passe sont différents." });
                return;
            }
            const { nom, prenom, email, mot_de_passe } = user;
            const response = await authServices.register({ nom, prenom, email, mot_de_passe });
            console.log(response);
            setFeedback({ severity: "success", message: "Inscription enregistrée." });
        } catch (error) {
            console.error(error);
            setFeedback({ severity: "error", message: "L'inscription a échoué. Vérifiez les informations saisies." });
        }
    };
    return (
        <main className="auth-page">
            <aside>
                <Link to="/" className="auth-logo">
                    <img src={logo} alt="Natura Lodge Accueil"/>
                </Link>
                <h1 className="blanc">Reconnectez-vous à l'essentiel.</h1>
                <p className="blanc">Retrouvez vos séjours, gérez vos réservations et préparez vos prochaines escapades au cœur de la nature.</p>
            </aside>
                    <section  className="auth-section">
                             <div>
                            <button
                                type="button"
                                className="auth-back"
                                onClick={() => navigate(-1)}>
                                ← Retourner en arrière
                            </button>
                            <h1>Bienvenue chez nous</h1>
                            <p>Créer votre compte pour avoir la main sur vos réservations</p>
                            <AuthSwitcher />
                            <form onSubmit={handleSubmit} className="auth-form">
                                <div>
                                    <label htmlFor="register-nom" className="form-label">
                                        Nom
                                    </label>
                                    <input
                                        id="register-nom"
                                        className="form-control"
                                        type="text"
                                        name="nom"
                                        autoComplete="family-name"
                                        value={user.nom}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="register-prenom" className="form-label">
                                        Prénom
                                    </label>
                                    <input
                                        id="register-prenom"
                                        className="form-control"
                                        type="text"
                                        name="prenom"
                                        autoComplete="given-name"
                                        value={user.prenom}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="register-email" className="form-label">
                                        Adresse e-mail
                                    </label>
                                    <input
                                        id="register-email"
                                        className="form-control"
                                        type="email"
                                        name="email"
                                        autoComplete="email"
                                        value={user.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="register-phone" className="form-label">
                                        Numéro de téléphone
                                    </label>
                                    <input
                                        id="register-phone"
                                        className="form-control"
                                        type="tel"
                                        name="phone"
                                        autoComplete="tel"
                                        value={user.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="register-password" className="form-label">
                                        Mot de passe
                                    </label>
                                    <input
                                        id="register-password"
                                        className="form-control"
                                        type="password"
                                        name="mot_de_passe"
                                        autoComplete="new-password"
                                        value={user.mot_de_passe}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="register-password-confirmation" className="form-label">
                                        Confirmer le mot de passe
                                    </label>
                                    <input
                                        id="register-password-confirmation"
                                        className="form-control"
                                        type="password"
                                        name="confirmation_mot_de_passe"
                                        autoComplete="new-password"
                                        value={user.confirmation_mot_de_passe}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                {feedback && (
                                    <div
                                        className={`alert ${feedback.severity === "error" ? "alert-danger" : "alert-success"}`}
                                        role="alert"
                                    >
                                        {feedback.message}
                                    </div>
                                )}

                                <button className="btnClassique sous-titre " type="submit">
                                    Créer mon compte
                                </button>
                            </form>
                        </div>
                    </section>
        </main>
    );
};

export default RegisterPage;
   