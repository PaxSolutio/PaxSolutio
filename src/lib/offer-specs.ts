/*
 * La base (jsonb) ne conserve pas l'ordre de saisie des caractéristiques.
 * On les remet dans un ordre de lecture logique : moteur, performances,
 * dimensions ; les autres suivent dans l'ordre alphabétique.
 */
const SPEC_ORDER = [
    "moteur",
    "puissance",
    "norme",
    "capacité",
    "taille",
    "surface",
    "structure",
    "poids",
    "profondeur",
    "hauteur de déversement",
    "hauteur de fouille",
    "hauteur de levée",
    "rayon de fouille",
    "force",
    "pression",
    "vitesse",
    "pente",
    "batterie",
    "autonomie",
    "longueur",
    "largeur",
    "hauteur",
    "dimensions",
    "chenilles",
    "pneus",
    "garde",
    "rayon de rotation",
    "rayon de braquage",
    "épaisseur",
    "montage",
    "cordes",
    "coins",
    "tapis",
    "utilisation",
    "garantie",
];

export function orderSpecifications(specifications: Record<string, unknown>) {
    const rank = (label: string) => {
        const normalized = label.toLowerCase().trim();
        const index = SPEC_ORDER.findIndex((prefix) => normalized.startsWith(prefix));
        return index === -1 ? SPEC_ORDER.length : index;
    };

    return Object.entries(specifications).sort(
        ([a], [b]) => rank(a) - rank(b) || a.localeCompare(b, "fr")
    );
}
