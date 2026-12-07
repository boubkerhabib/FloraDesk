# FloraDesk --- Gestion de pépinière & météo agricole

FloraDesk est une application web Front-End conçue pour faciliter la
gestion quotidienne d'une pépinière. Elle permet de consulter un
inventaire de plantes, de gérer les références en stock et de suivre les
conditions météorologiques d'une ville grâce à l'API Open-Meteo.

## Présentation du projet

-   **Projet :** FloraDesk --- Gestion de pépinière & météo agricole
-   **Développeur :** Boubker Habib
-   **Type :** Travail individuel
-   **Technologies :** HTML5, CSS3 et JavaScript Vanilla
-   **Données initiales :** fichier local `plants.json`
-   **API météo :** Open-Meteo

## Fonctionnalités

### 1. Tableau de bord

Le tableau de bord présente des indicateurs calculés à partir de
l'inventaire :

-   Nombre total de plantes (références).
-   Nombre de catégories.
-   Valeur financière du stock, calculée à partir du prix unitaire et de
    la quantité.
-   Nombre de références en stock critique.

Les calculs sont actualisés après les opérations sur l'inventaire.

### 2. Gestion de l'inventaire (CRUD)

-   Chargement initial des plantes depuis `plants.json`.
-   Affichage des plantes sous forme de cartes.
-   Ajout d'une nouvelle plante.
-   Modification d'une plante existante avec formulaire prérempli.
-   Suppression d'une plante après confirmation.
-   Sauvegarde des modifications dans `localStorage`.

### 3. Alerte de stock critique

Une plante est considérée comme étant en stock critique lorsque sa
quantité est inférieure ou égale à **5 unités**. Une indication visuelle
est affichée sur sa carte.

### 4. Recherche, filtrage et tri

-   Recherche par nom de plante.
-   Filtrage par catégorie.
-   Tri par nom (A-Z et Z-A).
-   Tri par prix (croissant et décroissant).
-   Tri par quantité (croissante et décroissante).

### 5. Météo par ville

L'application utilise les services Open-Meteo :

-   Le service de géocodage recherche une ville et retourne ses
    coordonnées.
-   L'API météo récupère les données à partir de la latitude et de la
    longitude.
-   L'interface affiche notamment la température, la vitesse du vent,
    les précipitations et l'humidité.

Aucune clé API n'est nécessaire.

### 6. Interface responsive

L'interface est conçue pour s'adapter aux écrans Desktop, Tablette et
Mobile à l'aide de CSS Flexbox et de Media Queries.

## Technologies utilisées

  Technologie          Utilisation
  -------------------- ----------------------------------------------
  HTML5                Structure et contenu de l'application
  CSS3                 Mise en page, styles et responsive design
  JavaScript Vanilla   DOM, événements, logique métier et CRUD
  Fetch API            Chargement du fichier JSON et appels aux API
  Async / Await        Gestion des opérations asynchrones
  Open-Meteo           Géocodage et données météorologiques
  localStorage         Persistance locale de l'inventaire
  SweetAlert2          Messages de confirmation et de résultat

## Structure du projet

``` text
FloraDesk/
├── index.html
├── plants.json
├── CSS/
│   └── style.css
├── JS/
│   └── script.js
└── assets/
    └── Images/
        └── photo-meteo.avif
```

Adaptez les noms des fichiers dans cette arborescence si votre dépôt
utilise une organisation différente.

## Installation et lancement

1.  Cloner le dépôt :

    ``` bash
    git clone https://github.com/boubkerhabib/FloraDesk.git
    ```

2.  Ouvrir le dossier du projet :

    ``` bash
    cd FloraDesk
    ```

3.  Ouvrir le projet avec Visual Studio Code.

4.  Lancer `index.html` avec une extension de serveur local, par exemple
    **Live Server**.

> Il est recommandé d'utiliser un serveur local plutôt que d'ouvrir
> directement le fichier HTML avec `file://`, afin de permettre le
> chargement de `plants.json` avec `fetch()`.

## Données et persistance

Les données initiales sont stockées dans `plants.json`. Au premier
lancement, l'application charge les plantes et les enregistre dans
`localStorage`. Les opérations d'ajout, de modification et de
suppression mettent ensuite à jour les données sauvegardées dans le
navigateur.

Pour réinitialiser les données locales et recharger les données
initiales, supprimer la clé `plantes` depuis les outils de développement
du navigateur (Application/Storage → Local Storage), puis recharger
l'application.

## API utilisées

-   **Géocodage Open-Meteo :**
    `https://geocoding-api.open-meteo.com/v1/search`
-   **Prévisions Open-Meteo :** `https://api.open-meteo.com/v1/forecast`

Documentation : https://open-meteo.com/

## Pistes d'amélioration

-   Ajouter un état de chargement visible pendant les appels API.
-   Afficher des messages d'erreur et un état vide adaptés.
-   Améliorer la validation des champs et les retours accessibles du
    formulaire.
-   Ajouter un conseil d'entretien basé sur les conditions météo.
-   Mémoriser la dernière ville météo recherchée.
-   Ajouter un export CSV ou un suivi des dates d'arrosage.

## Auteur

**Boubker Habib**\
Projet réalisé dans le cadre de la formation YouCode --- Développement
Full Stack.