import faqModel from "../models/faq.model.js";

async function getAll(req, res) {
    try {
        const faq = await faqModel.getAll();
        res.status(200).json(faq);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Erreur lors de la récupération de la FAQ" });
    }

}

export default {
    getAll
}