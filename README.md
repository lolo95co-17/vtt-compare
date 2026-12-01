# 🚵 VTT Compare

App web minimale pour **comparer des VTT réels** (fiches constructeur 2024, taille L) avec :

- un **assistant de chat** propulsé par l'API Mistral via le **SDK TypeScript officiel** (`@mistralai/mistralai`), modèle `mistral-small-latest` ;
- un **tableau comparatif** (débattements, géométrie, poids, prix, équipement…) ;
- une **modélisation 3D paramétrique** (Three.js) : le squelette de chaque vélo est calculé à partir de ses vraies cotes de géométrie (reach, stack, angle de direction, empattement, base, BB drop), avec animation des débattements.

La clé API `MISTRAL_API_KEY` est **uniquement côté serveur** (jamais exposée au navigateur) : le front appelle `/api/chat`, qui interroge l'API Mistral.

## VTT inclus

Santa Cruz Hightower 3, Ibis Ripmo V2S, Yeti SB140, Specialized Stumpjumper EVO, Canyon Spectral 125, Trek Fuel EX, Orbea Rallon, Commencal Meta AM 29, YT Torque 29, Transition Spur.

> Données constructeur (géométrie vérifiée via [Geometry Geeks](https://geometrygeeks.bike)), taille L. Prix et poids indicatifs — à vérifier avant achat.

## Installation

```bash
npm install
cp .env.example .env
# puis renseignez votre clé dans .env : https://console.mistral.ai/api-keys
```

## Exécution locale

```bash
npm run dev
# → http://localhost:3000
```

ou sans watch :

```bash
npm start
```

## Structure

```
server/
  index.ts        # Express + SDK Mistral (POST /api/chat, GET /api/bikes)
  data/bikes.ts   # base de données réelle des VTT (injectée dans le prompt du chat)
public/
  index.html      # interface (chat + comparateur + viewer 3D)
  app.js          # logique UI
  bike3d.js       # modèle 3D paramétrique (Three.js)
```

## Vérifications

```bash
npm run typecheck
```
