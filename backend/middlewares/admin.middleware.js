function isAdmin (req, res, next) {
    console.log("Contenu du token :", req.user);
        if (req.user.role !== 'admin') {
            return res.status(403).json({error: "Acces rédervé aux administrateurs"});
        }
        next();
    }

    export default isAdmin;