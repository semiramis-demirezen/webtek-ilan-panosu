// ilan bazli basvuru takibi icin app.js dosyasindaki fonksiyonu kullanir
import { basvuruKaydet } from "./app.js"; 

const form = document.getElementById("basvuru");
const ileti = document.getElementById("basvuru-ileti");

// form gonderildiginde basvuruyu kaydeder
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const id = Number(
    document.getElementById("basvuru-ilan").value
  );

  if (basvuruKaydet(id)) {
    ileti.textContent = "Başvurunuz alındı.";
    form.reset();
  } else {
    ileti.textContent = "Başvuru kaydedilemedi.";
  }
});