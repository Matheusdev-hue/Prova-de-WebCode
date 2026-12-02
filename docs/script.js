let pokemonCarregados = [];

async function carregarPokemon() {
  const catalogo = document.getElementById("lista-pokemon");

  catalogo.textContent = "Carregando Pokémon...";

  try {
    const resposta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");

    if (!resposta.ok) {
      throw new Error("Erro ao acessar a API");
    }

    const dados = await resposta.json();

    for (const pokemon of dados.results) {
      const respostaPokemon = await fetch(pokemon.url);

      if (!respostaPokemon.ok) {
        throw new Error("Erro ao carregar Pokémon");
      }

      const detalhes = await respostaPokemon.json();
      pokemonCarregados.push(detalhes);
    }

    mostrarPokemon(pokemonCarregados);
  } catch (erro) {
    console.log(erro);
    catalogo.textContent =
      "Erro ao carregar os Pokémon. Verifique sua conexão.";
  }
}

function mostrarPokemon(lista) {
  const catalogo = document.getElementById("lista-pokemon");

  catalogo.innerHTML = "";

  if (lista.length === 0) {
    catalogo.textContent = "Nenhum Pokémon encontrado.";
    return;
  }

  lista.forEach((pokemon) => {
    const card = document.createElement("div");

    card.classList.add("card-pokemon");

    card.innerHTML = `
            <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
            <h3>${pokemon.name.toUpperCase()}</h3>
            <p>#${pokemon.id}</p>
            <p>Tipo: ${pokemon.types[0].type.name}</p>
        `;

    card.addEventListener("click", () => {
      mostrarDetalhes(pokemon);
    });

    catalogo.appendChild(card);
  });
}

function pesquisarPokemon() {
  const pesquisa = document.getElementById("busca").value.trim().toLowerCase();

  const resultado = pokemonCarregados.filter((pokemon) => {
    return (
      pokemon.name.includes(pesquisa) || pokemon.id.toString() === pesquisa
    );
  });

  mostrarPokemon(resultado);
}

document
  .querySelector(".pesquisa button")
  .addEventListener("click", pesquisarPokemon);

document.getElementById("busca").addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    pesquisarPokemon();
  }
});

function mostrarDetalhes(pokemon) {
  const modal = document.getElementById("modal-pokemon");
  const detalhes = document.getElementById("detalhes-pokemon");

  const imagem =
    pokemon.sprites.other?.["official-artwork"]?.front_default ||
    pokemon.sprites.front_default;

  const tipos = pokemon.types.map((item) => item.type.name).join(", ");

  const habilidades = pokemon.abilities
    .map((item) => item.ability.name)
    .join(", ");

  const nomesStats = {
    hp: "HP",
    attack: "Ataque",
    defense: "Defesa",
    "special-attack": "Ataque Especial",
    "special-defense": "Defesa Especial",
    speed: "Velocidade",
  };

  let estatisticas = "";

  pokemon.stats.forEach((item) => {
    const nome = nomesStats[item.stat.name];
    const valor = item.base_stat;

    estatisticas += `
            <div class="estatistica">
                <span>${nome}: ${valor}</span>
                <div class="barra">
                    <div class="barra-progresso"
                    style="width: ${(Math.min(valor, 255) / 255) * 100}%"></div>
                </div>
            </div>
        `;
  });

  detalhes.innerHTML = `
        <img src="${imagem}" alt="${pokemon.name}">
        <h2>${pokemon.name.toUpperCase()}</h2>
        <p>Número: #${pokemon.id}</p>
        <p>Tipo: ${tipos}</p>
        <p>Altura: ${pokemon.height / 10} m</p>
        <p>Peso: ${pokemon.weight / 10} kg</p>
        <p>Experiência base: ${pokemon.base_experience ?? "Não disponível"}</p>
        <p>Habilidades: ${habilidades}</p>

        <div class="estatisticas">
            <h3>Estatísticas</h3>
            ${estatisticas}
        </div>
    `;

  modal.style.display = "flex";
}

const modal = document.getElementById("modal-pokemon");

document.getElementById("fechar-modal").addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", (evento) => {
  if (evento.target === modal) {
    modal.style.display = "none";
  }
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    modal.style.display = "none";
  }
});

carregarPokemon();
