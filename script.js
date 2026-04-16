const projetos = [
  {
    nome: "Site de Portfólio",
    descricao: "Meu primeiro site",
    link: "#"
  },
  {
    nome: "Sistema de Login",
    descricao: "Projeto com HTML, CSS e JS",
    link: "#"
  }
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const div = document.createElement("div");
  div.classList.add("card");

  div.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
    <a href="${projeto.link}">Ver</a>
  `;

  lista.appendChild(div);
});