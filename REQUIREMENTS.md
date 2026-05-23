# Requirements — Quiz de Personnalité Café
## Basecamp Coffee × "Quelle est ta personnalité café ?"

---

## 1. Personnalités & Pairings Café

| Personnalité | Café | Tagline |
|-------------|------|---------|
| 🔥 Aventurier Audacieux | Double Espresso | "Tu vis pour l'intensité" |
| 🍬 Enthousiaste Sucré | Latte Caramel | "La vie est trop courte pour l'amertume" |
| 🧘 Minimaliste Zen | Café Noir Single Origin | "Simple. Pur. Parfait." |
| ☕ Papillon Social | Cappuccino | "Le café est meilleur en bonne compagnie" |

---

## 2. Affichage du Résultat

**Option A — Recommandation unique.**
À la fin du quiz, l'utilisateur voit UNE seule personnalité (celle qui revient le plus dans ses réponses) + la recommandation café associée.

Exemple : *"Tu es un Aventurier Audacieux ! Ton café : Double Espresso."*

---

## 3. Style Visuel

**Mix Style 3 (Sombre & Dramatique) + Style 4 (Chaleureux & Cosy)**

- Fond sombre (type #111 ou #0F0D0A)
- Accents chauds : tons dorés, caramel, ambre (#C9A96E, #E8B97A)
- Typographie élégante : Playfair Display pour les titres, Inter pour le corps
- Bordures subtiles, pas de couleurs criardes
- Ambiance : "café intimiste avec des bougies et du bois sombre"
- Cards avec bordures légèrement dorées sur fond sombre
- Options de réponse : fond sombre, highlight doré au survol/sélection

---

## 4. Images

Une image par personnalité, déjà téléchargées dans `public/` :

| Personnalité | Fichier |
|-------------|---------|
| Aventurier Audacieux | `espresso.jpg` |
| Enthousiaste Sucré | `caramel-latte.jpg` |
| Minimaliste Zen | `black-coffee.jpg` |
| Papillon Social | `cappuccino.jpg` |

---

## 5. Icônes

Utiliser des icônes **Lucide React** — minimalistes et élégantes, s'intègrent parfaitement dans le thème sombre/chaud. Pas d'emojis dans l'interface.

---

## 6. Questions & Réponses

⚠️ **Important :** Les réponses doivent être mélangées aléatoirement — aucune personnalité ne doit apparaître systématiquement en première position.

---

### Question 1 : C'est le weekend — qu'est-ce que tu fais ?

| Réponse | Personnalité |
|---------|-------------|
| Je pars explorer quelque chose de nouveau | Aventurier Audacieux |
| Je reste chez moi, au chaud, dans mon cocon | Enthousiaste Sucré |
| Je lis ou je médite en silence | Minimaliste Zen |
| Je retrouve des amis, plus on est mieux c'est | Papillon Social |

---

### Question 2 : Tu pars en voyage — tu choisis quoi ?

| Réponse | Personnalité |
|---------|-------------|
| Une destination insolite et un peu risquée | Aventurier Audacieux |
| Un hôtel cosy avec spa et room service | Enthousiaste Sucré |
| Un voyage culturel, musées et architecture | Minimaliste Zen |
| Une ville animée avec des amis | Papillon Social |

---

### Question 3 : Ta playlist idéale pour travailler ?

| Réponse | Personnalité |
|---------|-------------|
| Rock ou électro qui donne de l'énergie | Aventurier Audacieux |
| Lo-fi ou jazz doux en fond | Enthousiaste Sucré |
| Silence total ou sons naturels | Minimaliste Zen |
| Musique pop ou ce que les collègues ont mis | Papillon Social |

---

### Question 4 : Tu arrives dans un nouveau café — tu fais quoi ?

| Réponse | Personnalité |
|---------|-------------|
| Tu demandes leur spécialité la plus originale | Aventurier Audacieux |
| Tu commandes ton préféré habituel + un gâteau | Enthousiaste Sucré |
| Tu observes, tu lis la carte en détail avant de choisir | Minimaliste Zen |
| Tu engages la conversation avec le barista | Papillon Social |

---

### Question 5 : C'est lundi matin — comment tu te sens ?

| Réponse | Personnalité |
|---------|-------------|
| Motivé(e) — nouvelle semaine, nouvelles opportunités | Aventurier Audacieux |
| Tu as besoin de ton rituel comfort avant tout | Enthousiaste Sucré |
| Focalisé(e) — tu as ta liste, tu suis le plan | Minimaliste Zen |
| Tu checkes les messages pour voir ce que font les autres | Papillon Social |

---

## 7. Logique de Calcul

- Chaque réponse donne +1 point à une personnalité
- À la fin des 5 questions, on affiche la personnalité avec le plus de points
- En cas d'égalité : afficher la première personnalité à égalité
- Les réponses sont **mélangées aléatoirement** à l'affichage (shuffle)

---

## 8. Call-to-Action sur la Page Résultat

Après l'affichage du résultat, ajouter un encart CTA :

> ☕ **-20% sur ton [nom du café] cette semaine**
> "Viens tester ta personnalité café dans ton Basecamp Coffee local. Offre valable 7 jours."
> **[Trouver mon Basecamp]** ← bouton CTA

- Le nom du café dans le CTA s'adapte dynamiquement au résultat (ex: "ton Double Espresso")
- Style : encart chaud/doré, légèrement mis en valeur sur le fond sombre
- Bouton qui redirige vers la page de localisation Basecamp Coffee

---

## 9. Pages à Construire

1. **Page d'accueil** — Titre, description courte, bouton "Commencer le quiz"
2. **Page quiz** — Une question à la fois, barre de progression, réponses mélangées
3. **Page résultat** — Personnalité, image, nom du café, tagline, CTA -20%, bouton "Recommencer"
