// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
// kaydedilen ilanlari tarayicidan okur
let basvuracaklarim = JSON.parse(
  localStorage.getItem("basvuracaklarim") || "[]"
);

// listedeki ilan sayisini gunceller
function sayaciGuncelle() {
  $("#liste-sayisi").textContent =
    `Başvuracaklarım: ${basvuracaklarim.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";

  dugme.textContent = basvuracaklarim.includes(ilan.id)
    ? "Listemden çıkar"
    : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// arama ve alan secimine gore ilanlari suzer
function suz() {
  const alan = $("#alan").value;
  const arama = $("#arama").value.trim().toLocaleLowerCase("tr-TR");

  const sonuc = ilanlar.filter(ilan => {
    const alanUygun = alan === "" || ilan.alan === alan;

    const aramaUygun =
      ilan.pozisyon.toLocaleLowerCase("tr-TR").includes(arama) ||
      ilan.firma.toLocaleLowerCase("tr-TR").includes(arama);

    return alanUygun && aramaUygun;
  });

  ciz(sonuc);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    if (!yanit.ok) {
    throw new Error(`HTTP ${yanit.status}`);
    }

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

    suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}
$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);
// ilan dugmelerini tek bir olay dinleyicisiyle yonetir
$("#ilanlar").addEventListener("click", function (event) {
  if (!event.target.matches(".basvur")) return;

  const id = Number(event.target.closest(".kart").dataset.id);

  if (basvuracaklarim.includes(id)) {
    basvuracaklarim = basvuracaklarim.filter(x => x !== id);
  } else {
    basvuracaklarim.push(id);
  }

  localStorage.setItem(
    "basvuracaklarim",
    JSON.stringify(basvuracaklarim)
  );

  sayaciGuncelle();
  suz();
});

sayaciGuncelle();
baslat();
