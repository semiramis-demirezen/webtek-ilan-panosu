# Staj ve İş İlanı Panosu

Web Teknolojileri dersi kapsamında geliştirilen staj ve iş ilanı panosu projesidir. Kullanıcılar ilanları inceleyebilir, arayabilir, filtreleyebilir ve başvuru durumlarını takip edebilir.

## Kullanılan Teknolojiler

- HTML5
- CSS3
- JavaScript
- JSON
- Fetch API
- LocalStorage
- ES Modules

## Proje Özellikleri

- Anlamsal HTML5 sayfa yapısı
- CSS değişkenleri ile renk teması
- Farklı ekran boyutlarına uyumlu tasarım
- JSON dosyasından ilanların okunması
- Dinamik ilan kartlarının oluşturulması
- Alana göre filtreleme
- Pozisyon ve firma adına göre arama
- Yükleniyor, hata, boş liste ve veri durumlarının gösterilmesi
- HTML5 başvuru formu doğrulaması
- Başvurulacak ilanların kaydedilmesi
- Başvurulan ilanların takip edilmesi
- Aynı ilana tekrar başvurunun engellenmesi
- LocalStorage ile ilan durumlarının saklanması

## Dosya Yapısı

| Dosya | Açıklama |
|---|---|
| index.html | Sayfanın HTML yapısı |
| stil.css | Sayfanın tasarımı ve responsive düzeni |
| app.js | İlan kartları, filtreleme ve ilan takibi |
| form.js | Başvuru formu işlemleri |
| veri.js | JSON verilerinin alınması |
| ilanlar.json | Staj ve iş ilanlarının bilgileri |
| README.md | Proje açıklamaları |

## Projenin Çalıştırılması

1. Proje klasörü VS Code ile açılır.
2. Live Server eklentisi kullanılarak index.html çalıştırılır.
3. Tarayıcı üzerinden ilanlar incelenebilir ve başvuru işlemleri gerçekleştirilebilir.

## Başvuru Takibi

Kullanıcılar ilgilendikleri ilanları listelerine ekleyebilir ve listelerinden çıkarabilir. Başvuru formunda ilgili ilan seçilerek başvuru yapılabilir. Başvuru durumları LocalStorage ile saklanır.

Başvuru işlemleri simülasyondur. Herhangi bir sunucuya başvuru gönderilmez.

## GitHub Pages

https://semiramis-demirezen.github.io/webtek-ilan-panosu/

## Geliştirme Adımları

### Adım 0 - Depo ve yayın
GitHub deposu oluşturuldu ve ilk HTML sayfası eklendi.

### Adım 1 - Anlamsal HTML
Header, nav, main, section ve footer kullanılarak
sayfanın temel yapısı oluşturuldu.

### Adım 2 - Başvuru formu
Başvuru formu ve HTML5 doğrulama kuralları eklendi.
Form gönderiminde sayfanın yenilenmesi engellendi.

### Adım 3 - Renk teması
Öğrenci numarasına uygun renk tonu belirlendi.
CSS değişkenleri kullanılarak renk teması oluşturuldu.

### Adım 4 - Duyarlı tasarım
CSS Grid kullanılarak farklı ekran boyutlarına
uyum sağlayan ilan kartları oluşturuldu.

### Adım 5 - JSON ve Fetch
JSON dosyasından ilanlar okunarak dinamik kartlar
oluşturuldu. İki yeni ilan eklendi.

### Adım 6 - Arama ve filtreleme
İlanların alan, pozisyon ve firma adına göre
filtrelenmesi sağlandı.

### Adım 7 - Başvuracaklarım
İlanların listeye eklenmesi ve çıkarılması sağlandı.
Liste bilgileri LocalStorage ile saklandı.

### Adım 8 - ES modülleri
Veri getirme işlemleri veri.js dosyasına taşındı.
Import ve export kullanılarak modül yapısı oluşturuldu.

### Ek özellik
Başvurulan ilanların takip edilmesi ve aynı ilana
tekrar başvuru yapılmasının engellenmesi sağlandı.
Başvuru takibi özelliği nedeniyle form.js dosyası da
ES modülü olarak düzenlendi. Böylece app.js içerisindeki
başvuru kaydetme fonksiyonunun tekrar yazılmadan
kullanılması sağlandı.

## Yapay Zeka Kullanımı

Projenin geliştirilmesi sırasında ChatGPT'den kod
örnekleri, teknik açıklamalar ve karşılaşılan
hataların çözümü konusunda destek alınmıştır.
Kodların projeye uygulanması, düzenlenmesi,
test edilmesi ve GitHub işlemleri tarafımdan
gerçekleştirilmiştir.

## Geliştirici

Semiramis Demirezen

2026 - Web Teknolojileri