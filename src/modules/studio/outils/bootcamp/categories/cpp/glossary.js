import { makeGlossaryMatcher } from '../../glossary.js'

// Glossaire de la catégorie C++ : les bases, en langage simple (débutant).
// Une définition ne s'affiche QUE si son terme apparaît (mot entier) dans la
// question ou les choix d'un quiz.
export const GLOSSARY = [
  { term: 'Compilateur', aliases: ['compilateur', 'compilation', 'compiler'], def: "Le programme qui traduit le code source C++ en code machine. Il refuse un code mal écrit : c'est une erreur de compilation, attrapée avant que le programme existe." },
  { term: 'Linker', aliases: ['linker', 'éditeur de liens', 'édition de liens'], def: "L'éditeur de liens : il assemble les fichiers compilés (un par .cpp) en un seul exécutable. Une fonction déclarée mais jamais définie donne une erreur de lien." },
  { term: 'main', aliases: ['main', 'int main'], def: "La fonction par laquelle tout programme C++ commence. Il y en a une seule par programme." },
  { term: 'Variable', aliases: ['variable', 'variables'], def: "Une case mémoire avec un type, un nom et une valeur : int vies = 3;. En C++ le type ne change jamais." },
  { term: 'int', aliases: ['int'], def: "Le type des nombres entiers (-3, 0, 42). Entre deux int, la division coupe la partie décimale : 7 / 2 vaut 3." },
  { term: 'float', aliases: ['float', 'double'], def: "Types des nombres à virgule. float (3.5f) est moins précis et plus léger que double (3.5). Les moteurs de jeu utilisent surtout float." },
  { term: 'bool', aliases: ['bool', 'true', 'false'], def: "Le type vrai / faux : true ou false. C'est ce que donne une comparaison comme vie > 0." },
  { term: 'const', aliases: ['const'], def: "Rend une valeur non modifiable : le compilateur refuse toute tentative de la changer. const& passe un objet sans copie et sans droit de le modifier." },
  { term: 'Portée', aliases: ['portée', 'scope'], def: "La zone où une variable existe : le bloc { } où elle est déclarée. À l'accolade fermante, elle est détruite." },
  { term: 'Boucle', aliases: ['boucle', 'for', 'while', 'do while'], def: "Répéter un bloc : for quand on connaît le nombre de tours, while tant qu'une condition est vraie, do…while pour faire au moins un tour." },
  { term: 'Tableau', aliases: ['tableau', 'tableaux'], def: "Plusieurs valeurs du même type côte à côte, de taille fixe : int t[5]; Les indices vont de 0 à 4, et sortir des bornes n'est pas vérifié." },
  { term: 'Fonction', aliases: ['fonction', 'fonctions'], def: "Un bloc de code nommé, réutilisable, qui reçoit des paramètres et peut renvoyer une valeur (void s'il ne renvoie rien)." },
  { term: 'Référence', aliases: ['référence', 'références', 'passage par référence'], def: "Un autre nom pour une variable existante (int& r = x;). Elle doit être initialisée et ne peut pas changer de cible. Passer par référence évite une copie." },
  { term: 'Passage par valeur', aliases: ['passage par valeur', 'par valeur'], def: "La fonction reçoit une copie : la modifier ne change pas la variable d'origine." },
  { term: 'Pile', aliases: ['pile', 'stack'], def: "La mémoire des variables locales : rapide, gérée toute seule, libérée à la sortie du bloc. Trop d'appels imbriqués la font déborder (stack overflow)." },
  { term: 'Tas', aliases: ['tas', 'heap'], def: "La mémoire qu'on réserve soi-même avec new et qu'on doit rendre avec delete. Elle vit tant qu'on ne la libère pas." },
  { term: 'Pointeur', aliases: ['pointeur', 'pointeurs'], def: "Une variable qui contient l'adresse d'une autre. *p lit la valeur pointée, p->membre accède à un membre, nullptr veut dire « ne pointe sur rien »." },
  { term: 'nullptr', aliases: ['nullptr'], def: "La valeur d'un pointeur qui ne pointe sur rien. Le déréférencer fait planter : on teste toujours avant." },
  { term: 'new / delete', aliases: ['new', 'delete'], def: "new réserve un objet sur le tas et renvoie son adresse ; delete le détruit et rend la mémoire. Un new sans delete est une fuite mémoire." },
  { term: 'Fuite mémoire', aliases: ['fuite mémoire', 'fuite', 'memory leak'], def: "De la mémoire réservée et jamais rendue : le programme en consomme de plus en plus." },
  { term: 'Pointeur intelligent', aliases: ['unique_ptr', 'shared_ptr', 'smart pointer', 'pointeur intelligent'], def: "Un objet qui libère tout seul la mémoire pointée : std::unique_ptr (un seul propriétaire) ou std::shared_ptr (propriété partagée, compteur de références)." },
  { term: 'Classe', aliases: ['classe', 'class', 'struct', 'objet'], def: "Un type à soi qui regroupe des données (membres) et des fonctions (méthodes). Un objet est une variable de ce type. struct = public par défaut, class = private par défaut." },
  { term: 'Encapsulation', aliases: ['encapsulation', 'private', 'public', 'protected'], def: "Cacher les données (private) et n'exposer que ce qui est utile (public). protected : visible par les classes filles seulement." },
  { term: 'Constructeur', aliases: ['constructeur', 'liste d\'initialisation'], def: "La fonction appelée automatiquement à la création d'un objet pour l'initialiser. Elle porte le nom de la classe et ne renvoie rien." },
  { term: 'Destructeur', aliases: ['destructeur'], def: "La fonction ~NomClasse() appelée automatiquement à la destruction d'un objet, pour libérer ce qu'il possède." },
  { term: 'enum class', aliases: ['enum', 'enum class', 'énumération'], def: "Un type avec une liste de valeurs nommées (EArme::Epee, EArme::Arc). enum class évite les conflits de noms et les conversions cachées." },
  { term: 'Héritage', aliases: ['héritage', 'hérite', 'classe mère', 'classe fille'], def: "Une classe fille reprend tout ce qu'a sa classe mère et peut ajouter ou redéfinir : class Archer : public Ennemi." },
  { term: 'virtual', aliases: ['virtual', 'virtuelle', 'polymorphisme'], def: "Une méthode virtual peut être redéfinie par une fille, et c'est la version de l'objet réel qui s'exécute, même via un pointeur sur la mère : c'est le polymorphisme." },
  { term: 'override', aliases: ['override'], def: "Mot-clé placé sur la méthode d'une fille pour dire « je redéfinis une méthode virtuelle ». Le compilateur vérifie qu'elle existe bien chez la mère." },
  { term: 'Classe abstraite', aliases: ['classe abstraite', 'abstraite', 'virtuelle pure', '= 0', 'interface'], def: "Une classe avec au moins une méthode virtuelle pure (= 0). On ne peut pas l'instancier : elle sert de modèle commun à ses filles." },
  { term: 'Fichier .h', aliases: ['.h', 'en-tête', 'header'], def: "Le fichier d'en-tête : il contient les déclarations (ce qui existe). Le .cpp contient les définitions (comment ça marche)." },
  { term: '#include', aliases: ['#include', 'include', 'préprocesseur'], def: "Directive du préprocesseur qui colle le contenu d'un fichier à cet endroit, avant la compilation." },
  { term: '#pragma once', aliases: ['#pragma once', 'include guard'], def: "Empêche qu'un même en-tête soit inclus deux fois dans un fichier .cpp." },
  { term: 'Déclaration anticipée', aliases: ['déclaration anticipée', 'forward declaration'], def: "Annoncer qu'une classe existe (class Ennemi;) sans inclure son en-tête. Suffit pour un pointeur ou une référence, accélère la compilation et casse les inclusions circulaires." },
  { term: 'std::vector', aliases: ['vector', 'std::vector'], def: "Le tableau dynamique de la bibliothèque standard : push_back ajoute, size donne la taille, clear vide. L'équivalent Unreal est TArray." },
  { term: 'namespace', aliases: ['namespace', 'std::', 'espace de noms'], def: "Un espace de noms qui range des noms pour éviter les conflits. std est celui de la bibliothèque standard." },
]

export const matchGlossary = makeGlossaryMatcher(GLOSSARY)
