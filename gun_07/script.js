// ==========================================================
// Gün 7 – DOM Manipülasyonu
// DOM (Document Object Model): tarayıcının HTML sayfasını
// bir AĞAÇ yapısı olarak bellekte tutmasıdır. JavaScript bu
// ağaçtaki elemanlara ulaşıp içeriklerini ve class'larını
// değiştirebilir.
// (index.html'de script "defer" ile yüklendiği için bu kod
//  çalışırken HTML elemanları zaten hazırdır.)
// ==========================================================

// ----------------------------------------------------------
// 1. ELEMAN SEÇME
// ----------------------------------------------------------
// id ile tek eleman
const content = document.getElementById("content");

// CSS seçici ile ilk eşleşen eleman
const changeBtn = document.querySelector("#changeBtn");
const htmlBtn = document.querySelector("#htmlBtn");
const highlightBtn = document.querySelector("#highlightBtn");
const clearBtn = document.querySelector("#clearBtn");

// CSS seçici ile EŞLEŞEN HEPSİ (liste döner)
const postTitles = document.querySelectorAll(".post__title");

console.log("Bulunan yazı başlığı sayısı:", postTitles.length);

// ----------------------------------------------------------
// 2. İÇERİK DEĞİŞTİRME (textContent) + CLASS TOGGLE
// Buton tıklanınca metni değiştir, "highlight" class'ını aç/kapat.
// Elemanın var olup olmadığını önce kontrol ediyoruz (null değilse).
// ----------------------------------------------------------
let clickCount = 0;   // değeri değiştiği için let

if (changeBtn !== null && content !== null) {
  changeBtn.addEventListener("click", () => {
    clickCount = clickCount + 1;
    content.textContent = "İçerik değişti! (" + clickCount + ". tıklama)";
    content.classList.toggle("highlight");   // varsa kaldırır, yoksa ekler
  });
}

// ----------------------------------------------------------
// 3. innerHTML
// textContent: verilen metni olduğu gibi yazar (etiketler de düz yazı olur).
// innerHTML  : verilen metni HTML olarak yorumlar (<strong> gerçekten kalın olur).
// Not: innerHTML'e kullanıcıdan gelen veriyi koymak güvenlik riski
// oluşturur, bu yüzden sadece kendi yazdığımız sabit metinle kullanıyoruz.
// ----------------------------------------------------------
if (htmlBtn !== null && content !== null) {
  htmlBtn.addEventListener("click", () => {
    content.innerHTML = "Bu metin <strong>kalın</strong> ve <em>italik</em> yazıldı.";
  });
}

// ----------------------------------------------------------
// 4. CLASS EKLEME (classList.add) – querySelectorAll ile bulunan hepsine
// ----------------------------------------------------------
if (highlightBtn !== null) {
  highlightBtn.addEventListener("click", () => {
    for (let i = 0; i < postTitles.length; i++) {
      postTitles[i].classList.add("is-highlighted");
    }
  });
}

// ----------------------------------------------------------
// 5. CLASS KALDIRMA (classList.remove)
// ----------------------------------------------------------
if (clearBtn !== null) {
  clearBtn.addEventListener("click", () => {
    for (let i = 0; i < postTitles.length; i++) {
      postTitles[i].classList.remove("is-highlighted");
    }
  });
}
