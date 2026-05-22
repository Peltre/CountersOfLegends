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
    return data[0]

}

