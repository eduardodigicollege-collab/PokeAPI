async function buscarPokemons() {
    const request = await fetch("https://pokeapi.co/api/v2/pokemon");
    if(!request.ok){
        alert("Houve um problema com os dados");
        return;
    }

    const response = await request.json();
 
    
}