# CinéVillage – Mini-Projet Cinéma

# Description
CinéVillage est une application web développée dans le cadre du mini-projet Cinéma de SUPINFO.  
Elle permet à un cinéma local de présenter ses films à l’affiche et d’attirer un public plus jeune grâce à une interface moderne, simple et intuitive.  

Le projet consomme l’API OMDb (Open Movie Database) pour récupérer dynamiquement les informations des films, telles que : posters, résumés, acteurs, notes IMDb et date de sortie DVD.  
Toutes les pages sont interactives et mises à jour en temps réel grâce à des scripts JavaScript.


# Fonctionnalités clés
- Page d’accueil (`index.html`)
  - Affichage des films tendances (minimum 3 films)  
  - Poster, titre et résumé pour chaque film  
  - Bouton “Charger plus”  
  - Lien vers la page détails (`movie.html`)  

- Page de recherche (`search.html`)
  - Barre de recherche en temps réel (résultats instantanés sans rechargement)  
  - Affichage des résultats avec poster et titre  
  - Lien vers la page détails d’un film  
  - Bouton “Charger plus” pour pagination  

- Page de détails (`movie.html`)
  - Affichage complet des informations d’un film : titre, poster, résumé, genre, acteurs, notes IMDb, date DVD formatée en français  
  - Navigation fluide pour revenir à la page précédente  

- Navigation et interface
  - Barre de navigation commune sur toutes les pages  
  - Interface responsive et mobile-first  


# Technologies utilisées
- HTML5 / CSS3 : structure et mise en forme du site  
- JavaScript (ES Modules) : logique front-end, appels API et mise à jour dynamique  
- API OMDb : récupération des informations de films  
- Live Server (VS Code) : serveur HTTP local pour tester et lancer l’application  


# Architecture du projet
# Pages HTML
- index.html : page d’accueil avec films tendances  
- search.html : page de recherche en temps réel  
- movie.html : page de détails d’un film  

# Scripts JavaScript
- js/api.js : gère tous les appels à l’API OMDb  
- js/utils.js : fonctions utilitaires (formatage, liens, gestion erreurs)  
- js/index.js / js/search.js / js/movie.js : logique spécifique à chaque page  

# CSS
- css/style.css : styles communs, responsive  


# Lancement du projet avec Live Server
1. Ouvrir le dossier du projet avec Visual Studio Code 
2. Installer l’extension Live Server si ce n’est pas déjà fait  
3. Faire un clic droit sur `index.html` ensuite Open with Live Server  
4. Le navigateur s’ouvre automatiquement avec l’adresse locale (ex. `http://127.0.0.1:5500/index.html`)  
5. Naviguer librement entre les pages : accueil, recherche, détails  
 
# Difficultés rencontrées
- Gestion des appels API et des erreurs  
- Recherche en temps réel sans rechargement  
- Mise en place d’une interface responsive sur mobile et desktop  
- Structuration du code JavaScript par page pour améliorer la maintenabilité  


# Perspectives et améliorations
- Traduction multilingue  
- Gestion des favoris ou listes personnalisées  
- Système de recommandations ou tendances  
- Optimisation des performances via cache  



# Dépôt GitHub
  
https://github.com/ExauceAKPODE/CineVillage
