# Sebanhubrypie

Sebanhubrypie est un hub de jeux développés en React et JavaScript.

L’application rassemble plusieurs jeux dans une interface commune.

## Jouer en ligne

👉 **[Accéder à Sebanhubrypie](https://sbyspaceopera.github.io/Sebanhubrypie/)**

## Les jeux

| Jeu | Mode | Principe |
| --- | --- | --- |
| Snake | 1 joueur en local | Attrapez autant de nourriture que possible. |
| Échecs | 2 joueurs en local | Affronter un autre joueur sur le même appareil. |
| Dames | 2 joueurs en local | Capturer les pièces adverses et promouvoir ses pions en dames. |
| Démineur | 1 joueur | Révéler les cases de la grille sans toucher une mine. |
| Jeu de la vie | Simulation | Créer une configuration de cellules et observer son évolution. |

### Fonctionnalité

- Un profil local pour personnaliser son pseudo et consulter les compteurs de parties jouées.

**Les données sont conservées dans le navigateur utilisé. Elles ne sont pas partagées entre plusieurs appareils.**

## Installation et lancement en local

### Prérequis

- **Node.js**, avec npm.
- Un navigateur.

Aucune base de données ni configuration supplémentaire n’est nécessaire.

### Récupérer le projet

Cloner le dépôt avec **git** :

```bash
git clone https://github.com/Sbyspaceopera/Sebanhubrypie.git
cd Sebanhubrypie
```

Il est également possible de **télécharger le projet en ZIP depuis GitHub**, de l’extraire et d’ouvrir un terminal dans le dossier contenant `package.json`.

### Installer et démarrer

```bash
npm ci
npm run dev
```

Ouvrir ensuite l’adresse affichée dans le terminal, généralement :

**http://localhost:5173/**

Le terminal doit rester ouvert pendant l’utilisation. Pour arrêter le serveur, appuyer sur **Ctrl + C**.

## Technologies utilisées

Le projet est développé en **React**, avec **Vite**.

## Licence

Le projet est distribué sous licence **GNU GPL v3**. Voir le fichier [LICENSE](LICENSE).
