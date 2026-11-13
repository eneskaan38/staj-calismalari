// ==========================================================
// Gün 4 – JavaScript Temelleri
// Bu dosya sayfa açılınca çalışır. Kullanıcıdan bilgi alır,
// basit hesaplar yapar ve sonucu ekranda gösterir.
// ==========================================================

// ----------------------------------------------------------
// 1. DEĞİŞKENLER (const ve let) + VERİ TÜRLERİ
// const: değeri sonradan değişmeyecekse
// let  : değeri sonradan değişecekse
// (var kullanılmıyor)
// ----------------------------------------------------------
const siteName = "Defter";        // String  (metin)
const currentYear = 2026;         // Number  (sayı)
const isLoggedIn = false;         // Boolean (true / false)

// ----------------------------------------------------------
// 2. KULLANICIDAN VERİ AL (prompt)
// prompt() her zaman METİN (String) döner, sayı bile olsa.
// ----------------------------------------------------------
const userName = prompt("Lütfen adınızı girin:");
const birthYearText = prompt("Doğum yılınızı girin (örnek: 2005):");

// Metni sayıya çeviriyoruz, çünkü hesap yapacağız
const birthYear = Number(birthYearText);

// ----------------------------------------------------------
// 3. OPERATÖRLER
// ----------------------------------------------------------

// Aritmetik operatörler: + - * /
const userAge = currentYear - birthYear;      // çıkarma
const ageInMonths = userAge * 12;             // çarpma
const halfOfAge = userAge / 2;                // bölme
const yearsTo100 = 100 - userAge;             // çıkarma

// Karşılaştırma operatörleri: sonuç her zaman true ya da false (Boolean)
const isAdult = userAge >= 18;                // büyük eşit
const isYoungerThan30 = userAge < 30;         // küçük
const isOlderThan50 = userAge > 50;           // büyük
const isNot18 = userAge != 18;                // eşit değil

// let: değeri sonradan değişen değişken
let greeting = "Merhaba, " + userName;        // + ile metin birleştirme
greeting = greeting + "! " + siteName + " sitesine hoş geldin.";   // = ile yeniden atama

let visitCount = 0;
visitCount = visitCount + 1;                  // sayacı bir artır

// ----------------------------------------------------------
// 4. == ile === FARKI
// == değeri karşılaştırır, türü umursamaz  ("20" ile 20 eşit sayılır)
// === hem değeri hem türü karşılaştırır      ("20" ile 20 eşit değildir)
// ----------------------------------------------------------
const looseEqual = birthYearText == birthYear;    // metin == sayı
const strictEqual = birthYearText === birthYear;  // metin === sayı

// ----------------------------------------------------------
// 5. ÇIKTI: alert ve console.log
// ----------------------------------------------------------
alert(greeting);
alert("Tahmini yaşınız: " + userAge);

// Detaylar tarayıcı konsolunda (F12 > Console)
console.log("--- Kullanıcı bilgileri ---");
console.log("Ad:", userName);
console.log("Yaş:", userAge);
console.log("Ay olarak yaş:", ageInMonths);
console.log("Yaşın yarısı:", halfOfAge);
console.log("100 yaşına kalan yıl:", yearsTo100);
console.log("Ziyaret sayısı:", visitCount);

console.log("--- Karşılaştırmalar (Boolean) ---");
console.log("Reşit mi (>= 18)?", isAdult);
console.log("30'dan küçük mü (< 30)?", isYoungerThan30);
console.log("50'den büyük mü (> 50)?", isOlderThan50);
console.log("18 değil mi (!= 18)?", isNot18);

console.log("--- == ile === farkı ---");
console.log('"' + birthYearText + '" == ' + birthYear, "→", looseEqual);
console.log('"' + birthYearText + '" === ' + birthYear, "→", strictEqual);

console.log("--- Veri türleri (typeof) ---");
console.log("siteName:", typeof siteName);
console.log("currentYear:", typeof currentYear);
console.log("isLoggedIn:", typeof isLoggedIn);
console.log("birthYearText (prompt'tan gelen):", typeof birthYearText);
console.log("birthYear (Number ile çevrilmiş):", typeof birthYear);
