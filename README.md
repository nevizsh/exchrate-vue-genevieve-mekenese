# 👛 ExchRate : Taux de changes
Contexte : Lors d'un voyage d'affaires, le dirigeant de l'entreprise a remarqué que le tableau d'affichage des devises à l'aéroport de La Tontouta se limite à une simple feuille imprimée, sans données actualisées en temps réel. Saisissant une opportunité, il envisage de proposer à la banque concernée un tableau d’affichage numérique, capable d’afficher en temps réel les taux de change des différentes devises. Ce tableau pourrait également être consulté à distance par un agent bancaire, qui pourrait y saisir la somme en francs pacifiques (XPF) que le client souhaite convertir.

## 📍 Objectif
Représenter un tableau numérique d'affichage des devises. Affichage de la valeur de chaque devise étrangère pour une somme données en francs pacifiques (XPF).

## 🛠️ Technologies

- [Vue.js 3](https://vuejs.org/) — Option API et Composition API
- [Vue Router](https://router.vuejs.org/) — navigation entre les deux vues
- [ExchangeRate API](https://www.exchangerate-api.com/) — taux de change en temps réel
- [FlagCDN](https://flagcdn.com/) — drapeaux des pays

## 🚀 Setup

```bash
# Cloner le projet
git clone https://github.com/ton-pseudo/ExchRate.git
cd ExchRate

# Installer les dépendances
npm install

# Créer le fichier de configuration (ne jamais commiter ce fichier)
echo "VITE_API_KEY=ta_clé_ici" > .env.local

# Lancer le serveur de développement
npm run serve

# Compile et minifie pour la production
npm run build
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
