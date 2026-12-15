// Pré-rendu des pages React (HM-17), lancé par « npm run build » après le build de Vite.
// Écrit build/<page>/index.html pour chaque page : texte complet, titre, description et image de partage.
// Les pages viennent des index.json : un nouvel article ou une nouvelle fiche est pris tout seul.
// build/index.html reste aussi la réponse de nginx pour toute adresse inconnue (voir le script sous #root).
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const SITE = 'https://hammer-marteau.com'
const racine = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sortie = join(racine, 'build')
const temp = join(racine, 'node_modules', '.prerendu')

const echapper = (t) => t.replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Remplace un passage qui doit exister : si index.html change, le build s'arrête au lieu de sortir une page fausse.
const remplacer = (texte, motif, valeur) => {
  if (!motif.test(texte)) throw new Error(`Pré-rendu : ${motif} introuvable dans index.html`)
  return texte.replace(motif, () => valeur)
}

const lire = (url) => {
  const fichier = join(sortie, url)
  return existsSync(fichier) ? readFileSync(fichier, 'utf8') : undefined
}

await build({
  root: racine,
  logLevel: 'warn',
  build: { ssr: 'src/entree-serveur.jsx', outDir: temp, emptyOutDir: true, copyPublicDir: false },
})
const { pages, rendre } = await import(pathToFileURL(join(temp, 'entree-serveur.js')).href)
const modele = readFileSync(join(sortie, 'index.html'), 'utf8')

for (const { chemin, description, image, type, versions, langue, region, texteImage } of pages(lire)) {
  const { html, donnees } = rendre(chemin, lire)
  // React place <title> et les préchargements d'images en tête du texte : leur place est dans <head>.
  const tete = html.match(/^(?:<link[^>]*>|<title>[^<]*<\/title>)*/)[0]
  const corps = html.slice(tete.length)
  const titre = html.match(/<title>([^<]*)<\/title>/)?.[1]
  if (!titre) throw new Error(`Pré-rendu : pas de titre pour ${chemin}`)
  if (['Chargement…', 'Erreur 404', 'Loading…', 'Error 404'].some((t) => corps.includes(t))) throw new Error(`Pré-rendu : contenu manquant pour ${chemin}`)

  let page = modele
  page = remplacer(page, /<title>[^<]*<\/title>/, `<title>${titre}</title>`)
  page = remplacer(page, /(<meta property="og:title" content=")[^"]*"/, `<meta property="og:title" content="${echapper(titre)}"`)
  page = remplacer(page, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${SITE}${chemin}"`)
  if (type) page = remplacer(page, /<meta property="og:type" content="[^"]*"/, `<meta property="og:type" content="${type}"`)
  if (description) {
    page = remplacer(page, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${echapper(description)}"`)
    page = remplacer(page, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${echapper(description)}"`)
  }
  // Version anglaise (HM-30) : langue de la page et de l'aperçu de lien.
  if (langue) page = remplacer(page, /<html lang="fr"/, `<html lang="${langue}"`)
  if (region) page = remplacer(page, /<meta property="og:locale" content="[^"]*"/, `<meta property="og:locale" content="${region}"`)
  if (texteImage) page = remplacer(page, /<meta property="og:image:alt" content="[^"]*"/, `<meta property="og:image:alt" content="${echapper(texteImage)}"`)
  if (image) {
    page = remplacer(page, /<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${SITE}${image}"`)
    // Dimensions et texte de l'image commune : faux pour une autre image.
    page = page.replace(/\s*<meta property="og:image:(?:width|height|alt)"[^>]*>/g, '')
  }
  const liens = [
    ...Object.entries(versions || {}).map(([l, c]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${c}" />`),
    ...(tete.match(/<link[^>]*>/g) || []),
  ].join('\n    ')
  page = remplacer(page, /<\/head>/, `  <link rel="canonical" href="${SITE}${chemin}" />\n    ${liens}\n  </head>`)
  // « < » protégé : un article qui contiendrait </script> ne peut pas fermer la balise.
  const json = JSON.stringify(donnees).replace(/</g, '\\u003c')
  page = remplacer(page, /<div id="root"><\/div>/, `<div id="root" data-chemin="${chemin}">${corps}</div>\n    <script type="application/json" id="donnees">${json}</script>`)

  const fichier = join(sortie, chemin, 'index.html')
  mkdirSync(dirname(fichier), { recursive: true })
  writeFileSync(fichier, page)
  console.log(`Pré-rendu : ${chemin} (${Math.round(page.length / 1024)} Ko)`)
}
rmSync(temp, { recursive: true, force: true })
