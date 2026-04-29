const API_URL = "https://rickandmortyapi.com/api/character";

const elements = {
  grid: document.querySelector("#characters-grid"),
  message: document.querySelector("#message"),
  searchForm: document.querySelector("#search-form"),
  searchInput: document.querySelector("#search-input"),
  statusButtons: document.querySelector("#status-buttons"),
  prevButton: document.querySelector("#prev-page"),
  nextButton: document.querySelector("#next-page"),
  pageInfo: document.querySelector("#page-info"),
  modal: document.querySelector("#character-modal"),
  modalContent: document.querySelector("#modal-content"),
  modalClose: document.querySelector("#modal-close")
};

const state = {
  page: 1,
  totalPages: 1,
  search: "",
  status: "",
  characters: []
};

function buildUrl() {
  const params = new URLSearchParams();

  params.set("page", state.page);

  if (state.search) {
    params.set("name", state.search);
  }

  if (state.status) {
    params.set("status", state.status);
  }

  return `${API_URL}?${params.toString()}`;
}

function setMessage(text) {
  elements.message.textContent = text;
}

function getStatusClass(status) {
  return status.toLowerCase() === "alive"
    ? "alive"
    : status.toLowerCase() === "dead"
      ? "dead"
      : "unknown";
}

function translateStatus(status) {
  const labels = {
    Alive: "Vivo",
    Dead: "Morto",
    unknown: "Desconhecido"
  };

  return labels[status] || status;
}

function renderCharacters(characters) {
  elements.grid.innerHTML = characters
    .map((character) => {
      const statusClass = getStatusClass(character.status);

      return `
        <article class="character-card">
          <div class="character-image">
            <img src="${character.image}" alt="${character.name}">
          </div>
          <div class="character-content">
            <span class="status ${statusClass}">${translateStatus(character.status)}</span>
            <h2>${character.name}</h2>
            <div class="character-info">
              <p><strong>Especie:</strong> ${character.species}</p>
              <p><strong>Origem:</strong> ${character.origin.name}</p>
            </div>
            <button class="details-button" type="button" data-id="${character.id}">
              Ver detalhes
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function updatePagination() {
  elements.pageInfo.textContent = `Pagina ${state.page} de ${state.totalPages}`;
  elements.prevButton.disabled = state.page === 1;
  elements.nextButton.disabled = state.page === state.totalPages;
}

async function loadCharacters() {
  setMessage("Carregando personagens...");
  elements.grid.innerHTML = "";

  try {
    const response = await fetch(buildUrl());

    if (!response.ok) {
      throw new Error("Nenhum personagem encontrado.");
    }

    const data = await response.json();

    state.characters = data.results;
    state.totalPages = data.info.pages;

    renderCharacters(state.characters);
    updatePagination();
    setMessage(`${data.info.count} personagem(ns) encontrado(s).`);
  } catch (error) {
    state.characters = [];
    state.totalPages = 1;
    elements.grid.innerHTML = "";
    updatePagination();
    setMessage(error.message || "Nao foi possivel carregar os dados da API.");
  }
}

function openCharacterDetails(characterId) {
  const character = state.characters.find((item) => item.id === Number(characterId));

  if (!character) {
    return;
  }

  elements.modalContent.innerHTML = `
    <div class="modal-body">
      <img src="${character.image}" alt="${character.name}">
      <div class="modal-details">
        <p class="eyebrow">Detalhes do personagem</p>
        <h2>${character.name}</h2>
        <p><strong>Status:</strong> ${translateStatus(character.status)}</p>
        <p><strong>Especie:</strong> ${character.species}</p>
        <p><strong>Genero:</strong> ${character.gender}</p>
        <p><strong>Origem:</strong> ${character.origin.name}</p>
        <p><strong>Ultima localizacao:</strong> ${character.location.name}</p>
        <p><strong>Episodios:</strong> ${character.episode.length}</p>
      </div>
    </div>
  `;

  elements.modal.showModal();
}

elements.searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.search = elements.searchInput.value.trim();
  state.page = 1;
  loadCharacters();
});

elements.statusButtons.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  document
    .querySelectorAll("#status-buttons button")
    .forEach((item) => item.classList.remove("active"));

  button.classList.add("active");
  state.status = button.dataset.status;
  state.page = 1;
  loadCharacters();
});

elements.grid.addEventListener("click", (event) => {
  const button = event.target.closest(".details-button");

  if (button) {
    openCharacterDetails(button.dataset.id);
  }
});

elements.prevButton.addEventListener("click", () => {
  if (state.page > 1) {
    state.page -= 1;
    loadCharacters();
  }
});

elements.nextButton.addEventListener("click", () => {
  if (state.page < state.totalPages) {
    state.page += 1;
    loadCharacters();
  }
});

elements.modalClose.addEventListener("click", () => {
  elements.modal.close();
});

elements.modal.addEventListener("click", (event) => {
  if (event.target === elements.modal) {
    elements.modal.close();
  }
});

loadCharacters();
