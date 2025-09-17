fetch("https://api.nasa.gov/planetary/apod?api_key=eVeWjXWozCgd9BfqOsQWYpNA93nR8BLwBrw6PaTh&date")
  .then(res => res.json())
  .then(datos => {
    const contenedor = document.querySelector("#contenedor");

    contenedor.innerHTML = `
      <h2>${datos.title}</h2>
      <p><strong>Fecha:</strong> ${datos.date}</p>
      <img src="${datos.url}" alt="${datos.title}" width="500">
      <p>${datos.explanation}</p>
    `;
  });

contenedor.innerHTML = `
<h2>${datos.title}</h2>
<p><strong>Fecha:</strong> ${datos.date}</p>
<img src="${datos.url}" alt="${datos.title}" width= "500">
<p>${datos.explanation}</p> `

const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const modal = document.getElementById("modal");

openBtn.addEventListener("click", () => {
  modal.classList.add("open");
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("open");
});

// https://www.youtube.com/watch?v=r_PL0K2fGkY