let pokemonCarregados = [];

async function carregarPokemon() {
  const resposta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");

  const dados = await resposta.json();

  const detalhes = await Promise.all(
    dados.results.map(async (pokemon) => {
      const respostaPokemon = await fetch(pokemon.url);

      return await respostaPokemon.json();
    }),
  );

  pokemonCarregados = detalhes;

  mostrarPokemon(pokemonCarregados);
}

carregarPokemon();

function mostrarPokemon(lista) {
  const catalogo = document.getElementById("lista-pokemon");

  catalogo.innerHTML = "";

  lista.forEach((pokemon) => {
    const nome = pokemon.name;
    const numero = pokemon.id;
    const imagem = pokemon.sprites.front_default;
    const tipo = pokemon.types[0].type.name;

    const card = document.createElement("div");

    card.classList.add("card-pokemon");

    card.innerHTML = `
            <img src="${imagem}" alt="${nome}">

            <h3>${nome.toUpperCase()}</h3>

            <p>#${numero}</p>

            <p>Tipo: ${tipo}</p>
        `;
    card.addEventListener("click", () => {
      mostrarDetalhes(pokemon);
    });
    catalogo.appendChild(card);
  });
}

const campoBusca = document.getElementById("busca");

const botaoBusca = document.querySelector(".pesquisa button");

function pesquisarPokemon() {
  const pesquisa = campoBusca.value.toLowerCase();

  const resultado = pokemonCarregados.filter((pokemon) => {
    return (
      pokemon.name.includes(pesquisa) || pokemon.id.toString() === pesquisa
    );
  });

  mostrarPokemon(resultado);
}

botaoBusca.addEventListener("click", pesquisarPokemon);

campoBusca.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    pesquisarPokemon();
  }
});

function mostrarDetalhes(pokemon) {
  const modal = document.getElementById("modal-pokemon");
  const detalhes = document.getElementById("detalhes-pokemon");

  const nome = pokemon.name.toUpperCase();
  const imagem = pokemon.sprites.other["official-artwork"].front_default;
  const numero = pokemon.id;

  const tipos = pokemon.types
    .map((item) => {
      return item.type.name;
    })
    .join(", ");

  const altura = pokemon.height / 10;
  const peso = pokemon.weight / 10;

  const habilidades = pokemon.abilities
    .map((item) => {
      return item.ability.name;
    })
    .join(", ");

  const experiencia = pokemon.base_experience ?? "Não disponível";

  const nomesEstatisticas = {
    hp: "HP",
    attack: "Ataque",
    defense: "Defesa",
    "special-attack": "Ataque Especial",
    "special-defense": "Defesa Especial",
    speed: "Velocidade",
  };

  const estatisticas = pokemon.stats
    .map((item) => {
      const nomeStat = nomesEstatisticas[item.stat.name];
      const valor = item.base_stat;

      return `
            <div class="estatistica">
                <span>${nomeStat}: ${valor}</span>

                <div class="barra">
                    <div class="barra-progresso"
                    style="width: ${(Math.min(valor, 255) / 255) * 100}%">
                    </div>
                </div>
            </div>
        `;
    })
    .join("");

  detalhes.innerHTML = `
        <img src="${imagem}" alt="${nome}">

        <h2>${nome}</h2>

        <p>Número: #${numero}</p>

        <p>Tipo: ${tipos}</p>

        <p>Altura: ${altura} m</p>

        <p>Peso: ${peso} kg</p>

        <p>Experiência base: ${experiencia}</p>

        <p>Habilidades: ${habilidades}</p>

        <div class="estatisticas">
            <h3>Estatísticas</h3>
            ${estatisticas}
        </div>
    `;

  modal.style.display = "flex";
}

const modal = document.getElementById("modal-pokemon");

const fecharModal = document.getElementById("fechar-modal");

fecharModal.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", (evento) => {
  if (evento.target === modal) {
    modal.style.display = "none";
  }
});
