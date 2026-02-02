/* =========================================
   DATA SECTION
   ========================================= */

const courseData = [
    {
        title: "1. Changement de Posture",
        content: `
            <p>Ce cours vise un changement de modèle mental. On passe d'un programme vu comme une <strong>suite d'actions</strong> à une <strong>transformation de données</strong>.</p>
            
            <h4>Le bagage à vider (Réflexes Impératifs)</h4>
            <ul>
                <li>❌ Penser en suite d'instructions.</li>
                <li>❌ Modifier des variables au fil du temps (mutation).</li>
                <li>❌ Boucles <code>for/while</code> comme structure de base.</li>
                <li>❌ Utiliser <code>null</code> pour l'absence.</li>
            </ul>

            <h4>Le nouveau modèle (Fonctionnel)</h4>
            <ul>
                <li>✅ <strong>Programme = Expression :</strong> Tout produit une valeur. <code>if/else</code> est une expression, pas une instruction.</li>
                <li>✅ <strong>Fonction = Unité de raisonnement :</strong> Elle ne transforme que ses entrées en sorties, sans toucher au monde extérieur.</li>
                <li>✅ <strong>Raisonnement Local :</strong> Je peux comprendre une fonction sans connaître tout l'état de l'application.</li>
            </ul>

            <div class="code-block">
                <code>// Impératif (Fragile, Temporel)
let x = 0;
x = x + 1; // Le sens de x change avec le temps

// Fonctionnel (Robuste, Intemporel)
let x = 0
let y = x + 1 // x vaut toujours 0, y vaut toujours 1</code>
            </div>
        `
    },
    {
        title: "2. Fonctions Pures",
        content: `
            <h4>Définition</h4>
            <p>Une fonction pure :</p>
            <ol>
                <li>Dépend uniquement de ses paramètres.</li>
                <li>Renvoie toujours le même résultat pour les mêmes entrées (Transparence Référentielle).</li>
                <li>Ne produit aucun <strong>effet de bord</strong>.</li>
            </ol>

            <div class="code-block">
                <code>let somme a b = a + b // Pure</code>
            </div>

            <h4>Effets de bord (Side Effects)</h4>
            <p>Toute interaction avec l'extérieur :</p>
            <ul>
                <li>Affichage (print), Logs.</li>
                <li>Lecture de fichier, Base de données.</li>
                <li>Génération aléatoire, Heure courante.</li>
            </ul>
            <p><em>Note : On ne supprime pas les effets (sinon le programme ne sert à rien), on les <strong>isole</strong> aux frontières du programme.</em></p>
        `
    },
    {
        title: "3. Itération sans Boucles",
        content: `
            <p>On remplace les boucles <code>for</code> par des fonctions d'ordre supérieur qui encapsulent le motif de parcours.</p>

            <h4>Map (Transformation)</h4>
            <p>Applique une fonction à chaque élément. Conserve la taille de la liste.</p>
            <div class="code-block"><code>[1; 2; 3] |> List.map (fun x -> x * x) // [1; 4; 9]</code></div>

            <h4>Filter (Sélection)</h4>
            <p>Garde les éléments qui valident un prédicat (condition). Peut réduire la taille.</p>
            <div class="code-block"><code>[1; 2; 3; 4] |> List.filter (fun x -> x % 2 = 0) // [2; 4]</code></div>

            <h4>Fold (Réduction)</h4>
            <p>Le couteau suisse. Réduit toute la liste à une seule valeur (somme, produit, nouvelle structure...) en utilisant un accumulateur.</p>
            <div class="code-block"><code>List.fold (fun acc x -> acc + x) 0 [1; 2; 3] // 6</code></div>
        `
    },
    {
        title: "4. Types et Robustesse",
        content: `
            <p>Les types ne sont pas juste une contrainte, ils sont un outil de <strong>conception</strong> et de <strong>documentation</strong> vérifiée.</p>

            <h4>Types Produits (ET)</h4>
            <p>Combiner des valeurs ensemble (Tuples, Records).</p>
            <div class="code-block"><code>type Point = { x: int; y: int } // Il faut x ET y</code></div>

            <h4>Types Sommes (OU)</h4>
            <p>Choix exclusif entre plusieurs cas. C'est la force du typage fonctionnel.</p>
            <div class="code-block">
                <code>type Direction = Nord | Sud | Est | Ouest
// Une valeur est soit Nord, soit Sud... jamais les deux.</code>
            </div>

            <h4>Option et Result (Adieu Null et Exceptions)</h4>
            <ul>
                <li><strong>Option :</strong> <code>Some value</code> ou <code>None</code>. Rend l'absence explicite.</li>
                <li><strong>Result :</strong> <code>Ok value</code> ou <code>Error msg</code>. Rend l'échec explicite et force sa gestion.</li>
            </ul>
        `
    },
    {
        title: "5. Listes & Récursion",
        content: `
            <h4>Structure d'une Liste</h4>
            <p>Une liste est définie récursivement : <code>tête :: queue</code> ou <code>[]</code> (vide).</p>
            <div class="code-block"><code>let liste = 1 :: 2 :: 3 :: [] // [1; 2; 3]</code></div>
            
            <h4>Récursion Terminale (Tail Call)</h4>
            <p>Une récursion est dite "terminale" si l'appel récursif est la <strong>dernière action</strong> effectuée.</p>
            <ul>
                <li><strong>Naïve :</strong> L'appel attend un retour pour faire un calcul (ex: <code>1 + rec(n-1)</code>). Explose la pile (Stack Overflow) sur de grandes données.</li>
                <li><strong>Terminale :</strong> Le résultat est passé dans un <strong>accumulateur</strong>. Le compilateur transforme cela en boucle efficace (JUMP).</li>
            </ul>
            <div class="code-block">
                <code>// Terminale (Efficace)
let rec length acc = function
| [] -> acc
| _::t -> length (acc+1) t</code>
            </div>

            <h4>Performance</h4>
            <p>⚠️ <strong>Attention :</strong> Ajouter en tête (<code>::</code>) est immédiat (O(1)). Ajouter en queue (<code>@</code>) oblige à parcourir toute la liste (O(n)).</p>
            <p>💡 Astuce : Construisez vos listes à l'envers puis inversez-les avec <code>List.rev</code> à la fin.</p>
        `
    },
    {
        title: "6. Gestion d'Erreur & Types",
        content: `
            <p>En F#, on évite les exceptions pour le contrôle de flux. On préfère que le type indique le risque.</p>
            
            <h4>Option vs Result vs Exception</h4>
            <ul>
                <li><strong>Option (Some/None) :</strong> Valeur absente "normalement" (ex: recherche dans une map).</li>
                <li><strong>Result (Ok/Error) :</strong> Opération qui peut échouer avec une raison (ex: parsing, I/O).</li>
                <li><strong>failwith / Exception :</strong> Bug irrécupérable, violation de contrat. À éviter dans les signatures de fonctions.</li>
            </ul>
        `
    },
    {
        title: "7. Polymorphisme & Currying",
        content: `
            <h4>Currying (Application Partielle)</h4>
            <p>Toute fonction ne prend en réalité qu'un seul argument. Les fonctions à plusieurs arguments renvoient des fonctions qui renvoient des fonctions...</p>
            <div class="code-block">
                <code>let add x y = x + y
// Est équivalent à :
let add = fun x -> (fun y -> x + y)</code>
            </div>
            <p>Cela permet l'application partielle : fournir les premiers arguments pour créer une nouvelle fonction spécialisée.</p>

            <h4>Polymorphisme ('a, 'b)</h4>
            <p>Si un type n'est pas contraint, il est générique (noté <code>'a</code>). Une fonction : <code>'a -> 'a</code> fonctionne pour n'importe quel type, car elle ne fait rien de spécifique à la donnée (ex: fonction identité).</p>
        `
    },
    {
        title: "8. Modélisation & États Impossible",
        content: `
            <p>La règle d'or : <strong>Si un état est impossible métier, il doit être impossible à représenter par le typage.</strong></p>
            
            <h4>L'anti-pattern des booléens</h4>
            <p>Évitez les types avec des drapeaux multiples qui peuvent se contredire.</p>
            <div class="code-block">
                <code>// Mauvais : On peut être LoggedOut et IsAdmin ?
type User = { IsLoggedIn: bool; IsAdmin: bool }

// Bon : Union discriminée
type UserState = 
    | Guest 
    | Authenticated of UserInfo
    | Administrator of AdminInfo</code>
            </div>

            <h4>Pattern Matching Exhaustif</h4>
            <p>Le compilateur est votre meilleur ami. Si vous ajoutez un cas à un type somme (ex: une nouvelle couleur de feu tricolore), le compilateur refusera de compiler tant que vous n'aurez pas géré ce cas partout.</p>
        `
    },
    {
        title: "9. Architecture Robuste",
        content: `
            <h4>Parse, Don't Validate</h4>
            <p>Au lieu de vérifier une donnée et de la passer telle quelle (validation), transformez-la en un type qui prouve sa validité (parsing).</p>
            <p>Exemple : Un e-mail n'est pas juste un <code>string</code>, c'est un type <code>EmailAddress</code> qui ne peut être construit que s'il est valide.</p>

            <h4>Railway Oriented Programming</h4>
            <p>Enchaîner des opérations qui peuvent échouer (Result) comme des rails de train. Si une étape échoue (Error), on passe sur la voie de garage (bypass du reste), sinon on continue sur la voie du succès (Ok).</p>
            <div class="code-block"><code>input 
|> validate // Result
|> Result.bind process // Exécuté seulement si Ok
|> Result.bind save    // Exécuté seulement si Ok</code></div>
        `
    }
];

const questions = [
    // ----------------- BEGINNER (Concepts) -----------------
    {
        id: 9,
        text: "Dans une approche fonctionnelle, le comportement est principalement porté par :",
        options: ["Les objets", "Les données elles-mêmes", "Les fonctions", "Les classes"],
        correct: 2,
        difficulty: "easy",
        explanation: "Les données sont passives, les fonctions définissent les transformations."
    },
    {
        id: 12,
        text: "L’immutabilité signifie que :",
        options: ["Le programme est plus lent", "Une valeur ne change jamais après création", "Une variable ne peut pas être réaffectée", "Toute structure est copiée"],
        correct: 1,
        difficulty: "easy",
        explanation: "Une fois créée, une valeur reste fixe pour toujours."
    },
    {
        id: 20,
        text: "Parmi les éléments suivants, lequel correspond à un effet de bord ?",
        options: ["Retourner une valeur", "Calculer un carré", "Écrire sur la sortie standard", "Construire une liste"],
        correct: 2,
        difficulty: "easy",
        explanation: "Un effet de bord est une interaction avec l'extérieur (affichage, fichier, réseau)."
    },
    {
        id: 28,
        text: "Une fonction pure est une fonction qui :",
        options: ["Dépend uniquement de ses paramètres et renvoie toujours le même résultat", "Peut modifier des variables globales", "Peut lire l'heure", "Produit des effets"],
        correct: 0,
        difficulty: "easy",
        explanation: "Transparence référentielle : mêmes entrées = mêmes sorties, sans effets."
    },
    {
        id: 10,
        text: "En programmation fonctionnelle, un programme est principalement vu comme :",
        options: ["Une expression qui décrit un calcul", "Une suite d'instructions", "Des classes coopérant", "Une procédure"],
        correct: 0,
        difficulty: "easy",
        explanation: "Programmer c'est définir des expressions (quoi) plutôt que des instructions (comment)."
    },
    {
        id: 19,
        text: "Option est utilisé pour :",
        options: ["Gérer les erreurs techniques", "Optimiser les perfs", "Remplacer les types sommes", "Rendre explicite l’absence possible d’une valeur"],
        correct: 3,
        difficulty: "easy",
        explanation: "Option (Some/None) remplace le null en rendant l'absence explicite dans le type."
    },
    {
        id: 42,
        text: "Quelle est la valeur de : [1; 2] @ [3; 4] ?",
        options: ["[[1;2]; [3;4]]", "[1; 2; 3; 4]", "Error", "[4; 3; 2; 1]"],
        correct: 1,
        difficulty: "easy",
        explanation: "@ concatène deux listes."
    },
    {
        id: 44,
        text: "Pattern Matching : le cas '_' (underscore) sert à :",
        options: ["Matcher n'importe quoi (wildcard)", "Matcher uniquement 0", "Matcher une erreur", "Rien"],
        correct: 0,
        difficulty: "easy",
        explanation: "C'est le cas par défaut qui attrape tout."
    },
    {
        id: 35,
        text: "En F#, le mot clé 'return' :",
        options: ["Permet de sortir d'une fonction", "N'existe pas", "Renvoie une valeur optionnelle", "Est obligatoire"],
        correct: 1,
        difficulty: "easy",
        explanation: "Tout est expression. La dernière valeur évaluée est la valeur de retour."
    },
    {
        id: 39,
        text: "Quelle expression correspond au 'pipe' (pipeline) ?",
        options: ["x |> f", "f <| x", "f(x)", "x.f()"],
        correct: 0,
        difficulty: "easy",
        explanation: "Passe x comme dernier argument de f."
    },
    {
        id: 50,
        text: "List.head [1; 2; 3] renvoie :",
        options: ["[1]", "1", "[2; 3]", "2"],
        correct: 1,
        difficulty: "easy",
        explanation: "head renvoie le premier élément, tail renvoie le reste de la liste."
    },
    {
        id: 51,
        text: "List.tail [1; 2; 3] renvoie :",
        options: ["3", "[2; 3]", "[1; 2]", "Error"],
        correct: 1,
        difficulty: "easy",
        explanation: "tail renvoie la liste privée de son premier élément."
    },

    // ----------------- INTERMEDIATE (Usage) -----------------
    {
        id: 17,
        text: "Le rôle principal de map est de :",
        options: ["Transformer chaque élément d’une collection", "Filtrer une collection", "Réduire une collection", "Modifier une collection"],
        correct: 0,
        difficulty: "medium",
        explanation: "Map applique une projection 1:1 sur chaque élément."
    },
    {
        id: 16,
        text: "Le rôle principal de filter est de :",
        options: ["Réduire une collection", "Modifier l'ordre", "Transformer les éléments", "Sélectionner les éléments qui vérifient un prédicat"],
        correct: 3,
        difficulty: "medium",
        explanation: "Filter garde uniquement les éléments pour lesquels la fonction renvoie true."
    },
    {
        id: 11,
        text: "fold permet principalement de :",
        options: ["Éviter la récursion", "Réduire une collection à une seule valeur et rendre l'état explicite", "Modifier en place", "Supprimer les fonctions anonymes"],
        correct: 1,
        difficulty: "medium",
        explanation: "Fold accumule un résultat en parcourant la liste."
    },
    {
        id: 8,
        text: "Dans un fold, l’accumulateur représente :",
        options: ["L’état intermédiaire du calcul", "Le résultat final uniquement", "Une variable globale", "L'élément courant"],
        correct: 0,
        difficulty: "medium",
        explanation: "Il transporte le résultat partiel d'itération en itération."
    },
    {
        id: 13,
        text: "L’utilisation d’un pipeline (|>) améliore principalement :",
        options: ["La lisibilité du code", "La complexité", "La mémoire", "La mutation"],
        correct: 0,
        difficulty: "medium",
        explanation: "Il permet de lire les transformations dans l'ordre naturel (gauche à droite)."
    },
    {
        id: 21,
        text: "Result permet de :",
        options: ["Lever des exceptions", "Remplacer Option", "Supprimer le pattern matching", "Rendre explicite un succès ou un échec"],
        correct: 3,
        difficulty: "medium",
        explanation: "Result (Ok/Error) encode la réussite ou l'échec dans le type de retour."
    },
    {
        id: 24,
        text: "Un type somme permet de :",
        options: ["Exprimer explicitement plusieurs cas possibles", "Remplacer les tuples", "Éviter le pattern matching", "Regrouper des valeurs"],
        correct: 0,
        difficulty: "medium",
        explanation: "C'est un OU logique (A ou B ou C), traité par pattern matching."
    },
    {
        id: 25,
        text: "Une fonction d’ordre supérieur est une fonction qui :",
        options: ["Retourne une fonction ou prend une fonction en paramètre", "Est récursive", "Utilise un accumulateur", "Contient une boucle"],
        correct: 0,
        difficulty: "medium",
        explanation: "Elle manipule des fonctions comme des données."
    },
    {
        id: 22,
        text: "Complexité temporelle d'un fold parcourant la liste une fois :",
        options: ["Constante", "Linéaire (O(n))", "Quadratique", "Logarithmique"],
        correct: 1,
        difficulty: "medium",
        explanation: "Il visite chaque élément exactement une fois."
    },
    {
        id: 32,
        text: "À quoi sert un accumulateur dans une fonction récursive ?",
        options: ["À compter les boucles", "À stocker l'état courant pour le passer à l'appel suivant", "À améliorer la lisibilité", "À rien"],
        correct: 1,
        difficulty: "medium",
        explanation: "C'est la clé de la récursion terminale : on passe le résultat partiel au lieu d'attendre le retour."
    },
    {
        id: 33,
        text: "Que renvoie : List.map (fun x -> x > 0) [-1; 2; -3; 4] ?",
        options: ["[-1; -3]", "[2; 4]", "[false; true; false; true]", "Error"],
        correct: 2,
        difficulty: "medium",
        explanation: "Map transforme chaque élément. Ici int -> bool."
    },
    {
        id: 36,
        text: "Lequel de ces types permet de gérer une erreur attendue (ex: parsing échoué) ?",
        options: ["failwith", "Exception", "Result<'a, 'err>", "Null"],
        correct: 2,
        difficulty: "medium",
        explanation: "Result permet de typer explicitement le succès ou l'échec."
    },
    {
        id: 38,
        text: "Une liste en F# est une structure de données :",
        options: ["Mutable", "Contiguë en mémoire (Array)", "Chaînée et immuable", "Indexée"],
        correct: 2,
        difficulty: "medium",
        explanation: "C'est une Linked List immuable. On ne modifie pas, on crée une nouvelle liste partageant la queue."
    },
    {
        id: 43,
        text: "Le type 'unit' (noté ()) sert à :",
        options: ["Représenter le vide / absence d'information utile", "Représenter le nombre 0", "Définir une classe", "Rien"],
        correct: 0,
        difficulty: "medium",
        explanation: "Souvent utilisé pour les fonctions ayant des effets de bord ou ne prenant pas d'arguments utiles."
    },
    {
        id: 52,
        text: "Quel est le problème de ce type : type User = { isActive: bool; isDeleted: bool } ?",
        options: ["Il consomme trop de mémoire", "Il permet des états impossibles (Active ET Deleted)", "Il est difficile à lire", "Aucun problème"],
        correct: 1,
        difficulty: "medium",
        explanation: "C'est un 'product type' qui multiplie les états. Mieux vaut un type Sum : Status = Active | Deleted."
    },
    {
        id: 53,
        text: "Dans un pattern matching, si on oublie un cas du type Somme :",
        options: ["Le programme plante à l'exécution", "Le compilateur émet un avertissement/erreur", "Il prend le premier cas par défaut", "Rien ne se passe"],
        correct: 1,
        difficulty: "medium",
        explanation: "L'exhaustivité est vérifiée à la compilation, garantissant qu'on gère tous les cas."
    },
    {
        id: 54,
        text: "Result.bind sert à :",
        options: ["Transformer la valeur en cas de succès", "Enchaîner une opération qui peut aussi échouer", "Forcer l'extraction de la valeur", "Ignorer l'erreur"],
        correct: 1,
        difficulty: "medium",
        explanation: "Si le résultat précédent est Ok, on lance la suite (qui peut échouer). Si Error, on propage l'erreur."
    },

    // ----------------- HARD (Types & Theory) -----------------
    {
        id: 3,
        text: "Type le plus général de : let g f x = f x x",
        options: ["('a -> 'a -> 'b) -> 'a -> 'b", "'a -> 'b -> 'a", "('a -> 'b) -> 'a -> 'b", "int -> int -> int"],
        correct: 0,
        difficulty: "hard",
        explanation: "f est appliquée deux fois à x, donc ses deux args ont le même type que x."
    },
    {
        id: 2,
        text: "Type le plus général de : let f x y = x",
        options: ["'a -> 'b -> 'a", "'a -> 'a -> 'a", "int -> int -> int", "'a -> 'b -> 'b"],
        correct: 0,
        difficulty: "hard",
        explanation: "La fonction ignore y et renvoie x. x et y peuvent être de types quelconques."
    },
    {
        id: 27,
        text: "Une fonction de type 'a -> 'b -> 'a signifie que :",
        options: ["Le second arg est modifié", "Le résultat dépend uniquement du premier argument", "Elle est récursive", "Le résultat dépend des deux"],
        correct: 1,
        difficulty: "hard",
        explanation: "Le type de retour est celui du premier argument ('a), le second ('b) n'intervient pas dans le type de retour."
    },
    {
        id: 14,
        text: "La récursion terminale se distingue car :",
        options: ["Plus rapide", "Plus lisible", "Pas d'accumulateur", "L’appel récursif est la dernière opération effectuée"],
        correct: 3,
        difficulty: "hard",
        explanation: "Cela permet au compilateur d'optimiser en boucle (TCO) et d'éviter l'explosion de la pile."
    },
    {
        id: 26,
        text: "Une fonction de type ('a -> 'b -> 'b) -> 'b -> 'a list -> 'b correspond à :",
        options: ["Composition", "Un fold", "Un map", "Un filter"],
        correct: 1,
        difficulty: "hard",
        explanation: "Signature classique du fold (fonction de maj, accumulateur initial, liste -> accumulateur final)."
    },
    {
        id: 23,
        text: "Un code fonctionnel est robuste car :",
        options: ["Plus rapide", "Moins de lignes", "Les cas invalides sont rendus impossibles par les types", "Pas de conditions"],
        correct: 2,
        difficulty: "hard",
        explanation: "Ex: Impossible d'avoir null si on attend un string, sauf si on utilise Option."
    },
    {
        id: 15,
        text: "Le pattern matching est utile car il :",
        options: ["Améliore la perf", "Supprime les types", "Force le traitement exhaustif des cas", "Remplace les if"],
        correct: 2,
        difficulty: "hard",
        explanation: "Le compilateur prévient si un cas du type somme n'est pas géré."
    },
    {
        id: 30,
        text: "Quelle est la complexité de l'opération d'ajout en fin de liste (l @ [x]) ?",
        options: ["Constante O(1)", "Linéaire O(n)", "Quadratique O(n²)", "Logarithmique O(log n)"],
        correct: 1,
        difficulty: "hard",
        explanation: "Il faut parcourir toute la liste de gauche pour reconstruire la structure vers le nouvel élément."
    },
    {
        id: 31,
        text: "Pourquoi préfère-t-on la récursion terminale (tail recursion) ?",
        options: ["Elle est plus facile à écrire", "Elle évite le Stack Overflow et est optimisée en boucle", "Elle permet d'utiliser des variables globales", "Elle est obligatoire en F#"],
        correct: 1,
        difficulty: "hard",
        explanation: "Le compilateur la transforme en saut (JUMP), ne consommant pas de pile d'appel supplémentaire."
    },
    {
        id: 37,
        text: "L'application partielle consiste à :",
        options: ["oscar", "Fournir seulement certains arguments pour créer une nouvelle fonction", "Diviser le code en partie", "Utiliser des fonctions pures"],
        correct: 1,
        difficulty: "hard",
        explanation: "ex: 'let add5 = add 5' crée une fonction qui attend encore un argument."
    },
    {
        id: 40,
        text: "List.fold est plus général que map et filter car :",
        options: ["Il est plus rapide", "On peut implémenter map et filter avec fold", "Il utilise moins de mémoire", "Il est tail recursive"],
        correct: 1,
        difficulty: "hard",
        explanation: "Fold est le catamorphisme universel sur les listes."
    },
    {
        id: 41,
        text: "Si une fonction a le type 'a -> 'b -> 'a, elle :",
        options: ["Renvoie forcement son premier argument (ou une copie/ref)", "Renvoie son second argument", "Renvoie un boolean", "Est impossible"],
        correct: 0,
        difficulty: "hard",
        explanation: "Elle ne connait rien de 'b, et doit renvoyer un 'a. La seule source de 'a est le 1er argument."
    },
    {
        id: 45,
        text: "Une fermeture (closure) capture :",
        options: ["L'environnement lexical (variables) à sa création", "L'état global", "La mémoire vive", "Le pointeur de pile"],
        correct: 0,
        difficulty: "hard",
        explanation: "Elle 'emmène' avec elle les valeurs des variables visibles au moment de sa définition."
    },
    {
        id: 55,
        text: "Quel est le type de la fonction : let f x = function | Some y -> x + y | None -> 0",
        options: ["int -> int -> int", "int -> int option -> int", "'a -> int option -> int", "int option -> int"],
        correct: 1,
        difficulty: "hard",
        explanation: "x est int car additionné à y. y vient de Some y, donc le second arg est int option. Retour int."
    },
    {
        id: 56,
        text: "Dans 'validate |> Result.bind save', si 'validate' renvoie Error, que fait 'save' ?",
        options: ["Elle est exécutée quand même", "Elle n'est pas exécutée", "Elle reçoit l'erreur en paramètre", "Le programme plante"],
        correct: 1,
        difficulty: "hard",
        explanation: "C'est le principe du 'Railway Oriented Programming' : on dévie sur la voie d'erreur sans appeler la suite."
    },
    {
        id: 57,
        text: "Quelle version de 'reverse' est la plus efficace ?",
        options: ["Celle utilisant @ (concaténation)", "Celle utilisant un accumulateur (Tail Rec)", "Celle utilisant List.map", "Aucune"],
        correct: 1,
        difficulty: "hard",
        explanation: "La version naïve avec @ est quadratique O(n²). L'accumulateur permet O(n)."
    },

];


const tpExercises = [
    {
        id: "tp1",
        title: "1. Ré-implémenter Map",
        difficulty: "Easy",
        description: `
            <p>La fonction <code>List.map</code> est fondamentale. Elle transforme chaque élément d'une liste en appliquant une fonction.</p>
            <p><strong>Objectif :</strong> Écrivez une fonction récursive <code>myMap f list</code> qui reproduit ce comportement.</p>
            <p>Signature : <code>val myMap : ('a -> 'b) -> 'a list -> 'b list</code></p>
        `,
        solution: `let rec myMap f list =
  match list with
  | [] -> []
  | head :: tail -> (f head) :: (myMap f tail)`
    },
    {
        id: "tp2",
        title: "2. Filtrage Pairs",
        difficulty: "Easy",
        description: `
            <p>Écrivez une fonction qui ne garde que les nombres pairs d'une liste d'entiers.</p>
            <p><strong>Challenge :</strong> Essayez d'utiliser <code>List.filter</code> ou de le faire récursivement.</p>
        `,
        solution: `// Version Récursive
let rec keepEvens list =
  match list with
  | [] -> []
  | x :: xs when x % 2 = 0 -> x :: keepEvens xs
  | _ :: xs -> keepEvens xs

// Version High-Order
let keepEvens list =
  List.filter (fun x -> x % 2 = 0) list`
    },
    {
        id: "tp3",
        title: "3. Calculer une Somme",
        difficulty: "Medium",
        description: `
            <p>Utilisez <code>List.fold</code> pour calculer la somme des carrés d'une liste d'entiers.</p>
            <p>Exemple : <code>[1; 2; 3] -> 1² + 2² + 3² = 1 + 4 + 9 = 14</code></p>
        `,
        solution: `let sumSquares list =
  List.fold (fun acc x -> acc + (x * x)) 0 list`
    },
    {
        id: "tp4",
        title: "4. Panier d'Achat",
        difficulty: "Hard",
        description: `
            <p>On modélise un article par <code>{ name: string; price: float }</code>.</p>
            <p>Écrivez une fonction qui prend une liste d'articles et renvoie le prix total.</p>
        `,
        solution: `type Item = { name: string; price: float }

let totalPrice items =
  items 
  |> List.map (fun i -> i.price)
  |> List.sum`
    }
];

// ... (Legacy quiz questions remain)

/* =========================================
   LOGIC SECTION
   ========================================= */

const appState = {
    view: 'landing',
    courseTab: 0,
    quiz: {
        active: false,
        difficulty: null,
        score: 0,
        questionIndex: 0,
        questions: [],
        completed: false
    },
    workbench: {
        currentTp: null
    }
};

function navigateTo(viewId) {
    // Update State
    appState.view = viewId;

    // Update UI Views
    document.querySelectorAll('.view').forEach(el => {
        el.classList.remove('active');
        if (el.id === viewId) el.classList.add('active');
    });

    // Update Nav
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === viewId);
    });

    // Specific Actions
    if (viewId === 'synthesis') {
        renderCourseTabs();
    }
    if (viewId === 'exercises') {
        renderTpList();
        // Load first if not selected
        if (!appState.workbench.currentTp) loadTp(0);
    }
    if (viewId !== 'quiz') resetQuizUI();
}

function renderCourseTabs() {
    const navContainer = document.getElementById('course-nav');

    // Check if tabs are already rendered (look for buttons)
    if (navContainer.querySelectorAll('.tab-btn').length === 0) {
        navContainer.innerHTML = courseData.map((topic, index) => `
            <button class="tab-btn ${index === 0 ? 'active' : ''}" 
                    onclick="switchCourseTab(${index})">
                ${topic.title}
            </button>
        `).join('');
        // Render Initial Content
        displayCourseContent(0);
    }
}

function switchCourseTab(index) {
    appState.courseTab = index;

    // Update Buttons
    const btns = document.querySelectorAll('.tab-btn');
    btns.forEach((btn, idx) => {
        btn.classList.toggle('active', idx === index);
    });

    displayCourseContent(index);
}

function displayCourseContent(index) {
    const displayContainer = document.getElementById('course-display');
    const topic = courseData[index];

    // Animate transition (simple fade effect re-trigger)
    displayContainer.style.animation = 'none';
    displayContainer.offsetHeight; /* trigger reflow */
    displayContainer.style.animation = 'fadeIn 0.3s ease';

    displayContainer.innerHTML = `
        <h3>${topic.title}</h3>
        <div class="content-body">
            ${topic.content}
        </div>
    `;
}

/* QUIZ LOGIC */

function startQuiz(difficulty) {
    appState.quiz.active = true;
    appState.quiz.difficulty = difficulty;
    appState.quiz.score = 0;
    appState.quiz.questionIndex = 0;

    let qs = [];
    if (difficulty === 'all') {
        qs = [...questions]; // Copy all
    } else {
        qs = questions.filter(q => q.difficulty === difficulty);
    }

    shuffleArray(qs);

    // Limit to 20 questions if we have too many
    if (qs.length > 20) {
        qs = qs.slice(0, 20);
    }

    appState.quiz.questions = qs;
    appState.quiz.completed = false;

    // UI Updates
    document.getElementById('quiz-setup').classList.remove('active');
    document.getElementById('quiz-run').classList.add('active');
    document.getElementById('quiz-result').classList.remove('active');

    updateScoreUI();
    renderQuestion();
}

function renderQuestion() {
    const qIndex = appState.quiz.questionIndex;
    const qData = appState.quiz.questions[qIndex];
    const container = document.getElementById('question-container');
    const progressFill = document.getElementById('progress-fill');

    // Progress
    const pct = ((qIndex) / appState.quiz.questions.length) * 100;
    progressFill.style.width = `${pct}%`;

    // Render
    container.innerHTML = `
        <div class="question-text">${qData.text}</div>
        <div class="options-grid">
            ${qData.options.map((opt, idx) => `
                <button class="option-btn" onclick="submitAnswer(${idx})">
                    ${opt}
                </button>
            `).join('')}
        </div>
    `;
}

function submitAnswer(selectedIdx) {
    const qIndex = appState.quiz.questionIndex;
    const qData = appState.quiz.questions[qIndex];
    const btns = document.querySelectorAll('.option-btn');

    // Disable buttons
    btns.forEach(btn => btn.disabled = true);

    const isCorrect = selectedIdx === qData.correct;

    // Scoring logic
    if (isCorrect) {
        appState.quiz.score += 2; // +1 point base (example)
        btns[selectedIdx].classList.add('correct');
        btns[selectedIdx].innerHTML += ' <i class="fa-solid fa-check"></i>';
    } else {
        appState.quiz.score -= 1; // Negative marking
        btns[selectedIdx].classList.add('incorrect');
        btns[selectedIdx].innerHTML += ' <i class="fa-solid fa-xmark"></i>';
        // Show correct
        btns[qData.correct].classList.add('correct');
    }

    updateScoreUI();

    // Show Explanation
    const feedback = document.createElement('div');
    feedback.className = 'feedback';
    feedback.innerHTML = `<strong>${isCorrect ? 'Excellent !' : 'Oups...'}</strong> ${qData.explanation}`;
    document.querySelector('.question-card').appendChild(feedback);

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn primary';
    nextBtn.style.marginTop = '1rem';
    nextBtn.innerText = 'Suivant';
    nextBtn.onclick = nextQuestion;
    document.querySelector('.question-card').appendChild(nextBtn);
}

function nextQuestion() {
    appState.quiz.questionIndex++;
    if (appState.quiz.questionIndex >= appState.quiz.questions.length) {
        endQuiz();
    } else {
        renderQuestion();
    }
}

function endQuiz() {
    appState.quiz.completed = true;
    document.getElementById('quiz-run').classList.remove('active');
    document.getElementById('quiz-result').classList.add('active');

    const finalScore = appState.quiz.score;
    const maxScore = appState.quiz.questions.length * 2;

    const scoreDisplay = document.getElementById('final-score');
    scoreDisplay.innerText = finalScore;

    const msg = document.getElementById('feedback-message');
    if (finalScore >= maxScore * 0.8) msg.innerText = "Incroyable ! Vous maîtrisez le sujet.";
    else if (finalScore > 0) msg.innerText = "Bien joué, continuez à pratiquer.";
    else msg.innerText = "Aïe, les points négatifs font mal. Revoyez la synthèse !";
}

function resetQuiz() {
    document.getElementById('quiz-result').classList.remove('active');
    document.getElementById('quiz-setup').classList.add('active');
}

function resetQuizUI() {
    document.getElementById('quiz-run').classList.remove('active');
    document.getElementById('quiz-result').classList.remove('active');
    document.getElementById('quiz-setup').classList.add('active');
}

function updateScoreUI() {
    document.getElementById('current-score').innerText = appState.quiz.score;
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    // Render landing code highlight manually or just let it float
});

/* WORKBENCH LOGIC */

function renderTpList() {
    const listContainer = document.getElementById('tp-list');
    listContainer.innerHTML = tpExercises.map((tp, index) => `
        <button class="tp-btn ${appState.workbench.currentTp === index ? 'active' : ''}" 
                onclick="loadTp(${index})">
            ${tp.title}
        </button>
    `).join('');
}

function loadTp(index) {
    appState.workbench.currentTp = index;
    const tp = tpExercises[index];

    // Update List Active State
    renderTpList();

    // Update Content
    document.getElementById('tp-title').innerText = tp.title;
    document.getElementById('tp-difficulty').innerText = tp.difficulty;
    document.getElementById('tp-desc').innerHTML = tp.description;

    // Reset Editor
    document.getElementById('code-editor').value = "";
    document.getElementById('code-editor').placeholder = "// Écrivez votre solution en F# ici...";

    // Reset Solution
    document.getElementById('tp-solution').classList.add('hidden');
    document.getElementById('solution-code').innerText = tp.solution;
}

function toggleSolution() {
    const solBlock = document.getElementById('tp-solution');
    solBlock.classList.toggle('hidden');
}

function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
