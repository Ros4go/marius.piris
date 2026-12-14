import { matchGlossary } from './glossary.js'

// Catégorie « C++ dans Unreal » du Bootcamp : la suite de « C++ : les bases ».
// Réflexion et macros, acteurs et composants, joueur et contrôle, collisions et
// communication, animation, combat et interface, puis l'IA. Le contenu se suffit
// à lui-même : aucune question ne suppose un cours ou un projet d'exemple.
export default {
  id: 'cpp-unreal', // = nom du dossier et segment d'URL : #/studio/bootcamp/cpp-unreal
  num: '06',
  title: 'C++ dans Unreal',
  kicker: 'UNREAL ENGINE 5 · C++ · GAMEPLAY',
  short: 'UE++',
  tagline: "Passer du Blueprint au C++ dans Unreal : UCLASS et UPROPERTY, acteurs et composants, input et caméra, collisions, interfaces et délégués, animation, combat, HUD et IA.",
  tags: ['UE5', 'C++', 'Gameplay', 'IA'],
  badge: { name: 'Unreal Engine', version: '5' },
  data: new URL('./data.json', import.meta.url).href, // contenu : data.json à côté
  glossary: matchGlossary,
  goofy: { sub: ['GENERATED_BODY() et on prie.', 'Live Coding a encore tout cassé.', 'Supprime Intermediate et relance.'] },
}
