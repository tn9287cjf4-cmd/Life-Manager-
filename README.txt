LIFE MANAGER — VERSION OPTIMISÉE v9.0
=====================================

UNE PWA PERSONNELLE POUR ORGANISER SA VIE
==========================================

NOUVEAUTÉS v9.0
---------------
✅ Mode sombre automatique ( suit les préférences système )
✅ Bouton pour basculer entre thème clair/sombre
✅ Export / Import JSON de sécurité
✅ Navigation simplifiée avec menu "Plus"
✅ Code restructuré et optimisé (plus rapide et maintenable)
✅ Service worker amélioré (meilleur mode hors-ligne)
✅ Animations et transitions fluides
✅ Accessibilité améliorée
✅ Design responsive optimisé

FONCTIONNALITÉS
---------------
🏡 Tableau de bord avec résumé rapide
🍝 100+ recettes avec recherche par ingrédients du frigo
🛒 Liste de courses intelligente
💸 Budget mensuel et suivi des dépenses
🧾 Factures récurrentes avec rappels automatiques
💰 Suivi d'épargne avec graphique 6 mois
✅ Gestion de tâches simple et efficace
⚙️ Export/import de sauvegarde JSON
🌙 Mode sombre

INSTALLATION SUR IPHONE
-----------------------
1. Héberger ce dossier sur un site HTTPS
2. Ouvrir l'adresse dans Safari
3. Partager → "Sur l'écran d'accueil"
4. Ajouter

DONNÉES & SAUVEGARDE
--------------------
⚠️ Les données sont stockées localement (localStorage)
⚠️ Elles NE SONT PAS synchronisées automatiquement
⚠️ PENSE À EXPORTER RÉGULIÈREMENT (onglet Réglages)

Pour exporter : Réglages → "Exporter mes données (JSON)"
Pour importer : Réglages → "Importer des données"

STRUCTURE DES FICHIERS
----------------------
index.html           — Structure HTML sémantique
styles.css           — Styles avec variables CSS (thèmes)
app.js               — Logique application restructurée
recipes.js           — Bibliothèque de recettes
sw.js                — Service worker PWA optimisé
manifest.webmanifest — Manifest PWA
icon.svg             — Icône de l'application

COMPATIBILITÉ
-------------
✅ Chrome / Edge (Android & Desktop)
✅ Safari (iOS & macOS)
✅ Firefox
✅ Mode hors-ligne complet

VERSION
-------
v9.0.0 — Optimisation complète

NOUVEAU EN V9.1 — FRIGO
-----------------------
- Onglet Frigo dédié (🧊) dans la navigation.
- Enregistrement des articles avec quantité, date de péremption et emoji.
- Tri automatique par date de péremption la plus proche.
- Badges de statut : à consommer vite (≤ 3 jours), expire aujourd'hui, expiré.
- Compteur "à consommer vite" et alerte au démarrage de l'app.
- Bouton "Utiliser mes articles dans les recettes" qui remplit
  automatiquement la recherche "Que cuisiner avec mon frigo ?".
- Les données existantes sont conservées : la nouvelle collection
  fridgeItems est ajoutée à la clé de stockage existante sans écrasement.
