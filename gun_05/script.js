// ==========================================================
// Gün 5 – Koşullar ve Döngüler
// Görev: Birkaç sınav notunu al, ortalamayı hesapla,
// harf notuna karar ver.
//
// ALGORİTMA (adım adım):
//   Girdi  : sınav notları (kullanıcıdan)
//   İşlem  : notları topla -> sınav sayısına böl -> harf notunu seç
//   Çıktı  : ortalama + harf notu + mesaj
// ==========================================================

const examCount = 3;      // kaç sınav notu alınacak
let total = 0;            // notların toplamı (her turda artacak)

// ----------------------------------------------------------
// 1. FOR DÖNGÜSÜ: aynı soruyu sınav sayısı kadar tekrar sor
// ----------------------------------------------------------
for (let i = 1; i <= examCount; i++) {
  let grade = Number(prompt(i + ". sınav notunu girin (0-100):"));

  // ----------------------------------------------------------
  // 2. WHILE DÖNGÜSÜ: not geçersizse (sayı değil ya da 0-100
  //    dışında) geçerli bir not girilene kadar tekrar sor.
  //    Kaç kez tekrar edeceğimizi önceden bilmiyoruz,
  //    bu yüzden while kullanıyoruz.
  // ----------------------------------------------------------
  while (isNaN(grade) || grade < 0 || grade > 100) {
    grade = Number(prompt("Geçersiz not! 0 ile 100 arasında bir sayı girin (" + i + ". sınav):"));
  }

  total = total + grade;
  console.log(i + ". sınav notu:", grade);
}

// ----------------------------------------------------------
// 3. ORTALAMA
// ----------------------------------------------------------
const average = Math.round((total / examCount) * 100) / 100;   // 2 basamağa yuvarla
console.log("Toplam:", total);
console.log("Ortalama:", average);

// ----------------------------------------------------------
// 4. IF / ELSE IF / ELSE: ortalamaya göre harf notu
//    Koşullar yukarıdan aşağı sırayla kontrol edilir,
//    ilk doğru olan çalışır, gerisi atlanır.
// ----------------------------------------------------------
let letter;

if (average >= 85) {
  letter = "AA";
} else if (average >= 70) {
  letter = "BB";
} else if (average >= 50) {
  letter = "CC";
} else {
  letter = "FF";
}

// ----------------------------------------------------------
// 5. SWITCH: harf notuna göre mesaj seç
//    Tek bir değeri (letter) birçok olası değerle karşılaştırırken
//    switch if/else if zincirinden daha okunaklıdır.
// ----------------------------------------------------------
let message;

switch (letter) {
  case "AA":
    message = "Mükemmel, harika bir sonuç!";
    break;
  case "BB":
    message = "Çok iyi, böyle devam.";
    break;
  case "CC":
    message = "Geçtin, ama biraz daha çalışırsan daha iyi olur.";
    break;
  default:
    message = "Maalesef kaldın, tekrar çalışmak gerekiyor.";
}

// ----------------------------------------------------------
// 6. BASİT BİR FOR DÖNGÜSÜ DAHA: ortalamayı çubuk olarak göster
//    Her 10 puan için bir kare çizer.
// ----------------------------------------------------------
let bar = "";
for (let i = 0; i < Math.round(average / 10); i++) {
  bar = bar + "■";
}
console.log("Not çubuğu:", bar);

// ----------------------------------------------------------
// 7. ÇIKTI
// ----------------------------------------------------------
console.log("Harf notu:", letter);
console.log("Mesaj:", message);

alert("Ortalama: " + average + "\nHarf notu: " + letter + "\n" + message);
