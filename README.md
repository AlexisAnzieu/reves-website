<div align="center">

<img src="https://user-images.githubusercontent.com/11615615/163467685-af5fb8fe-9199-401f-9362-8c06b14a56ae.png" alt="Logo de Reve.s" width="240">

# Reve.s

**Où la fête rencontre l'engagement social.**

[**reve-s.net**](https://reve-s.net) · Initiative [h2t.club](https://www.h2t.club)

<img src="docs/screenshot.jpg" alt="Page d'accueil de Reve.s" width="820">

</div>

## Le projet

Reve.s est un OBNL qui organise des événements musicaux. Au moment de payer son billet, chacun choisit : payer en dollars, ou payer en temps donné à une association.

Le site présente le projet, les associations et leurs activités, et publie les [dons reversés](https://reve-s.net/donations).

## Démarrer

Il faut Node.js 22 et Yarn 1, ainsi qu'un accès au CMS Directus qui contient les associations.

```bash
git clone https://github.com/AlexisAnzieu/reves-website.git
cd reves-website
yarn install
cp .env.example .env.local   # à compléter
yarn dev                     # http://localhost:3000
```

| Variable | Rôle |
| --- | --- |
| `DIRECTUS_TOKEN` | Jeton de lecture du CMS |

## Organisation

```text
pages/index.tsx         Présentation
pages/associations/     Associations et leurs activités
pages/donations.tsx     Dons reversés et reçus
components/             Menu et pied de page
helpers/directus.ts     Accès au CMS
```

## Sous le capot

Next.js 12, React 18, Chakra UI, Directus, Chart.js, Vercel.

## Contact

[allo@reve-s.net](mailto:allo@reve-s.net)
