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

  const urls = [...html.value.matchAll(regex)].map((m) => m[1]);

  if (urls.length === 0) {
    result.innerHTML = "<p>No se encontraron imágenes</p>";
    return;
  }

  result.innerHTML = urls.map((u) => `<p>${u}</p>`).join("");
});