# Gün 5 – Koşullar ve Döngüler

Sayfaya bağlı `script.js` bu gün yeniden yazıldı: kullanıcıdan 3 sınav notu alıyor, ortalamayı hesaplıyor
ve harf notuna karar veriyor. `index.html` ve `styles.css` Gün 4'tekiyle aynı. Kütüphane yok, düz JavaScript.

## Algoritma nasıl tasarlandı?

Kodlamadan önce üç soruyu cevapladım:

- **Girdi:** 3 sınav notu (kullanıcıdan, `prompt` ile)
- **İşlem:** Notları topla → sınav sayısına böl → ortalamaya göre harf notunu seç
- **Çıktı:** Ortalama, harf notu ve kısa bir mesaj (`alert` ile ekranda, `console.log` ile konsolda)

Adımlar: başla → her sınav için notu al (geçersizse tekrar sor) → toplamı artır → ortalamayı hesapla →
harf notunu bul → mesajı seç → sonucu göster → bitir.

## Koşullar nasıl kullanıldı?

- **`if / else if / else`:** Ortalamaya göre harf notu (`AA` ≥ 85, `BB` ≥ 70, `CC` ≥ 50, değilse `FF`).
  Koşullar yukarıdan aşağı kontrol edilir ve ilk doğru olan çalışır, bu yüzden sıralama önemli.
- **`switch`:** Harf notuna göre mesajı seçmek için. Tek bir değeri (`letter`) birçok olası değerle
  karşılaştırdığım için `switch` burada `if` zincirinden daha okunaklı. Her `case`'in sonunda `break`
  var, yoksa altındaki case de çalışırdı. `default` beklenmeyen durumu (burada `FF`) karşılıyor.

## Döngüler neden faydalı?

- **`for`:** Aynı soruyu sınav sayısı kadar sormak için. Döngü olmasaydı `prompt` satırını 3 kez
  kopyalamam gerekirdi; sınav sayısı 10 olsaydı 10 kez. Şimdi sadece `examCount` değerini değiştirmek yeterli.
  Ayrıca ortalamayı çubuk (■) olarak çizmek için de ikinci bir `for` kullandım.
- **`while`:** Kullanıcı geçersiz bir not girerse (harf ya da 0-100 dışı bir sayı) geçerli not girene kadar
  tekrar sormak için. Kullanıcının kaç kere yanlış gireceğini önceden bilmediğim için burada `for` yerine
  `while` seçtim.

## Kullandığım diğer kavramlar

`let` (değişen değerler: `total`, `letter`, `message`), `const` (değişmeyenler: `examCount`, `average`),
`Number()` ile metni sayıya çevirme, `isNaN()` ile sayı olup olmadığını kontrol etme, `Math.round()` ile yuvarlama.

## Test ettiğim değerler

- 80, 90, 70 → ortalama 80 → **BB**
- `abc`, 150, sonra 60, 40, 30 → geçersiz girişler reddedildi → ortalama 43.33 → **FF**

## Karşılaştığım zorluklar

- `while` döngüsünde koşulu doğru yazmak ilk başta kafa karıştırdı. "Geçersizse tekrar sor" mantığını koşula
  çevirmek gerekiyordu (`isNaN(grade) || grade < 0 || grade > 100`).
- `if / else if` zincirinde sıranın önemini anlamam zaman aldı. Koşulları ters sıraya yazarsam her not `CC`
  olurdu.
- `switch` içinde `break` unutulursa sonraki case'in de çalışması dikkat etmem gereken bir noktaydı.
