Table des matières
1.Introduction
2.Prérequis
4.Réalisation de l'application
5.Structure du projet


Introduction
CinéNova est une application web de réservation de billets de cinéma développée avec React.js.
Elle permet aux utilisateurs de consulter les films, choisir une séance, sélectionner leurs places et confirmer leur réservation.

Prérequis

Node.js |npm|Visual Studio Code|React.js||Vite|React Router DOM|TMDB API|Navigateur Web (Google Chrome)

 1.Création du projet React avec Vite
    npm create vite@latest cinema-reservation -- --template react
    ![Création du projet](image.png)
 2.installer bootstrap 
  ![alt text](<Capture d'écran 2026-12-13 130054.png>)
 3.Installation de React Router DOM
  ![alt text](<Capture d'écran 2026-12-10 125859.png>)
 4.Installation d'Axios
  ![alt text](<Capture d'écran 2026-12-13 130048.png>)
 5.Ajouter cette ligne dans le fichier main.jsx
  import 'bootstrap/dist/css/bootstrap.min.css';

Structure du projet

Le projet CinéNova est organisé en plusieurs dossiers et fichiers afin de faciliter le développement et la gestion du code.

- `src/` : contient le code source de l'application.
- `pages/` : contient les différentes pages.
- `components/` : contient les composants réutilisables.
- `App.jsx` : définit les routes de l'application.
- `main.jsx` : point d'entrée de l'application.
Création du Layout et de la Navbar
 Le composant Layout est utilisé pour organiser la structure générale de l'application CinéNova. Il contient une barre de navigation (Navbar) qui permet à l'utilisateur d'accéder aux différentes pages de l'application, ainsi qu'un pied de page (Footer).

Pour assurer la navigation entre les différentes pages, j'ai utilisé React Router DOM. Le composant NavLink permet de créer des liens de navigation, tandis que Outlet permet d'afficher le contenu de la page correspondant à la route sélectionnée.

Cette organisation permet de conserver une structure commune entre les différentes pages et facilite la navigation dans l'application.
![alt text](image-1.png)

Création de la page d'accueil (Home)


La page d'home représente la première interface visible par l'utilisateur lorsqu'il accède à l'application CinéNova.

J'ai développé un composant `Home.jsx` qui permet de récupérer et d'afficher les films à partir de l'API TMDB (The Movie Database).

Pour communiquer avec cette API, j'ai utilisé la bibliothèque Axios afin d'effectuer une requête HTTP et récupérer les données des films, notamment leurs titres, leurs affiches et leurs descriptions.

Cette page permet à l'utilisateur de découvrir les films disponibles et de choisir celui qu'il souhaite réserver.
![alt text](image-2.png)
l'url(https://ghibliapi.vercel.app/films)

Création de la page de réservation
J'ai créé un composant Reservation.jsx qui permet à l'utilisateur de réserver une place pour le film qu'il a choisi.
Cette page permet de sélectionner une date, une séance et les sièges souhaités. Elle représente l'étape principale du processus de réservation.
import { useState } from "react";
![alt text](image-3.png)
J'ai utilisé le Hook useState de React pour gérer les informations de la réservation. Il permet de stocker et de mettre à jour les données sélectionnées par l'utilisateur.

Dans mon application, j'ai utilisé plusieurs états :

film : pour stocker le film sélectionné.

date : pour stocker la date de réservation.

heure : pour stocker l'heure de la séance.

sieges : pour stocker la liste des sièges sélectionnés.

![alt text](image-4.png)
J'ai utilisé le Hook useLocation de React Router DOM pour récupérer les informations du film envoyé depuis la page précédente.

La propriété location.state?.film permet de récupérer le film sélectionné et de l'afficher automatiquement dans le formulaire de réservation.

Confirmation de la réservation
J'ai créé la fonction confirmer() pour vérifier que tous les champs obligatoires sont remplis.

Si une information manque, un message d'alerte s'affiche. Sinon, j'utilise le Hook useNavigate pour rediriger l'utilisateur vers la page /confirmation.

Les données de la réservation (film, date, heure et sièges) sont transmises à la page de confirmation à travers state.