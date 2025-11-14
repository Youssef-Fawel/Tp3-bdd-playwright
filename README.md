# TP3 – BDD (Behavior Driven Development) avec Playwright

## Description du Projet
Ce TP démontre l'utilisation du **BDD (Behavior Driven Development)** avec Playwright et Cucumber. Cette approche permet d'écrire des tests en langage naturel (Gherkin) compréhensibles par tous les membres de l'équipe : développeurs, testeurs et responsables produit.

## Objectifs Réalisés
✅ Compréhension des principes du BDD  
✅ Maîtrise de la syntaxe Gherkin (Feature, Scenario, Given/When/Then)  
✅ Configuration de Cucumber avec Playwright  
✅ Écriture de scénarios Gherkin et leurs step definitions  
✅ Utilisation des hooks Before et After pour gérer le contexte de test  
✅ Tests lisibles et orientés comportement métier  

## Concept du BDD

### Le BDD (Behavior Driven Development)
Le BDD est une approche qui décrit le comportement attendu d'une application à travers des scénarios exprimés dans un langage naturel. Les tests deviennent lisibles par tous les membres de l'équipe.

### Syntaxe Gherkin
- **Feature** : Fonctionnalité à tester
- **Scenario** : Cas de test spécifique
- **Given** : Contexte initial (état de départ)
- **When** : Action effectuée
- **Then** : Résultat attendu
- **And** : Étape supplémentaire

## Architecture BDD

Le projet sépare :
- **features/** : Fichiers .feature contenant les scénarios Gherkin
- **features/step_definitions/** : Fichiers .ts implémentant les steps avec Playwright
- **Hooks** : Before et After pour initialiser et nettoyer le contexte

## Scénarios Réalisés

### 1. Ajouter une tâche
Navigation, ajout et vérification de la visibilité

### 2. Supprimer une tâche
Ajout, suppression et vérification de la disparition

### 3. Marquer une tâche comme terminée
Ajout, cochage et vérification de la classe CSS completed

## Avantages du BDD Démontrés

✅ **Communication** : Langage commun entre équipes techniques et métier  
✅ **Documentation vivante** : Les tests servent de documentation  
✅ **Clarté** : Scénarios explicites et compréhensibles  
✅ **Réutilisabilité** : Step definitions réutilisables entre scénarios  
✅ **Focus métier** : Tests centrés sur le comportement utilisateur  

## Commandes

```powershell
# Installation initiale
npm init playwright@latest
npm install --save-dev @cucumber/cucumber ts-node typescript

# Exécuter les tests Cucumber
npx cucumber-js --require-module ts-node/register --require features/step_definitions/**/*.ts

# Exécuter tous les tests (si configuré)
npm test

# Générer le rapport HTML
npm run report
