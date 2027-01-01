-- COMPTES 
INSERT INTO compte (nom, prenom, email, role, mot_de_passe, telephone, secret_2fa)
VALUES 
('Dutoit', 'Paul', 'dutoitp@gmail.fr', 'client', '*****', '0612345678', NULL),
('Fumiere', 'Frederic', 'fumieref@gmail.fr', 'admin', '$2b$10$Q0KTaw8/IwkPjj.Nqlmk6uAYPgu6Vut7y4Vw0qU.htCBIAnXUnSRq', '0712345678', NULL);

-- HEBERGEMENTS
INSERT INTO hebergement (capacite, accepte_animaux, nom, gamme, description)
VALUES
(6, FALSE, 'Chalet Lavande', 'premium', 'Niché au cœur des pins, le Chalet Lavande accueille jusqu''à 6 personnes dans un cadre calme et chaleureux. Il dispose de 3 chambres, d''une salle d''eau, d''un coin cuisine équipé et d''une grande terrasse en bois avec salon de jardin, idéale pour les repas en plein air. Climatisation et télévision pour un séjour tout confort, à deux pas de la piscine et des aires de jeux.'),
(4, FALSE, 'Cottage Coquelicot', 'standard', 'Lumineux et moderne, le Cottage Coquelicot peut accueillir jusqu''à 4 personnes. Il comprend 2 chambres, une salle de bain avec douche, un WC séparé et une cuisine ouverte sur un séjour confortable. Sa terrasse couverte, orientée plein sud, offre une vue dégagée sur le lac. Climatisation incluse, idéal pour un séjour en famille ou entre amis.'),
(6, TRUE, 'Emplacement Bleuet', 'standard', 'Spacieux et ombragé, l''Emplacement Bleuet offre 120 m² pour installer votre tente, caravane ou camping-car, jusqu''à 6 personnes. Il est équipé d''un branchement électrique et d''un point d''eau à proximité. Une aire de vidange pour camping-car se trouve à l''entrée du camping. Vos animaux de compagnie sont les bienvenus !');

INSERT INTO logement (id_hebergement, nb_chambre, nb_douche, nb_wc, climatisation, tv, surface_habitable)
VALUES
(1, 3, 1, 2, TRUE, TRUE, 60),
(2, 2, 1, 1, TRUE, TRUE, 40);

INSERT INTO emplacement (id_hebergement, electricite, point_eau, vidange_cc, surface_terrain)
VALUES 
(3, TRUE, TRUE, FALSE, 120);

-- PHOTOS
INSERT INTO categorie_photo (nom)
VALUES ('Extérieur'), ('Intérieur');

INSERT INTO photo (legende, fichier_img, id_categorie_photo, id_hebergement)
VALUES
('Terrasse en bois du Chalet Lavande', '/images/chalet-lavande-terrasse.jpg', 1, 1),
('Façade et terrasse couverte du Cottage Coquelicot', '/images/facade-cottage-coquelicot.jpg', 1, 2),
('Emplacement Bleuet ombragé avec une caravane installée', '/images/emplacement-bleuet-caravane.jpg', 1, 3);

-- SAISON
INSERT INTO saison (nom, date_debut, date_fin)
VALUES
('Haute saison', '2027-07-01', '2027-08-31'),
('Basse saison printemps', '2027-04-01', '2027-06-30'),
('Basse saison automne', '2027-09-01', '2027-10-31');

INSERT INTO coute (id_hebergement, id_saison, prix)
VALUES
(1, 1, 160),
(1, 2, 85),
(1, 3, 85),
(2, 1, 110),
(2, 2, 60),
(2, 3, 60),
(3, 1, 40),
(3, 2, 25),
(3, 3, 25);

-- RESERVATION
INSERT INTO reservation (debut_sejour, fin_sejour, nb_personne, animal_compagnie, date_reservation, prix_sejour, id_hebergement, id_compte)
VALUES ('2027-07-10', '2027-07-15', 4, FALSE, NOW(), 550, 2, 1);

-- AVIS
INSERT INTO avis (note, commentaire, date_avis, est_valide, id_reservation)
VALUES (4, 'sejour agreable', '2027-07-16', TRUE, 1);

-- ACTIVITES
INSERT INTO activite (nom, prix_personne, description, nb_maxi_participants) 
VALUES 
('Escapade nature à vélo', 18, 'Balade guidée de 3 heures sur les chemins autour du camping. Vélos et casques fournis.', 10),
('Bassin chauffé & solarium', 25, 'Accès à la piscine chauffée et aux transats du solarium pour une demi-journée de détente.', 10),
('Nuit d''observation céleste', 18, 'Soirée guidée sous les étoiles avec un télescope, pour découvrir les planètes et les constellations.',2),
('Session Yoga', 20, 'Séance de yoga en plein air, tous niveaux, pour bien commencer la journée au calme.',2),
('SPA', 25, 'Moment de détente au spa avec jacuzzi, sauna et hammam, pour se ressourcer après une journée nature.',2),
('Location canoë-kayaks', 18, 'Descente de la rivière en canoë ou en kayak, encadrée par un moniteur, gilets fournis.',5),
('Initiation au tir à l''arc', 15, 'Initiation au tir à l''arc avec un moniteur, matériel fourni, accessible dès 8 ans.', 5),
('Sauna', 20, 'Séance de sauna pour se détendre et éliminer la fatigue, serviettes fournies.',2);


UPDATE activite SET image = 'velo.jpg' WHERE id_activite = 1;
UPDATE activite SET image = 'piscine.jpg' WHERE id_activite = 2;
UPDATE activite SET image = 'etoiles.jpg' WHERE id_activite = 3;
UPDATE activite SET image = 'yoga.jpg' WHERE id_activite = 4;
UPDATE activite SET image = 'spa.jpg' WHERE id_activite = 5;
UPDATE activite SET image = 'canoe.jpg' WHERE id_activite = 6;
UPDATE activite SET image = 'tir-arc.jpg' WHERE id_activite = 7;
UPDATE activite SET image = 'sauna.jpg' WHERE id_activite = 8;

-- FAQ

INSERT INTO faq (question, reponse) 
VALUES 
('À quelle heure peut-on arriver ?', 'Les arrivées se font à partir de 15 h, et les départs avant 11 h.'),
('Les animaux sont ils acceptés?', 'Oui nos amis les animaux sont acceptés'),
('Le WIFI est il gratuit?', 'Oui, dans certains hébergements. Vérifiez l''indication sur la fiche de chaque hébergement.');
