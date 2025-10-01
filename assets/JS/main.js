
const pokemonList = document.getElementById('pokemonList')
const button = document.getElementById("load")
const maxRecord = 151
const limit = 12
let offset = 0





function convertPokemonToLi(pokemon) {

    return `
    <li class="pokemon ${pokemon.type}">
        <span class="number">${pokemon.number}</span>
        <span class="name">${pokemon.name}</span>

        <div class="datail">
            <ol class="types">
                ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
            </ol>

            <img src="${pokemon.photo}"
                alt="${pokemon.name}">
        </div>

    </li>
    `
}



function loadPokemons(offset, limit) {
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {

        pokemonList.innerHTML += pokemons.map(convertPokemonToLi).join('')

    })
}

loadPokemons(offset, limit)

button.addEventListener('click', () => {
    offset += limit

    const qtdRecord = offset + limit

    if (qtdRecord >= maxRecord) {
        const newLimit = maxRecord - offset
        loadPokemons(offset, newLimit)

        button.parentElement.removeChild(button)

    } else {

        loadPokemons(offset, limit)

    }
})