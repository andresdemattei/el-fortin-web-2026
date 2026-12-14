const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
$(".burger").onclick = () =>
  $(".burger").setAttribute("aria-expanded", $("nav").classList.toggle("show"));
$("nav").onclick = () => {
  $("nav").classList.remove("show");
  $(".burger").setAttribute("aria-expanded", false);
};
all("dialog").forEach((d) => {
  d.addEventListener("click", (e) => {
    if (
      e.target.closest(".close") ||
      (e.target === d && e.clientX < d.getBoundingClientRect().left)
    )
      d.close();
  });
});
async function copyNote(el, btn) {
  try {
    await navigator.clipboard.writeText(el.value);
    btn.textContent = "Mensaje copiado";
  } catch {
    el.focus();
    el.select();
    btn.textContent = "Copiá el texto seleccionado";
  }
}
const services = [
  [
    "Vigilancia presencial",
    "Custodia y vigilancia interna de bienes y establecimientos.",
  ],
  [
    "Traslado y acompañamiento",
    "Traslado de valores y acompañamiento de vehículos.",
  ],
  ["Alarmas monitoreadas", "Sistemas de alarma con servicio de monitoreo."],
  [
    "Cámaras y CCTV",
    "Instalación de cámaras y circuitos cerrados de televisión.",
  ],
];
services.forEach(([name, desc], i) => {
  $(".list").insertAdjacentHTML(
    "beforeend",
    `<details name="service" ${i ? "" : "open"}><summary>${name}</summary><p>${desc}</p><button class="consult">Consultar por este servicio</button></details>`,
  );
  $("#service").add(new Option(name, name));
});
$("#service").add(new Option("Asesoramiento general", "Asesoramiento general"));
all(".consult").forEach(
  (b, i) =>
    (b.onclick = () => {
      $("#service").selectedIndex = i ? i - 1 : 4;
      $("dialog").showModal();
    }),
);
all(".strip a").forEach(
  (a, i) => (a.onclick = () => (all("details")[i].open = true)),
);
$("form").onsubmit = (e) => {
  e.preventDefault();
  location.href =
    "mailto:info@elfortinseguridad.com.ar?subject=" +
    encodeURIComponent($("#service").value) +
    "&body=" +
    encodeURIComponent(
      "Localidad: " + $("input").value + "\n" + $("textarea").value,
    );
};
