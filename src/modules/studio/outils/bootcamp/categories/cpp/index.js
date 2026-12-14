import { matchGlossary } from './glossary.js'

// Catégorie « C++ : les bases » du Bootcamp : le C++ pur pour quelqu'un qui n'en a
// jamais fait, du premier programme jusqu'aux classes, à l'héritage et à la compilation.
// Elle prépare la catégorie « C++ dans Unreal » (cpp-unreal), qui en est la suite.
export default {
  id: 'cpp', // = nom du dossier et segment d'URL : #/studio/bootcamp/cpp
  num: '05',
  title: 'C++ : les bases',
  kicker: 'C++ · DE ZÉRO · POINTEURS · CLASSES',
  short: 'C++',
  tagline: "Le C++ en partant de zéro : variables, conditions, boucles, fonctions, mémoire et pointeurs, classes, héritage, puis comment un projet se compile. La base avant le C++ dans Unreal.",
  tags: ['C++', 'Débutant', 'Pointeurs', 'POO'],
  data: new URL('./data.json', import.meta.url).href, // contenu : data.json à côté
  glossary: matchGlossary,
  goofy: { sub: ['Segmentation fault (core dumped).', "N'oublie pas le point-virgule.", 'delete ce que tu new.'] },
}
