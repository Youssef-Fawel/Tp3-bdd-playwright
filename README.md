# TP3 – BDD (Behavior Driven Development) avec Playwright

## Description du Projet
Ce TP démontre l'utilisation du **BDD (Behavior Driven Development)** avec Playwright et Cucumber. Cette approche permet d'écrire des tests en langage naturel (Gherkin) compréhensibles par tous les membres de l'équipe (développeurs, testeurs, product owners).

## Objectifs Réalisés
✅ Écriture de scénarios de test en langage Gherkin (Given/When/Then)  
✅ Implémentation des step definitions avec Playwright  
✅ Intégration de Cucumber avec Playwright  
✅ Tests lisibles et orientés comportement métier  
✅ Collaboration facilitée entre équipes techniques et non-techniques  

## Concept du BDD

Le BDD utilise le format **Gherkin** pour décrire les scénarios de test en langage naturel :

### Syntaxe Gherkin
- **Feature** : Fonctionnalité à tester
- **Scenario** : Cas de test spécifique
- **Given** : Contexte initial (état de départ)
- **When** : Action effectuée
- **Then** : Résultat attendu
- **And** : Étape supplémentaire

### Exemple de Feature
Les scénarios décrivent le comportement attendu de l'application de manière claire et structurée, permettant à tous les membres de l'équipe de comprendre ce qui est testé.

## Architecture BDD

Le projet sépare :
- **Features** (.feature) : Scénarios en Gherkin
- **Step Definitions** (.ts) : Implémentation technique avec Playwright
- **Page Objects** : Encapsulation des interactions (si utilisé avec POM)

## Avantages du BDD Démontrés

✅ **Communication** : Langage commun entre équipes techniques et métier  
✅ **Documentation vivante** : Les tests servent de documentation  
✅ **Clarté** : Scénarios explicites et compréhensibles  
✅ **Réutilisabilité** : Step definitions réutilisables entre scénarios  
✅ **Focus métier** : Tests centrés sur le comportement utilisateur  

## Commandes

```powershell
# Installer les dépendances
npm install

# Exécuter tous les tests Cucumber
npm test

# Exécuter avec rapport détaillé
npm run test:cucumber

# Générer le rapport HTML
npm run report
