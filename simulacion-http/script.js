function hacerPeticion(metodo) {
  const url = metodo === "GET" || metodo === "DELETE"
    ? "https://jsonplaceholder.typicode.com/posts/1"
    : "https://jsonplaceholder.typicode.com/posts";

  const inicio = performance.now();

  console.log("URL solicitada:", url);
  console.log("Método usado:", metodo);

  fetch(url, {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: metodo === "POST" || metodo === "PUT"
      ? JSON.stringify({ title: "Nuevo título", body: "Contenido demo", userId: 1 })
      : undefined
  })
    .then(respuesta => {
      const fin = performance.now();
      const tiempo = fin - inicio;

      console.log("Código de estado:", respuesta.status);
      console.log("Tiempo de respuesta (ms):", tiempo.toFixed(2));

      return respuesta.json().then(data => ({
        data,
        status: respuesta.status,
        tiempo
      }));
    })
    .then(({ data, status, tiempo }) => {
      document.getElementById("resultado").textContent =
        `Método: ${metodo}
` +
        `URL: ${url}
` +
        `Código de estado: ${status}
` +
        `Tiempo respuesta: ${tiempo.toFixed(2)} ms

` +
        JSON.stringify(data, null, 2);
    })
    .catch(error => {
      console.error("Error:", error);
      document.getElementById("resultado").textContent = "Error en la petición";
    });
}