
let imagenFecha = document.querySelector("#imagenFecha");
let botonFecha = document.querySelector("#botonFecha");
let fechaUsuario = document.querySelector("#fecha");

botonFecha.onclick = function () {
  console.log(fechaUsuario.value);

  fetch(`https://api.nasa.gov/planetary/apod?api_key=eVeWjXWozCgd9BfqOsQWYpNA93nR8BLwBrw6PaTh&date=${fechaUsuario.value}`)
    .then(res => res.json())
    .then(fotoFecha => {
      imagenFecha.innerHTML = `<img src="${fotoFecha.hdurl || fotoFecha.url}" width="500">`;
    });
};

const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const modal = document.getElementById("modal");

openBtn.addEventListener("click", () => {
  modal.classList.add("open");
});

closeBtn.addEventListener("click", () => {
  modal.classList.remove("open");
});
