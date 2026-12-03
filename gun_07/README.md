# Gün 7 – DOM Manipülasyonu

Blog sayfasının yan paneline (`aside`) küçük bir "DOM denemesi" alanı ekledim: bir metin ve dört buton.
JavaScript bu elemanları seçip içeriği ve class'ları değiştiriyor. Kütüphane/framework yok, düz JavaScript.

Değişen dosyalar:
- `index.html`: `aside` içine `h3`, bir `p` (`#content`) ve dört `button` eklendi. Sayfa yapısı aynı kaldı.
- `styles.css`: `.btn`, `.highlight` ve `.is-highlighted` class'ları eklendi.
- `script.js`: Gün 7 için baştan yazıldı.

## DOM nedir?

DOM (Document Object Model), tarayıcının HTML sayfasını bellekte bir **ağaç yapısı** olarak tutmasıdır.
`html` en üstte, altında `head` ve `body`, onların altında `header`, `main`, `article` gibi elemanlar dallar halinde durur.
JavaScript bu ağaçtaki elemanlara ulaşabilir, içeriğini, stilini ve class'larını değiştirebilir, kullanıcı hareketlerine tepki verebilir.

## Elemanlar nasıl seçildi?

- `document.getElementById("content")`: id'si `content` olan tek elemanı seçer.
- `document.querySelector("#changeBtn")`: CSS seçiciyle **ilk eşleşen** elemanı seçer (dört butonu bu şekilde seçtim).
- `document.querySelectorAll(".post__title")`: eşleşen **hepsini** bir liste olarak getirir (3 yazı başlığı).
  Listeyi `for` döngüsüyle ve `postTitles[i]` ile gezdim.

Her olay dinleyicisinden önce elemanın var olup olmadığını (`!== null`) kontrol ettim. Eleman bulunamazsa
`null` döner ve onunla işlem yapmaya çalışmak hata verir.

## İçerik nasıl değiştirildi?

- **`textContent`:** "Metni değiştir" butonu `content.textContent = "İçerik değişti! (1. tıklama)"` ile yazıyı değiştirir.
  Verilen metni olduğu gibi yazar, içindeki etiketler düz yazı olarak görünür.
- **`innerHTML`:** "HTML ile değiştir" butonu `<strong>` ve `<em>` içeren bir metin yazar; bu etiketler gerçekten
  kalın ve italik görünür. `innerHTML` verilen metni HTML olarak yorumladığı için kullanıcıdan gelen veriyle
  kullanılması güvenlik riskidir. Ben sadece kendi yazdığım sabit metinle kullandım.

## CSS class'ları nasıl yönetildi?

- **`classList.toggle("highlight")`:** "Metni değiştir" butonuna her basışta `#content` elemanına `highlight` class'ı
  yoksa eklenir, varsa kaldırılır. Sarı zemin bu yüzden bir açılıp bir kapanıyor.
- **`classList.add("is-highlighted")`:** "Başlıkları vurgula" butonu, `querySelectorAll` ile bulunan üç yazı başlığına
  bu class'ı ekler (renk ve altı çizili olur).
- **`classList.remove("is-highlighted")`:** "Vurguyu kaldır" butonu class'ı geri kaldırır.

Stil kuralları CSS'te, class'ı ekleyip kaldırma işi JavaScript'te. JavaScript doğrudan renk yazmıyor.

## Olay dinleme

Her buton için `addEventListener("click", () => { ... })` kullandım. Olay yöneticilerini kısa tuttum: her biri tek bir işi yapıyor.
Tıklama sayısını tutan `clickCount` değişkeni `let` ile tanımlı, çünkü değeri değişiyor.

## Test ettiğim durumlar

- "Metni değiştir" iki kez tıklandı: metin güncellendi, `highlight` ilkinde eklendi, ikincisinde kalktı.
- "HTML ile değiştir": metin kalın/italik göründü.
- "Başlıkları vurgula": 3 başlığın hepsi vurgulandı. "Vurguyu kaldır": hepsinden kalktı.
- Tarayıcı konsolunda hata çıkmadı. 375px, 800px ve 1280px genişliklerinde yatay kaydırma yok.

## Karşılaştığım zorluklar

- `getElementById` ile `querySelector` arasındaki farkı ilk başta ayırt edemedim. `querySelector`'da id için `#` işareti yazmak gerekiyor.
- `querySelectorAll`'un tek bir eleman değil bir liste döndürdüğünü, bu yüzden `classList`'i doğrudan liste üzerinde değil
  tek tek elemanlarda kullanmam gerektiğini anlamam zaman aldı.
- `textContent` ile `innerHTML` arasındaki farkı iki butonu yan yana deneyerek anladım.
