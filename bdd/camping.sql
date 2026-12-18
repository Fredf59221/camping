CREATE TABLE article_en_stock(
   id_article_en_stock INT AUTO_INCREMENT,
   nom VARCHAR(50) NOT NULL,
   quantite INT NOT NULL,
   seuil_alerte INT NOT NULL,
   PRIMARY KEY(id_article_en_stock),
   UNIQUE(nom)
);

CREATE TABLE compte(
   id_compte INT AUTO_INCREMENT,
   nom VARCHAR(50) NOT NULL,
   prenom VARCHAR(50) NOT NULL,
   email VARCHAR(50) NOT NULL,
   role VARCHAR(50) NOT NULL DEFAULT 'client',
   mot_de_passe VARCHAR(250) NOT NULL,
   telephone VARCHAR(15),
   secret_2fa VARCHAR(100),
   PRIMARY KEY(id_compte),
   UNIQUE(email)
);

CREATE TABLE hebergement(
   id_hebergement INT AUTO_INCREMENT,
   capacite INT NOT NULL,
   accepte_animaux BOOLEAN NOT NULL,
   nom VARCHAR(50) NOT NULL,
   gamme VARCHAR(50) NOT NULL,
   description VARCHAR(1000) NOT NULL,
   PRIMARY KEY(id_hebergement),
   UNIQUE(nom)
);

CREATE TABLE logement(
   id_hebergement INT,
   nb_chambre INT NOT NULL,
   nb_douche INT NOT NULL,
   nb_wc INT NOT NULL,
   climatisation BOOLEAN NOT NULL,
   tv BOOLEAN NOT NULL,
   surface_habitable INT NOT NULL,
   PRIMARY KEY(id_hebergement),
   FOREIGN KEY(id_hebergement) REFERENCES hebergement(id_hebergement)
);

CREATE TABLE emplacement(
   id_hebergement INT,
   electricite BOOLEAN NOT NULL,
   point_eau BOOLEAN NOT NULL,
   vidange_cc BOOLEAN NOT NULL,
   surface_terrain INT NOT NULL,
   PRIMARY KEY(id_hebergement),
   FOREIGN KEY(id_hebergement) REFERENCES hebergement(id_hebergement)
);

CREATE TABLE activite(
   id_activite INT AUTO_INCREMENT,
   nom VARCHAR(50) NOT NULL,
   prix_personne DECIMAL(19,4) NOT NULL,
   description VARCHAR(1000) NOT NULL,
   nb_maxi_participants INT NOT NULL,
   image VARCHAR(250),

   PRIMARY KEY(id_activite),
   UNIQUE(nom)
);

CREATE TABLE saison(
   id_saison INT AUTO_INCREMENT,
   nom VARCHAR(50) NOT NULL,
   date_debut DATE NOT NULL,
   date_fin DATE NOT NULL,
   PRIMARY KEY(id_saison),
   UNIQUE(nom)
);

CREATE TABLE categorie_photo(
   id_categorie_photo INT AUTO_INCREMENT,
   nom VARCHAR(50) NOT NULL,
   PRIMARY KEY(id_categorie_photo),
   UNIQUE(nom)
);

CREATE TABLE coupon_promo(
   id_coupon_promo INT AUTO_INCREMENT,
   code VARCHAR(50) NOT NULL,
   date_debut_validite DATE NOT NULL,
   date_fin_validite DATE NOT NULL,
   pourcentage_reduction INT NOT NULL,
   PRIMARY KEY(id_coupon_promo),
   UNIQUE(code)
);

CREATE TABLE article(
   id_article INT AUTO_INCREMENT,
   titre VARCHAR(100) NOT NULL,
   contenu TEXT NOT NULL,
   date_publication DATE NOT NULL,
   categorie VARCHAR(50) NOT NULL,
   image VARCHAR(250),
   id_compte INT NOT NULL,
   PRIMARY KEY(id_article),
   FOREIGN KEY(id_compte) REFERENCES compte(id_compte)
);

CREATE TABLE ticket(
   id_ticket INT AUTO_INCREMENT,
   message TEXT NOT NULL,
   reponse TEXT,
   statut VARCHAR(50) NOT NULL DEFAULT 'ouvert',
   date_creation DATETIME NOT NULL,
   sujet VARCHAR(100) NOT NULL,
   id_compte INT NOT NULL,
   PRIMARY KEY(id_ticket),
   FOREIGN KEY(id_compte) REFERENCES compte(id_compte)
);

CREATE TABLE creneau(
   id_creneau INT AUTO_INCREMENT,
   date_creneau DATE NOT NULL,
   heure_debut TIME NOT NULL,
   heure_fin TIME NOT NULL,
   poste VARCHAR(50) NOT NULL,
   id_compte INT NOT NULL,
   PRIMARY KEY(id_creneau),
   FOREIGN KEY(id_compte) REFERENCES compte(id_compte)
);

CREATE TABLE faq(
   id_faq INT AUTO_INCREMENT,
   question VARCHAR(250) NOT NULL,
   reponse TEXT NOT NULL,
   PRIMARY KEY(id_faq)
);

CREATE TABLE reservation(
   id_reservation INT AUTO_INCREMENT,
   debut_sejour DATE NOT NULL,
   fin_sejour DATE NOT NULL,
   nb_personne INT NOT NULL,
   animal_compagnie BOOLEAN NOT NULL,
   date_reservation DATETIME NOT NULL,
   prix_sejour DECIMAL(19,4) NOT NULL,
   etat_reservation VARCHAR(50) NOT NULL DEFAULT  'en_attente',
   id_coupon_promo INT,
   id_hebergement INT NOT NULL,
   id_compte INT NOT NULL,
   PRIMARY KEY(id_reservation),
   FOREIGN KEY(id_coupon_promo) REFERENCES coupon_promo(id_coupon_promo),
   FOREIGN KEY(id_hebergement) REFERENCES hebergement(id_hebergement),
   FOREIGN KEY(id_compte) REFERENCES compte(id_compte)
);

CREATE TABLE photo(
   id_photo INT AUTO_INCREMENT,
   legende VARCHAR(250) NOT NULL,
   fichier_img VARCHAR(250) NOT NULL,
   id_categorie_photo INT NOT NULL,
   id_hebergement INT NOT NULL,
   PRIMARY KEY(id_photo),
   UNIQUE(fichier_img),
   FOREIGN KEY(id_categorie_photo) REFERENCES categorie_photo(id_categorie_photo),
   FOREIGN KEY(id_hebergement) REFERENCES hebergement(id_hebergement)
);

CREATE TABLE avis(
   id_avis INT AUTO_INCREMENT,
   note INT NOT NULL,
   commentaire VARCHAR(1000) NOT NULL,
   date_avis DATE NOT NULL,
   est_valide BOOLEAN NOT NULL DEFAULT FALSE,
   id_reservation INT NOT NULL,
   PRIMARY KEY(id_avis),
   UNIQUE(id_reservation),
   FOREIGN KEY(id_reservation) REFERENCES reservation(id_reservation)
);

CREATE TABLE paiement(
   id_paiement INT AUTO_INCREMENT,
   montant DECIMAL(19,4) NOT NULL,
   date_paiement DATETIME NOT NULL,
   moyen_paiement VARCHAR(50) NOT NULL,
   statut_paiement VARCHAR(50) NOT NULL DEFAULT 'en_attente',
   ref_transaction VARCHAR(100),
   id_reservation INT NOT NULL,
   PRIMARY KEY(id_paiement),
   UNIQUE(ref_transaction),
   FOREIGN KEY(id_reservation) REFERENCES reservation(id_reservation)
);

CREATE TABLE inclus(
   id_reservation INT,
   id_activite INT,
   nb_participants INT NOT NULL,
   PRIMARY KEY(id_reservation, id_activite),
   FOREIGN KEY(id_reservation) REFERENCES reservation(id_reservation),
   FOREIGN KEY(id_activite) REFERENCES activite(id_activite)
);

CREATE TABLE coute(
   id_hebergement INT,
   id_saison INT,
   prix DECIMAL(19,4) NOT NULL,
   PRIMARY KEY(id_hebergement, id_saison),
   FOREIGN KEY(id_hebergement) REFERENCES hebergement(id_hebergement),
   FOREIGN KEY(id_saison) REFERENCES saison(id_saison)
);
