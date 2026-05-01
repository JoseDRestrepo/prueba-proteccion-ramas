async function buscarPokemon() {
    const input = document.getElementById('pkmnInput').value.toLowerCase();
    const url = `https://pokeapi.co/api/v2/pokemon/${input}`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Pokemon no encontrado');
        }
        const pokemon = await response.json();
        mostrarPokemon(pokemon);
    } catch (error) {
        alert(error.message);
    }
}

function mostrarPokemon(pokemon) {
    const container = document.getElementById('pokemonContainer');
    container.innerHTML = `
        <h2>${pokemon.name.toUpperCase()}</h2>
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
        <p>Altura: ${pokemon.height}</p>
        <p>Peso: ${pokemon.weight}</p>
        <p>Tipo: ${pokemon.types.map(t => t.type.name).join(', ')}</p>
    `;

    container.style.display = 'block';
}