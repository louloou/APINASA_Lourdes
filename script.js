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

