import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import authServices from "../Services/authServices";
import AuthContext from "../Contexts/AuthContext";
import axios from "axios";
import logo from '../../../Ressources/Images/logobis.svg';
import { Link } from "react-router";
import AuthSwitcher from "../Components/AuthSwitcher";

const LoginPage = () => {
    const [user, setUser] = useState({
        email: "",
        mot_de_passe: ""
    });


    const [feedback, setFeedback] = useState(null);
    const navigate = useNavigate();
    const { setIsConnected } = useContext(AuthContext);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    const handleSubmit = async (e) => {
         e.preventDefault();
        setFeedback(null);
        try {
            const response = await authServices.login(user);
            const token = response.data.token;
            window.localStorage.setItem("token", token);
            axios.defaults.headers.common["Authorization"] = "Bearer " + token;
            navigate("/profile");
            setIsConnected(true);
            setFeedback({ severity: "success", message: "Connexion réussie." });
        } catch (error) {
            console.error(error);
            setFeedback({ severity: "error", message: "Identifiants incorrects ou service indisponible." });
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
                    <section className="auth-section">
                        <div>
                            <button
                                type="button"
                                className="auth-back"
                                onClick={() => navigate(-1)}
                            >
                                ← Retourner en arrière
                            </button>
                            <h1>Ravis de vous revoir !</h1>
                            <p>Connectez-vous pour retrouver votre espace personnel.</p>
                            <AuthSwitcher />
                            <form onSubmit={handleSubmit} className="auth-form">
                                <div className="mb-3">
                                    <label htmlFor="login-email" className="form-label">
                                        Adresse e-mail
                                    </label>
                                    <input
                                        id="login-email"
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
                                    <label htmlFor="login-password" className="form-label">
                                        Mot de passe
                                    </label>
                                    <input
                                        id="login-password"
                                        className="form-control"
                                        type="password"
                                        name="mot_de_passe"
                                        autoComplete="current-password"
                                        value={user.mot_de_passe}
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

                                <button className="btnClassique sous-titre" type="submit">
                                    Me connecter
                                </button>
                            </form>
                        </div>
                    </section>
        </main>
    );
};

export default LoginPage;
   