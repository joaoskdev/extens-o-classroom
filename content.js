function renameFiles() {
  // O Drive organiza os arquivos em divs com role="row"
  const rows = document.querySelectorAll('div[role="row"]');

  rows.forEach((row) => {
    // 1. Localiza o nome do arquivo (geralmente tem um ID terminando em ':name')
    const fileNameElement = row.querySelector('div[id$=":name"]');

    // 2. Localiza o proprietário (o aluno)
    // O Drive coloca o nome do dono em uma coluna específica com aria-label ou title
    const ownerElement = row.querySelector(
      '[aria-label^="Proprietário"], [title^="Proprietário"]',
    );

    if (fileNameElement && ownerElement && !fileNameElement.dataset.modified) {
      let ownerName =
        ownerElement.getAttribute("aria-label") ||
        ownerElement.getAttribute("title");

      // Limpa o texto "Proprietário: Nome" para apenas "Nome"
      ownerName = ownerName.replace("Proprietário: ", "").split(" ")[0];

      // Aplica a mudança visual
      const originalName = fileNameElement.innerText;
      fileNameElement.innerText = `[${ownerName}] ${originalName}`;

      // Estilização para o professor saber o que foi alterado pela extensão
      fileNameElement.style.color = "#1a73e8";
      fileNameElement.style.fontWeight = "bold";

      // Marca como modificado para não entrar em loop infinito
      fileNameElement.dataset.modified = "true";
    }
  });
}

// Monitora mudanças na página (quando o professor rola a lista ou muda de pasta)
const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    if (mutation.addedNodes.length) {
      renameFiles();
      break;
    }
  }
});

observer.observe(document.body, { childList: true, subtree: true });

// Execução inicial
renameFiles();
