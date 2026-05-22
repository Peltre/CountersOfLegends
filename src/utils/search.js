// File where the search algorithm will be implemented for the main screen search bar

// Function that implements a simple prefix search algorithm O(n)
export default function searchChampion(query, champions) {
    if (!query) return null;

    const q = query.toLowerCase();

    return champions
        .map(champ => {
            const name = champ.name.toLowerCase();
            // Shared prefix length
            let score = 0;
            while (score < q.length && score < name.length && name[score] === q[score]) {
                score++;
            }
            return { ...champ, score };
        })
        .filter(c => c.score > 0) // Show only those who have coincidences with input
        .sort((a, b) => b.score - a.score) // Those with major similarities appear first
    [0] ?? null;
}