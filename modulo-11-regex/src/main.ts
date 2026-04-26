import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <main class="container">
    <section class="card">
      <h1>Extraer imágenes</h1>

      <textarea id="html" placeholder="Pega aquí HTML con etiquetas img"></textarea>
      <button id="btn">Extraer enlaces</button>

      <div id="result"></div>
    </section>
  </main>
`;

const html = document.querySelector<HTMLTextAreaElement>("#html")!;
const btn = document.querySelector<HTMLButtonElement>("#btn")!;
const result = document.querySelector<HTMLDivElement>("#result")!;

btn.addEventListener("click", () => {
  const regex = /<img[^>]+src=["']([^"']+)["'][^>]*>/g;
  const urls = [...html.value.matchAll(regex)].map((match) => match[1]);

  result.innerHTML =
    urls.length === 0
      ? "<p>No se encontraron imágenes</p>"
      : urls.map((url) => `<p>${url}</p>`).join("");
});
