async function mostrarPosts() {
  const lista = document.querySelector("#posts");
  const estado = document.querySelector("#estado");

  try {
    const respuesta = await fetch(
      "https://jsonplaceholder.typicode.com/posts?usuarioId=1"
    );

    if (!respuesta.ok) {
      throw new Error("La respuesta de la API no fue correcta.");
    }

    const publicaciones = await respuesta.json();

    lista.innerHTML = publicaciones
      .map(publicacion => `<li>${publicacion.title}</li>`)
      .join("");

    estado.textContent = `${publicaciones.length} publicaciones cargadas.`;
  } catch (error) {
    lista.innerHTML = "<li>No se pudo cargar la información</li>";
    estado.textContent = "Ocurrió un error.";
    console.error(error);
  }
}

mostrarPosts();