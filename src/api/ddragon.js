// File to manage API consumption 


// Function to always get the most recent version of the game
let version = null

async function getVersion() {
    if (version) return version
    const response = await fetch(
        `https://ddragon.leagueoflegends.com/api/versions.json`
    )
    if (!response.ok) throw new Error(`Failed to fetch game version`)
    const data = await response.json();
    return version = data[0]
}

// Function to fetch all champs with name, id & image
export async function getChampions() {
    let gameVersion = await getVersion()
    const response = await fetch(
        `https://ddragon.leagueoflegends.com/cdn/${gameVersion}/data/en_US/champion.json`
    )
    if (!response.ok) throw new Error(`Failed to fetch champion information`)
    const data = await response.json();

    const allChamps = Object.values(data.data)

    return allChamps
        .map(champ => ({
            id: champ.id,
            name: champ.name,
            image: `https://ddragon.leagueoflegends.com/cdn/${gameVersion}/img/champion/${champ.id}.png`
        }))
}

// Function to fetch a single champions data
export async function getChampion(champId) {
    let gameVersion = await getVersion()
    const response = await fetch(
        `https://ddragon.leagueoflegends.com/cdn/${gameVersion}/data/en_US/champion/${champId}.json`
    )
    if (!response.ok) throw new Error(`Failed to fetch ${champId}'s information`)

    const data = await response.json();
    const champObj = Object.values(data.data)[0]
    return champObj
}

