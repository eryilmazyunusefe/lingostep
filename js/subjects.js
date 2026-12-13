/* =========================================================
   LingoStep — Turkish School Subjects Curriculum (Grade-Tailored)
   ========================================================= */

window.LingoSubjects = (function () {
  const C = window.LingoCurriculum;

  const SUBJECTS = {
    math: {
      id: "math",
      icon: "📐",
      name: "Matematik",
      accent: "#4f46e5",
      desc: "İşlemler, cebir, fonksiyonlar, geometri ve problem çözme"
    },
    physics: {
      id: "physics",
      icon: "🔬",
      name: "Fizik & Fen",
      accent: "#0284c7",
      desc: "Kuvvet, hareket, enerji, elektrik, optik ve dalgalar"
    },
    chemistry: {
      id: "chemistry",
      icon: "⚗️",
      name: "Kimya",
      accent: "#059669",
      desc: "Madde, atom, periyodik tablo, bağlar ve tepkimeler"
    },
    biology: {
      id: "biology",
      icon: "🧬",
      name: "Biyoloji",
      accent: "#16a34a",
      desc: "Hücre, sistemler, genetik, fotosentez ve ekoloji"
    },
    history: {
      id: "history",
      icon: "🏛️",
      name: "Tarih & Sosyal",
      accent: "#d97706",
      desc: "İlk çağlardan Cumhuriyet'e Türk ve dünya tarihi"
    },
    geography: {
      id: "geography",
      icon: "🌍",
      name: "Coğrafya",
      accent: "#0d9488",
      desc: "İklim, harita bilgisi, yer şekilleri ve Türkiye coğrafyası"
    },
    turkish: {
      id: "turkish",
      icon: "📚",
      name: "Türkçe & Edebiyat",
      accent: "#dc2626",
      desc: "Dil bilgisi, yazım kuralları, söz sanatları ve edebiyat"
    }
  };

  const SUBJECT_ORDER = ["math", "physics", "chemistry", "biology", "history", "geography", "turkish"];

  function normalizeGradeTier(gradeId) {
    if (gradeId === "ilkokul" || gradeId === "ortaokul" || gradeId === "lise_9_10" || gradeId === "lise_11_12") {
      return gradeId;
    }
    return "lise_11_12";
  }

  const DATA = {
    // =========================================================
    // 1. MATEMATİK
    // =========================================================
    math: {
      ilkokul: {
        cards: [
          { front: "Çarpma İşlemi Nedir?", badge: "Temel İşlem", back: "Aynı sayının tekrarlı toplamının kısa yoludur (4 × 3 = 4 + 4 + 4 = 12).", tip: "Çarpma işleminde sayıların yerini değiştirsen bile sonuç değişmez (3 × 4 = 4 × 3)." },
          { front: "Çevre Uzunluğu", badge: "Geometri", back: "Bir şeklin tüm kenar uzunluklarının toplamıdır. Kare için 4 × kenar uzunluğudur.", tip: "Dikdörtgende 2 kısa + 2 uzun kenar toplanır." },
          { front: "Birim Kesir (1/n)", badge: "Kesirler", back: "Bir bütünü n eş parçaya bölüp yalnızca 1 parçasını almaktır.", tip: "Payda büyüdükçe birim kesrin değeri küçülür (1/4 > 1/8)." },
          { front: "Saat & Dakika", badge: "Ölçme", back: "1 saat = 60 dakika, yarım saat = 30 dakika, çeyrek saat = 15 dakikadır.", tip: "Günde 24 saat vardır." }
        ],
        questions: [
          { q: "Bir sınıfta 6 sıra var ve her sırada 4 öğrenci oturuyor. Sınıfta toplam kaç öğrenci vardır?", options: ["20", "24", "28", "10"], answer: 1, explanation: "6 × 4 = 24 öğrenci vardır." },
          { q: "Bir kenarı 7 cm olan karenin çevresi kaç cm'dir?", options: ["14", "21", "28", "49"], answer: 2, explanation: "Karenin 4 eşit kenarı vardır: 4 × 7 = 28 cm." },
          { q: "72 sayısının 18 eksiği kaçtır?", options: ["54", "56", "64", "90"], answer: 0, explanation: "72 - 18 = 54 olur." },
          { q: "Aşağıdaki birim kesirlerden hangisi en büyüktür?", options: ["1/8", "1/6", "1/4", "1/2"], answer: 3, explanation: "Payları 1 olan kesirlerde paydası en küçük olan (1/2) en büyüktür." },
          { q: "Saat 14.20'den 45 dakika sonra saat kaç olur?", options: ["14.55", "15.05", "15.15", "15.00"], answer: 1, explanation: "14.20 + 40 dk = 15.00, kalan 5 dk eklenince 15.05 olur." }
        ]
      },
      ortaokul: {
        cards: [
          { front: "İşlem Önceliği", badge: "Sayılar", back: "1) Üslü ifadeler, 2) Parantez içi, 3) Çarpma/Bölme (soldan sağa), 4) Toplama/Çıkarma.", tip: "Çarpma her zaman toplama işleminden önce yapılır!" },
          { front: "Üslü İfade (aⁿ)", badge: "Üslü Sayılar", back: "a sayısının kendisi ile n kez çarpılmasıdır. Örnek: 2⁵ = 32.", tip: "Sıfır hariç her sayının 0. kuvveti 1'dir (5⁰ = 1)." },
          { front: "Üçgenin İç Açıları", badge: "Geometri", back: "Her üçgenin üç iç açısının ölçüleri toplamı daima 180°'dir.", tip: "Eşkenar üçgenin her bir iç açısı 60°'dir." },
          { front: "Oran ve Yüzde (%)", badge: "Yüzdeler", back: "Bir sayının %p'sini bulmak için sayı (p / 100) ile çarpılır.", tip: "%25 bir bütünün çeyreği (1/4), %50 ise yarısıdır (1/2)." }
        ],
        questions: [
          { q: "3 + 4 × (8 - 3) işleminin sonucu kaçtır?", options: ["35", "23", "19", "25"], answer: 1, explanation: "Önce parantez (8 - 3 = 5), sonra çarpma (4 × 5 = 20), en son toplama (3 + 20 = 23)." },
          { q: "200 TL'lik bir ayakkabıya %20 indirim yapılırsa yeni fiyatı kaç TL olur?", options: ["140 TL", "160 TL", "180 TL", "150 TL"], answer: 1, explanation: "200 × 20/100 = 40 TL indirim yapılır; 200 - 40 = 160 TL." },
          { q: "3x - 7 = 14 denkleminde x değeri kaçtır?", options: ["5", "6", "7", "8"], answer: 2, explanation: "3x = 14 + 7 = 21 buradan x = 21 / 3 = 7." },
          { q: "İki iç açısı 55° ve 65° olan bir üçgenin üçüncü açısı kaç derecedir?", options: ["50°", "60°", "70°", "80°"], answer: 1, explanation: "180° - (55° + 65°) = 180° - 120° = 60°." },
          { q: "24 ile 36 sayılarının en büyük ortak böleni (EBOB) kaçtır?", options: ["6", "8", "12", "72"], answer: 2, explanation: "24 = 12×2 ve 36 = 12×3 olduğu için EBOB(24, 36) = 12'dir." }
        ]
      },
      lise_9_10: {
        cards: [
          { front: "İki Kare Farkı Özdeşliği", badge: "Cebir", back: "a² - b² = (a - b)(a + b) şeklinde çarpanlarına ayrılır.", tip: "Örnek: x² - 9 = (x - 3)(x + 3)." },
          { front: "Pisagor Teoremi", badge: "Dik Üçgen", back: "Dik üçgende dik kenarların kareleri toplamı hipotenüsün karesine eşittir: a² + b² = c².", tip: "Özel üçgenler: 3-4-5, 5-12-13, 8-15-17, 7-24-25." },
          { front: "Fonksiyon Kavramı", badge: "Fonksiyonlar", back: "f(x) kuralı tanım kümesindeki her elemanı değer kümesinde yalnızca bir elemana eşler.", tip: "Bire bir ve örten fonksiyonların tersi (f⁻¹) vardır." },
          { front: "Üslü & Köklü Kurallar", badge: "Sayılar", back: "Tabanlar aynıysa çarpmada üsler toplanır: aᵐ · aⁿ = aᵐ⁺ⁿ.", tip: "√(a²) = |a| olur (mutlak değer unutulmaz!)." }
        ],
        questions: [
          { q: "f(x) = 2x² - 3x + 4 fonksiyonu için f(3) değeri kaçtır?", options: ["11", "13", "15", "19"], answer: 1, explanation: "f(3) = 2(9) - 3(3) + 4 = 18 - 9 + 4 = 13." },
          { q: "Dik kenarları 5 cm ve 12 cm olan bir dik üçgenin hipotenüsü kaç cm'dir?", options: ["13", "15", "17", "14"], answer: 0, explanation: "5² + 12² = 25 + 144 = 169 = 13², yani hipotenüs 13 cm'dir." },
          { q: "x² - 16 = 0 denkleminin çözüm kümesi aşağıdakilerden hangisidir?", options: ["{4}", "{-4, 4}", "{-16, 16}", "{0, 4}"], answer: 1, explanation: "(x - 4)(x + 4) = 0 olduğundan kökler x = -4 ve x = 4'tür." },
          { q: "A = {1, 2, 3, 4} kümesinin kaç tane alt kümesi vardır?", options: ["8", "12", "16", "32"], answer: 2, explanation: "n elemanlı bir kümenin alt küme sayısı 2ⁿ'dir: 2⁴ = 16." },
          { q: "x + y = 10 ve x - y = 4 ise x · y çarpımı kaçtır?", options: ["18", "21", "24", "28"], answer: 1, explanation: "Taraf tarafa toplarsak 2x = 14 → x = 7, y = 3 olur. Çarpımları 7 × 3 = 21'dir." }
        ]
      },
      lise_11_12: {
        cards: [
          { front: "Logaritma Temel Özelliği", badge: "AYT / Logaritma", back: "logₐ(b) = c ⇔ aᶜ = b (a > 0, a ≠ 1, b > 0). Çarpımın logaritması toplam olur: log(xy) = log x + log y.", tip: "log₁₀(100) = 2, ln(e) = 1'dir." },
          { front: "Türev & Eğim", badge: "Analiz", back: "f'(x₀), f(x) eğrisine x = x₀ noktasında çizilen teğetin eğimini verir. d/dx(xⁿ) = n·xⁿ⁻¹.", tip: "Sabit sayının türevi 0'dır." },
          { front: "İkinci Derece Denklem (Δ)", badge: "Cebir", back: "ax² + bx + c = 0 için Δ = b² - 4ac. Kökler toplamı -b/a, kökler çarpımı c/a'dır.", tip: "Δ > 0 ise iki farklı reel kök vardır." },
          { front: "Trigonometri Özdeşliği", badge: "Trigonometri", back: "sin²x + cos²x = 1 ve tan x = sin x / cos x.", tip: "sin(2x) = 2·sin x·cos x." }
        ],
        questions: [
          { q: "log₂(32) + log₃(9) toplamının sonucu kaçtır?", options: ["5", "6", "7", "8"], answer: 2, explanation: "2⁵ = 32 → log₂(32) = 5; 3² = 9 → log₃(9) = 2. Toplam 5 + 2 = 7." },
          { q: "f(x) = x³ - 4x² + 5x fonksiyonunun türevi f'(x) nedir?", options: ["3x² - 8x + 5", "3x² - 4x + 5", "x² - 8x", "3x³ - 8x"], answer: 0, explanation: "Kuvvet kuralıyla (x³)' = 3x², (-4x²)' = -8x, (5x)' = 5 olur." },
          { q: "x² - 7x + 10 = 0 denkleminin kökler toplamı ve çarpımı sırasıyla kaçtır?", options: ["-7 ve 10", "7 ve 10", "7 ve -10", "-7 ve -10"], answer: 1, explanation: "Kökler toplamı -b/a = 7, kökler çarpımı c/a = 10'dur." },
          { q: "sin²(30°) + cos²(30°) ifadesinin değeri kaçtır?", options: ["0", "0.5", "1", "√3/2"], answer: 2, explanation: "Her x açısı için temel trigonometrik özdeşlik gereği sin²x + cos²x = 1'dir." },
          { q: "lim(x → 2) (x² - 4) / (x - 2) limitinin değeri kaçtır?", options: ["0", "2", "4", "Tanımsız"], answer: 2, explanation: "(x - 2)(x + 2) / (x - 2) = x + 2 sadeleşir; x = 2 için 2 + 2 = 4." }
        ]
      }
    },

    // =========================================================
    // 2. FİZİK & FEN
    // =========================================================
    physics: {
      ilkokul: {
        cards: [
          { front: "Kuvvetin Etkileri", badge: "Fen Bilimleri", back: "İtme ve çekme birer kuvvettir; cisimleri hızlandırabilir, yavaşlatabilir, durdurabilir ve şeklini değiştirebilir.", tip: "Oyun hamuruna bastırmak şekil değiştirme etkisidir." },
          { front: "Mıknatısın Kutupları", badge: "Mıknatıs", back: "Mıknatısın N (Kuzey) ve S (Güney) kutupları vardır. Aynı kutuplar birbirini iter, zıt kutuplar çeker.", tip: "Mıknatıs demir, nikel ve kobaltı çeker; tahta veya plastiği çekmez." },
          { front: "Işık ve Görme", badge: "Işık", back: "Görebilmek için ışık kaynağı gerekir. Güneş doğal, ampul ise yapay ışık kaynağıdır.", tip: "Ay bir ışık kaynağı değildir, Güneş ışığını yansıtır." },
          { front: "Basit Elektrik Devresi", badge: "Elektrik", back: "Pil (enerji kaynağı), ampul, bağlantı kablosu ve anahtardan oluşur.", tip: "Anahtar açıkken devre tamamlanmaz ve ampul yanmaz." }
        ],
        questions: [
          { q: "Aşağıdakilerden hangisi doğal bir ışık kaynağıdır?", options: ["El feneri", "Mum", "Güneş", "Sokak lambası"], answer: 2, explanation: "Güneş kendiliğinden ışık yayan doğal bir ışık kaynağıdır." },
          { q: "Mıknatıs aşağıdaki maddelerden hangisini çeker?", options: ["Plastik kaşık", "Demir çivi", "Cam bardak", "Tahta cetvel"], answer: 1, explanation: "Mıknatıs demir, nikel ve kobalt içeren maddeleri çeker." },
          { q: "İki mıknatısın Kuzey (N) kutupları birbirine yaklaştırılırsa ne olur?", options: ["Birbirini iter", "Birbirini çeker", "Işık çıkarır", "Hiçbir şey olmaz"], answer: 0, explanation: "Aynı kutuplar (N-N veya S-S) birbirini iter." },
          { q: "Hareket eden bir topa hareket yönünde kuvvet uygularsak ne olur?", options: ["Yavaşlar", "Hızlanır", "Şekli kaybolur", "Hemen durur"], answer: 1, explanation: "Hareketle aynı yönde uygulanan kuvvet cismi hızlandırır." },
          { q: "Bir devrede ampulün yanmasını kontrol eden eleman hangisidir?", options: ["Anahtar", "Pil yatağı", "Duy", "Yalıtkan bant"], answer: 0, explanation: "Anahtar devreyi açıp kapatarak ampulün yanmasını kontrol eder." }
        ]
      },
      ortaokul: {
        cards: [
          { front: "Sürat Formülü (v = x / t)", badge: "Kuvvet & Hareket", back: "Alınan yolun (x) geçen zamana (t) oranıdır. Birimi m/s veya km/sa'tir.", tip: "Bileşke kuvvet 0 ise cisim sabit süratle gider veya durur." },
          { front: "Yoğunluk (d = m / V)", badge: "Madde", back: "Kütlenin (m) hacme (V) oranıdır. Suyun yoğunluğu 1 g/cm³'tür.", tip: "Yoğunluğu sudan küçük olan cisimler suda yüzer." },
          { front: "Basınç (P = F / S)", badge: "Basınç", back: "Birim yüzeye dik etki eden kuvvettir. Yüzey alanı küçülürse katı basıncı artar.", tip: "Bıçakların ağzı keskinleştirilerek basınç artırılır." },
          { front: "Kaldıraçlar & Basit Makineler", badge: "Basit Makineler", back: "İş yapma kolaylığı sağlarlar; ancak hiçbir basit makine işten veya enerjiden kazanç sağlamaz!", tip: "Kuvvetten kazanç varsa yoldan aynı oranda kayıp vardır." }
        ],
        questions: [
          { q: "Bir araç 240 km yolu 3 saatte sabit süratle gidiyorsa sürati kaç km/sa'tir?", options: ["60", "70", "80", "90"], answer: 2, explanation: "Sürat = Yol / Zaman = 240 / 3 = 80 km/sa." },
          { q: "Kütlesi 150 g, hacmi 50 cm³ olan bir cismin yoğunluğu kaç g/cm³'tür?", options: ["0.3", "3", "100", "200"], answer: 1, explanation: "d = m / V = 150 / 50 = 3 g/cm³." },
          { q: "Karda batmamak için geniş tabanlı kar ayakkabısı giymenin amacı nedir?", options: ["Ağırlığı artırmak", "Yüzey alanını büyüterek basıncı azaltmak", "Sürtünmeyi sıfırlamak", "Isıyı artırmak"], answer: 1, explanation: "Yüzey alanı büyüdükçe zemine uygulanan basınç (P = F/S) azalır." },
          { q: "Ses dalgaları aşağıdaki ortamlardan hangisinde yayılamaz?", options: ["Katı", "Sıvı", "Gaz", "Boşluk (Uzay)"], answer: 3, explanation: "Ses mekanik bir dalgadır, yayılmak için maddesel ortama ihtiyaç duyar; boşlukta yayılamaz." },
          { q: "Basit makinelerle ilgili aşağıdakilerden hangisi kesinlikle doğrudur?", options: ["Her zaman işten kazanç sağlar", "Enerjiden kazanç sağlar", "İş yapma kolaylığı sağlar", "Her zaman hızı azaltır"], answer: 2, explanation: "Basit makineler işten veya enerjiden kazanç sağlamaz, yalnızca iş yapma kolaylığı sunar." }
        ]
      },
      lise_9_10: {
        cards: [
          { front: "Newton'un 2. Yasası (F = m·a)", badge: "Dinamik", back: "Bir cisme etki eden net kuvvet, kütle (m) ile ivmenin (a) çarpımına eşittir.", tip: "SI sisteminde kuvvet birimi Newton (N), kütle kg, ivme m/s²'dir." },
          { front: "Kinetik ve Potansiyel Enerji", badge: "İş & Enerji", back: "Kinetik: Eₖ = ½·m·v². Yerçekimi Potansiyel: Eₚ = m·g·h.", tip: "Sürtünmesiz ortamda toplam mekanik enerji daima korunur." },
          { front: "Ohm Yasası (V = I · R)", badge: "Elektrik", back: "Bir iletkenin uçları arasındaki gerilim (V), akım (I) ile direncin (R) çarpımına eşittir.", tip: "Seri bağlı dirençler toplanır: Rₑş = R₁ + R₂." },
          { front: "Kaldırma Kuvveti (Fₖ = V_batan · d_sıvı · g)", badge: "Sıvılar", back: "Yüzen ve askıda kalan cisimlere etki eden kaldırma kuvveti cismin ağırlığına eşittir.", tip: "Batan cisimlerde ise Fₖ < G olur." }
        ],
        questions: [
          { q: "Kütlesi 4 kg olan bir cisme 20 N net kuvvet etki ederse ivmesi kaç m/s² olur?", options: ["4", "5", "16", "80"], answer: 1, explanation: "F = m·a → 20 = 4·a → a = 5 m/s²." },
          { q: "2 kg kütleli bir cisim 6 m/s hızla hareket ederken kinetik enerjisi kaç Joule'dür?", options: ["12 J", "18 J", "36 J", "72 J"], answer: 2, explanation: "Eₖ = ½·m·v² = ½ · 2 · 6² = 36 J." },
          { q: "Direnci 4 Ω olan bir lambadan 3 A akım geçiyorsa uçları arasındaki potansiyel fark kaç Volt'tur?", options: ["0.75 V", "7 V", "12 V", "1.33 V"], answer: 2, explanation: "Ohm Yasası: V = I · R = 3 · 4 = 12 V." },
          { q: "Bir dalganın frekansı 5 Hz, dalga boyu 4 metre ise yayılma hızı kaç m/s'dir?", options: ["0.8", "1.25", "9", "20"], answer: 3, explanation: "v = λ · f = 4 · 5 = 20 m/s." },
          { q: "Sürtünmesiz ortamda 10 m yükseklikten serbest bırakılan 1 kg kütleli taşın yere çarpma kinetik enerjisi kaç J olur? (g = 10 m/s²)", options: ["10 J", "50 J", "100 J", "200 J"], answer: 2, explanation: "Başlangıçtaki potansiyel enerji m·g·h = 1·10·10 = 100 J tamamen kinetik enerjiye dönüşür." }
        ]
      },
      lise_11_12: {
        cards: [
          { front: "İtme ve Momentum (I = Δp)", badge: "Mekanik", back: "İtme I = F·Δt, çizgisel momentum p = m·v'dir. Dış kuvvet sıfırsa toplam momentum korunur.", tip: "Esnek çarpışmalarda hem momentum hem kinetik enerji korunur." },
          { front: "Çembersel Hareket (Fₘ = m·v² / r)", badge: "Çembersel Hareket", back: "Merkezcil kuvvet daima çemberin merkezine doğrudur ve hızın büyüklüğünü değil yönünü değiştirir.", tip: "Açısal hız ω = 2πf ve çizgisel hız v = ω·r." },
          { front: "Elektriksel Kuvvet (Coulomb)", badge: "Elektromanyetizma", back: "F = k · (q₁·q₂) / d². Yükler arasındaki uzaklık 2 katına çıkarsa kuvvet 4'te 1'ine düşer.", tip: "Aynı işaretli yükler birbirini iter, zıt yükler çeker." },
          { front: "Fotoelektrik Olay (E_foton = E_bağlanma + Eₖ)", badge: "Modern Fizik", back: "Einstein'ın fotoelektrik denkleminde kopan elektronun max kinetik enerjisi ışığın frekansına bağlıdır.", tip: "Işık şiddeti (parlaklık) yalnızca kopan elektron sayısını (akımı) artırır." }
        ],
        questions: [
          { q: "Kütlesi 3 kg olan bir cismin hızı 2 m/s'den 8 m/s'ye çıkarsa momentum değişimi kaç kg·m/s olur?", options: ["6", "12", "18", "24"], answer: 2, explanation: "Δp = m·(v_son - v_ilk) = 3 · (8 - 2) = 18 kg·m/s." },
          { q: "Yarıçapı 2 m olan çembersel yörüngede 6 m/s sabit süratle dönen 1 kg kütleli cisme etki eden merkezcil kuvvet kaç N'dur?", options: ["3 N", "12 N", "18 N", "36 N"], answer: 2, explanation: "Fₘ = m·v² / r = 1 · 36 / 2 = 18 N." },
          { q: "Bir fotoelektrik olayda metale düşürülen ışığın frekansı artırılırsa aşağıdakilerden hangisi kesinlikle artar?", options: ["Metalin eşik enerjisi", "Kopan elektronların maksimum kinetik enerjisi", "Işık hızı", "Planck sabiti"], answer: 1, explanation: "E_foton = h·f olduğundan frekans artınca elektronların max kinetik enerjisi artar." },
          { q: "İki noktasal yük arasındaki uzaklık yarıya indirilirse aralarındaki elektriksel kuvvet nasıl değişir?", options: ["Yarıya düşer", "2 katına çıkar", "4 katına çıkar", "Değişmez"], answer: 2, explanation: "F = k·q₁·q₂ / d² formülünde d yarıya inince d² dörtte birine iner, kuvvet 4 katına çıkar." },
          { q: "Basit harmonik hareket yapan bir sarkaç denge konumundan geçerken hangi büyüklük maksimumdur?", options: ["Geri çağırıcı kuvvet", "İvme", "Hız", "Uzanım"], answer: 2, explanation: "Denge konumunda uzanım ve ivme sıfır, hız ise maksimum değerdedir." }
        ]
      }
    },

    // =========================================================
    // 3. KİMYA
    // =========================================================
    chemistry: {
      ilkokul: {
        cards: [
          { front: "Maddenin 3 Hali", badge: "Madde", back: "Doğada maddeler Katı (taş, buz), Sıvı (su, süt) ve Gaz (hava, su buharı) hallerinde bulunur.", tip: "Katıların belirli bir şekli vardır; sıvılar ise konuldukları kabın şeklini alır." },
          { front: "Erime ve Donma", badge: "Hal Değişimi", back: "Katının ısı alarak sıvı olmasına erime, sıvının ısı vererek katı olmasına donma denir.", tip: "Su 0°C'de donar, buz 0°C'de erir." },
          { front: "Saf Madde ve Karışım", badge: "Karışımlar", back: "Tuzlu su, salata, ayran birer karışımdır; saf su ve demir ise saf maddedir.", tip: "Karışımları süzme, eleme veya buharlaştırma ile ayırabiliriz." },
          { front: "Çözünme", badge: "Madde", back: "Şeker veya tuzun su içinde gözle görülmeyecek kadar küçük parçalara dağılmasıdır.", tip: "Sıcaklık ve karıştırma çözünmeyi hızlandırır." }
        ],
        questions: [
          { q: "Aşağıdakilerden hangisi maddenin sıvı haline örnektir?", options: ["Buz", "Zeytinyağı", "Hava", "Demir"], answer: 1, explanation: "Zeytinyağı akışkan olup konuldukları kabın şeklini alan bir sıvıdır." },
          { q: "Güneşte kalan dondurmanın sıvı hale geçmesine ne ad verilir?", options: ["Donma", "Erime", "Buharlaşma", "Yoğuşma"], answer: 1, explanation: "Katı maddenin ısı alarak sıvıya dönüşmesine erime denir." },
          { q: "Su ile kumu birbirinden ayırmak için en uygun yöntem hangisidir?", options: ["Mıknatısla ayırma", "Süzme", "Eleme", "Dondurma"], answer: 1, explanation: "Suda çözünmeyen katı-sıvı karışımları süzgeç kağıdıyla süzülerek ayrılır." },
          { q: "Hangi madde konuldukları kabın her yerine yayılır ve sıkıştırılabilir?", options: ["Katılar", "Sıvılar", "Gazlar", "Metaller"], answer: 2, explanation: "Gazların belirli şekil ve hacmi yoktur, bulundukları ortamın tamamına yayılırlar." },
          { q: "Çaydaki şekerin daha hızlı çözünmesi için ne yapmalıyız?", options: ["Çayı soğutmalıyız", "Çayı karıştırmalıyız", "Bardağı değiştirmeliyiz", "Kapağını kapatmalıyız"], answer: 1, explanation: "Karıştırmak ve sıcaklığı artırmak çözünme hızını artırır." }
        ]
      },
      ortaokul: {
        cards: [
          { front: "Atomun Temel Parçacıkları", badge: "Atom", back: "Çekirdekte pozitif (+) proton ve yüksüz nötron; katmanlarda ise negatif (-) elektron bulunur.", tip: "Nötr atomda proton sayısı = elektron sayısıdır." },
          { front: "Fiziksel vs Kimyasal Değişim", badge: "Değişimler", back: "Yırtılma, erime, kırılma fiziksel; yanma, paslanma, mayalanma kimyasal değişimdir.", tip: "Kimyasal değişimde maddenin iç yapısı ve kimliği değişir." },
          { front: "Asitler ve Bazlar (pH)", badge: "Asit-Baz", back: "pH < 7 asit (limon, sirke; tadı ekşi), pH = 7 nötr (saf su), pH > 7 baz (sabun; tadı acı).", tip: "Asitler mavi turnusol kağıdını kırmızıya, bazlar kırmızıyı maviye çevirir." },
          { front: "Element Sembolleri", badge: "Periyodik Sistem", back: "H: Hidrojen, O: Oksijen, C: Karbon, N: Azot, Na: Sodyum, Fe: Demir.", tip: "İki harfli sembollerde ilk harf büyük, ikinci harf küçük yazılır." }
        ],
        questions: [
          { q: "Atomun çekirdeğinde yer alan ve pozitif (+) yüklü olan parçacık hangisidir?", options: ["Elektron", "Proton", "Nötron", "İyon"], answer: 1, explanation: "Protonlar çekirdekte bulunur ve (+) elektrik yüküne sahiptir." },
          { q: "Aşağıdaki olaylardan hangisi kimyasal değişimdir?", options: ["Buzun erimesi", "Kağıdın yırtılması", "Demirin paslanması", "Suyun kaynaması"], answer: 2, explanation: "Paslanma oksijenle tepkime sonucu oluşan yeni bir maddedir, yani kimyasal değişimdir." },
          { q: "pH değeri 2 olan bir çözelti için aşağıdakilerden hangisi doğrudur?", options: ["Güçlü bir bazdır", "Nötrdür", "Asittir ve mavi turnusolu kırmızıya çevirir", "Sabunlu sudur"], answer: 2, explanation: "pH < 7 asit özelliği gösterir ve mavi turnusol kağıdını kırmızıya çevirir." },
          { q: "Karbon elementinin kimyasal sembolü nedir?", options: ["Ca", "Co", "C", "K"], answer: 2, explanation: "Karbon'un sembolü C'dir (Ca: Kalsiyum, K: Potasyum, Co: Kobalt)." },
          { q: "Su (H₂O) bileşiği ile ilgili hangisi doğrudur?", options: ["Bir karışımdır", "Tek cins atomdan oluşur", "Hidrojen ve oksijen atomlarından oluşan saf bir bileşiktir", "Fiziksel yollarla elementlerine ayrılır"], answer: 2, explanation: "Su iki farklı elementin belirli oranda birleştiği saf bir bileşiktir." }
        ]
      },
      lise_9_10: {
        cards: [
          { front: "Periyodik Tablo Yer Bulma", badge: "Atom & Periyot", back: "Nötr atomun katman sayısı periyodu, son katmandaki değerlik elektron sayısı (A gruplarında) grup numarasını verir.", tip: "Helyum (2He) 2 elektronlu olmasına rağmen 8A (soygaz) grubundadır!" },
          { front: "İyonik vs Kovalent Bağ", badge: "Kimyasal Bağlar", back: "Metal + Ametal elektron alışverişi ile İYONİK bağ; Ametal + Ametal elektron ortaklaşması ile KOVALENT bağ kurar.", tip: "NaCl iyonik, H₂O ve CO₂ kovalent bağlıdır." },
          { front: "Mol Kavramı (n = m / Mₐ)", badge: "Kimyasal Hesaplamalar", back: "1 mol = Avogadro sayısı (6,02 × 10²³) kadar tanecik içerir.", tip: "Normal koşullarda (NŞA: 0°C, 1 atm) 1 mol gaz 22,4 litre hacim kaplar." },
          { front: "Kütlece Yüzde Derişim", badge: "Karışımlar", back: "%C = (m_çözünen / m_çözelti) × 100. Çözelti kütlesi = çözünen + çözücüdür.", tip: "20 g tuz + 80 g su = 100 g çözelti → %20'lik çözelti!" }
        ],
        questions: [
          { q: "Atom numarası 12 olan Magnezyum (₁₂Mg) elementinin periyodik tablodaki yeri neresidir?", options: ["2. periyot 2A", "3. periyot 2A", "3. periyot 8A", "2. periyot 8A"], answer: 1, explanation: "Katman dizilimi 2 - 8 - 2 şeklindedir: 3 katman (3. periyot), son katman 2 (2A grubu)." },
          { q: "Aşağıdaki bileşiklerden hangisi elektron ortaklaşması sonucu oluşan kovalent bağlı bir bileşiktir?", options: ["NaCl", "KBr", "CO₂", "MgO"], answer: 2, explanation: "Karbon (C) ve Oksijen (O) ametal oldukları için elektron ortaklaşmasıyla kovalent bağ kurarlar." },
          { q: "36 gram su (H₂O) kaç moldür? (H = 1, O = 16 g/mol)", options: ["1 mol", "2 mol", "3 mol", "0.5 mol"], answer: 1, explanation: "Mₐ(H₂O) = 2(1) + 16 = 18 g/mol. n = 36 / 18 = 2 mol." },
          { q: "40 gram şeker ile 160 gram su karıştırılarak hazırlanan çözelti kütlece yüzde kaçlıktır?", options: ["%20", "%25", "%40", "%15"], answer: 0, explanation: "Toplam çözelti = 40 + 160 = 200 g. % = (40 / 200) × 100 = %20." },
          { q: "Normal koşullarda (NŞA) 0.5 mol O₂ gazı kaç litre hacim kaplar?", options: ["5.6 L", "11.2 L", "22.4 L", "44.8 L"], answer: 1, explanation: "NŞA'da 1 mol gaz 22.4 L ise 0.5 mol gaz 11.2 L hacim kaplar." }
        ]
      },
      lise_11_12: {
        cards: [
          { front: "Molarite (M = n / V)", badge: "Sıvı Çözeltiler", back: "1 litre çözeltide çözünmüş maddenin mol sayısıdır (mol/L).", tip: "Hacim mutlaka LİTRE cinsinden alınmalıdır (500 mL = 0,5 L)." },
          { front: "Tepkime Hızı & Katalizör", badge: "Kimyasal Hız", back: "Katalizör aktivasyon enerjisini (Eₐ) düşürerek tepkimeyi hızlandırır ancak tepkime entalpisini (ΔH) değiştirmez.", tip: "Sıcaklık artışı hem endotermik hem ekzotermik tepkimeleri hızlandırır." },
          { front: "Le Chatelier İlkesi", badge: "Kimyasal Denge", back: "Dengedeki bir sisteme dışarıdan bir etki yapıldığında sistem bu etkiyi azaltacak yönde kayar.", tip: "K_c denge sabiti yalnızca SICAKLIK ile değişir." },
          { front: "Yükseltgenme - İndirgenme (Redoks)", badge: "Elektrokimya", back: "Elektron verme YÜKSELTGENME (anot), elektron alma İNDİRGENME (katot) tepkimesidir.", tip: "'KİMYA': Katotta İndirgenme, Anotta Yükseltgenme!" }
        ],
        questions: [
          { q: "500 mL çözeltide 2 mol NaOH çözünmüşse çözeltinin molaritesi (M) kaç mol/L'dir?", options: ["1 M", "2 M", "4 M", "0.5 M"], answer: 2, explanation: "500 mL = 0.5 L. M = n / V = 2 / 0.5 = 4 M." },
          { q: "Bir kimyasal tepkimede katalizör kullanılması aşağıdakilerden hangisini değiştirmez?", options: ["İleri aktifleşme enerjisi", "Geri aktifleşme enerjisi", "Tepkime hızı", "Tepkime entalpisi (ΔH)"], answer: 3, explanation: "Katalizör aktifleşme enerjisini düşürür ve hızı artırır; ancak ΔH yalnızca giren ve ürünlere bağlıdır." },
          { q: "Denge tepkimesinde denge sabiti (Kc) değerini yalnızca hangi faktör değiştirir?", options: ["Basınç", "Derişim", "Sıcaklık", "Katalizör"], answer: 2, explanation: "Denge sabiti Kc (Kp, Kçç vb.) yalnızca sıcaklık değişimiyle değişir." },
          { q: "25°C'de pH değeri 3 olan bir sulu çözeltinin pOH değeri kaçtır?", options: ["3", "7", "11", "14"], answer: 2, explanation: "25°C'de pH + pOH = 14 olduğundan pOH = 14 - 3 = 11." },
          { q: "Elektrokimyasal pillerde yükseltgenme olayı hangi elektrotta gerçekleşir?", options: ["Katot", "Anot", "Tuz köprüsü", "Voltmetre"], answer: 1, explanation: "Anot elektrotunda yükseltgenme (elektron verme), katotta indirgenme olur." }
        ]
      }
    },

    // =========================================================
    // 4. BİYOLOJİ
    // =========================================================
    biology: {
      ilkokul: {
        cards: [
          { front: "Canlıların Ortak Özellikleri", badge: "Canlılar Dünyası", back: "Tüm canlılar doğar, büyür, beslenir, solunum yapar, hareket eder ve çoğalır.", tip: "Bitkiler de güneşe ve suya doğru yönelerek hareket ederler." },
          { front: "Bitkinin Kısımları", badge: "Bitkiler", back: "Kök (su ve mineral emer), Gövde (taşır ve dik tutar), Yaprak (besin üretir), Çiçek (üreme organı).", tip: "Yapraklar güneş ışığı ile bitkinin kendi besinini üretir." },
          { front: "Beş Duyu Organımız", badge: "İnsan Vücudu", back: "Göz (görme), Kulak (işitme), Burun (koklama), Dil (tat alma), Deri (dokunma).", tip: "Duyu organlarımız çevreyi algılamamızı sağlar." },
          { front: "Sağlıklı Beslenme", badge: "Sağlık", back: "Karbonhidrat (enerji), Protein (yapıcı-onarıcı), Vitamin (düzenleyici) dengeli tüketilmelidir.", tip: "Su tüm canlı yaşamı için en temel düzenleyicidir." }
        ],
        questions: [
          { q: "Bitkilerin topraktan su ve mineral almasını sağlayan kısmı hangisidir?", options: ["Yaprak", "Kök", "Çiçek", "Meyve"], answer: 1, explanation: "Kökler bitkiyi toprağa bağlar ve su ile mineralleri emer." },
          { q: "Aşağıdaki besin gruplarından hangisi vücudumuzda öncelikle yapıcı ve onarıcı olarak görev yapar?", options: ["Proteinler", "Şekerler", "Tuzlar", "Gazlar"], answer: 0, explanation: "Et, süt, yumurta ve baklagillerdeki proteinler büyüme ve onarımda görevlidir." },
          { q: "Hangi duyu organımız hem tat almada hem de konuşmada yardımcıdır?", options: ["Burun", "Kulak", "Dil", "Deri"], answer: 2, explanation: "Dil üzerindeki tat tomurcuklarıyla tat alır ve seslerin çıkmasına yardımcı olur." },
          { q: "Aşağıdakilerden hangisi canlı bir varlıktır?", options: ["Kaya", "Meşe ağacı", "Bulut", "Masa"], answer: 1, explanation: "Ağaçlar beslenen, büyüyen ve üreyen canlı varlıklardır." },
          { q: "Diş ve kemik sağlığımız için süt ve yoğurtta bolca bulunan mineral hangisidir?", options: ["Kalsiyum", "Altın", "Cıva", "Plastik"], answer: 0, explanation: "Kalsiyum kemik ve dişlerin güçlenmesini sağlar." }
        ]
      },
      ortaokul: {
        cards: [
          { front: "Hücrenin Temel Kısımları", badge: "Hücre", back: "Hücre zarı (seçici geçirgen), Sitoplazma (organellerin bulunduğu sıvı) ve Çekirdek (yönetim merkezi).", tip: "Hücre duvarı ve kloroplast bitki hücresinde var, hayvan hücresinde yoktur." },
          { front: "Fotosentez Denklemi", badge: "Enerji Dönüşümü", back: "Karbondioksit + Su + Işık → Besin (Glikoz) + Oksijen.", tip: "Kloroplast organelinde gerçekleşir ve atmosferdeki oksijeni artırır." },
          { front: "Dolaşım Sistemi (Kan)", badge: "Sistemler", back: "Alyuvar (O₂ taşır), Akyuvar (mikroplarla savaşır), Kan pulcukları (kanın pıhtılaşmasını sağlar).", tip: "Sol karıncıktan çıkan temiz kan tüm vücuda pompalanır." },
          { front: "DNA ve Gen", badge: "Kalıtım", back: "Kalıtsal özelliklerimizi taşıyan yönetici molekül DNA'dır; görev birimi GEN, yapı birimi NÜKLEOTİD'dir.", tip: "Kromozom > DNA > Gen > Nükleotid (KeDiGeNi)." }
        ],
        questions: [
          { q: "Bitki hücresinde olup hayvan hücresinde bulunmayan organel hangisidir?", options: ["Mitokondri", "Ribozom", "Kloroplast", "Golgi cisimciği"], answer: 2, explanation: "Fotosentez yapan kloroplast yalnızca bitki ve bazı tek hücreli canlılarda bulunur." },
          { q: "Vücudumuza giren mikroplara karşı savunma yapan kan hücresi hangisidir?", options: ["Alyuvar", "Akyuvar", "Kan pulcuğu", "Plazma"], answer: 1, explanation: "Akyuvarlar bağışıklık sisteminde görev yaparak mikroplarla savaşır." },
          { q: "Kalıtım yapılarının büyükten küçüğe doğru sıralaması hangisidir?", options: ["Nükleotid > Gen > DNA > Kromozom", "Kromozom > DNA > Gen > Nükleotid", "DNA > Kromozom > Gen > Nükleotid", "Gen > DNA > Kromozom > Nükleotid"], answer: 1, explanation: "'KeDiGeNi' kısaltmasıyla: Kromozom > DNA > Gen > Nükleotid." },
          { q: "İnsanlarda besinlerin kimyasal sindiriminin tamamlandığı ve emilimin yapıldığı organ hangisidir?", options: ["Mide", "Yemek borusu", "İnce bağırsak", "Kalın bağırsak"], answer: 2, explanation: "İnce bağırsakta sindirim tamamlanır ve besinler villuslarla kana emilir." },
          { q: "Fotosentez sırasında bitkiler dışarıdan hangi gazı alıp hangisini üretir?", options: ["Oksijen alıp CO₂ verir", "CO₂ alıp Oksijen verir", "Azot alıp Su verir", "Hidrojen alıp Azot verir"], answer: 1, explanation: "Bitkiler fotosentezde karbondioksiti kullanır ve oksijen üretir." }
        ]
      },
      lise_9_10: {
        cards: [
          { front: "Enzimlerin Özellikleri", badge: "Canlıların Temel Bileşenleri", back: "Biyolojik katalizörlerdir; tepkimeden değişmeden çıkarlar ve aktifleşme enerjisini düşürürler.", tip: "Yüksek sıcaklık protein yapılı enzimleri bozar (denatürasyon)." },
          { front: "Organel Görevleri", badge: "Hücre Organelleri", back: "Ribozom: Protein sentezi | Mitokondri: ATP üretimi | Lizozom: Hücre içi sindirim | Golgi: Salgı paketleme.", tip: "Ribozom tüm prokaryot ve ökaryot hücrelerde ortaktır." },
          { front: "Mitoz vs Mayoz Bölünme", badge: "Hücre Bölünmesi", back: "Mitoz: 2n → 2n (2 özdeş hücre, büyüme-onarım). Mayoz: 2n → n (4 farklı üreme hücresi, krossing-over).", tip: "Kalıtsal çeşitlilik yalnızca mayozda görülür." },
          { front: "Mendel Genetiği", badge: "Kalıtım", back: "Baskın alel büyük harfle (A), çekinik alel küçük harfle (a) gösterilir. Aa × Aa çaprazlamasında fenotip oranı 3:1'dir.", tip: "Çekinik özellik yalnızca homozigot (aa) durumda ortaya çıkar." }
        ],
        questions: [
          { q: "Hem prokaryot (bakteri) hem de ökaryot tüm canlı hücrelerde ortak bulunan organel hangisidir?", options: ["Mitokondri", "Ribozom", "Çekirdek", "Endoplazmik retikulum"], answer: 1, explanation: "Protein sentezi tüm canlılar için ortak olduğundan zarsız ribozom her hücrede bulunur." },
          { q: "Hücresel solunum ile ATP enerjisinin büyük kısmını üreten çift zarlı organel hangisidir?", options: ["Lizozom", "Golgi", "Mitokondri", "Koful"], answer: 2, explanation: "Mitokondri oksijenli solunum yaparak hücrenin enerji santrali gibi çalışır." },
          { q: "2n = 46 kromozomlu bir insan hücresi mayoz bölünme geçirdiğinde oluşan hücrelerin kromozom sayısı kaç olur?", options: ["92", "46", "23", "12"], answer: 2, explanation: "Mayoz bölünmede kromozom sayısı yarıya (n = 23) iner." },
          { q: "Aa × Aa genotipli iki bireyin çaprazlanmasından çekinik (aa) fenotipli birey oluşma olasılığı nedir?", options: ["%25", "%50", "%75", "%100"], answer: 0, explanation: "Olası genotipler AA, Aa, Aa, aa'dır; 4 olasılıktan 1'i (%25) aa olur." },
          { q: "Ekosistemde güneş enerjisini kullanarak kendi besinini üreten canlı grubuna ne denir?", options: ["Ayrıştırıcılar", "Tüketiciler", "Üreticiler (Ototroflar)", "Parazitler"], answer: 2, explanation: "Bitkiler, algler ve fotosentetik bakteriler üretici (ototrof) gruptadır." }
        ]
      },
      lise_11_12: {
        cards: [
          { front: "Protein Sentezi (Santral Dogma)", badge: "Genden Proteine", back: "DNA → (Transkripsiyon) → mRNA → (Translasyon / Ribozom) → Protein.", tip: "RNA'da Timin yerine Urasil (U) bazı bulunur: A-U, G-C." },
          { front: "Sinir Sistemi & Sinaps", badge: "İnsan Fizyolojisi", back: "Nöron boyunca uyartı iletimi elektrokimyasal, sinapslarda ise nörotransmitterlerle kimyasaldır.", tip: "Miyelin kılıf impuls iletim hızını artırır." },
          { front: "Oksijenli Solunum Evreleri", badge: "Hücresel Solunum", back: "1) Glikoliz (Sitoplazma), 2) Krebs Döngüsü (Mitokondri matriksi), 3) ETS (Krista).", tip: "Glikoliz hem oksijenli hem oksijensiz solunumda ortaktır." },
          { front: "Bağışıklık Sistemi", badge: "Sistemler", back: "Aşı aktif bağışıklık sağlar (koruyucu, hafıza hücresi oluşturur); serum pasif bağışıklıktır (hazır antikor).", tip: "B lenfositleri antikor üreterek sıvısal (humoral) bağışıklık sağlar." }
        ],
        questions: [
          { q: "DNA'daki genetik şifreye göre mRNA sentezlenmesi olayına ne ad verilir?", options: ["Replikasyon", "Transkripsiyon", "Translasyon", "Mutasyon"], answer: 1, explanation: "DNA'dan RNA sentezine transkripsiyon (yazılma), ribozomda okunmasına translasyon denir." },
          { q: "RNA molekülünde aşağıdaki azotlu organik bazlardan hangisi BULUNMAZ?", options: ["Adenin", "Guanin", "Urasil", "Timin"], answer: 3, explanation: "Timin yalnızca DNA'ya özgüdür; RNA'da Timin yerine Urasil bulunur." },
          { q: "Oksijenli solunumda ETS (Elektron Taşıma Sistemi) tepkimeleri mitokondrinin hangi kısmında gerçekleşir?", options: ["Matriks", "Krista (iç zar kıvrımları)", "Sitoplazma", "Çekirdek"], answer: 1, explanation: "ETS enzimleri mitokondrinin iç zarı olan krista üzerinde yer alır." },
          { q: "Hastalık anında hastaya hazır antikor verilerek sağlanan geçici bağışıklık hangisidir?", options: ["Aşı ile aktif bağışıklık", "Serum ile pasif bağışıklık", "Fagositoz", "Doğal öldürücü hücre"], answer: 1, explanation: "Serum hazır antikor içerir ve tedavi amaçlı pasif bağışıklık sağlar." },
          { q: "İnsanda denge ve kas koordinasyonunu düzenleyen beyin bölümü hangisidir?", options: ["Beyincik", "Omurilik soğanı", "Hipofiz", "Talamus"], answer: 0, explanation: "Beyincik vücut dengesini ve istemli kas hareketlerinin koordinasyonunu sağlar." }
        ]
      }
    },

    // =========================================================
    // 5. TARİH & SOSYAL
    // =========================================================
    history: {
      ilkokul: {
        cards: [
          { front: "Cumhuriyet'in İlanı (29 Ekim 1923)", badge: "Millî Tarih", back: "Mustafa Kemal Atatürk önderliğinde 29 Ekim 1923'te Cumhuriyet ilan edildi ve Atatürk ilk Cumhurbaşkanı oldu.", tip: "Her yıl 29 Ekim Cumhuriyet Bayramı olarak kutlanır." },
          { front: "23 Nisan 1920", badge: "TBMM", back: "Türkiye Büyük Millet Meclisi (TBMM) açıldı. Atatürk bu günü tüm dünya çocuklarına armağan etti.", tip: "Ulusal Egemenlik ve Çocuk Bayramı!" },
          { front: "19 Mayıs 1919", badge: "Kurtuluş Başlangıcı", back: "Mustafa Kemal Atatürk'ün Samsun'a çıkarak Millî Mücadele'yi başlattığı tarihtir.", tip: "Atatürk'ü Anma, Gençlik ve Spor Bayramı." },
          { front: "Kültürel Mirasımız", badge: "Sosyal Bilgiler", back: "Tarihî eserler, halk oyunları, el sanatları ve geleneksel yemekler ortak kültürümüzü oluşturur.", tip: "Topkapı Sarayı, Efes ve Göbeklitepe önemli tarihî miraslarımızdır." }
        ],
        questions: [
          { q: "Türkiye Cumhuriyeti hangi tarihte ilan edilmiştir?", options: ["19 Mayıs 1919", "23 Nisan 1920", "30 Ağustos 1922", "29 Ekim 1923"], answer: 3, explanation: "Cumhuriyet 29 Ekim 1923 tarihinde ilan edilmiştir." },
          { q: "Atatürk'ün tüm dünya çocuklarına armağan ettiği bayram hangisidir?", options: ["23 Nisan Ulusal Egemenlik ve Çocuk Bayramı", "19 Mayıs Gençlik Bayramı", "30 Ağustos Zafer Bayramı", "29 Ekim Cumhuriyet Bayramı"], answer: 0, explanation: "TBMM'nin açıldığı 23 Nisan 1920 tüm çocuklara armağan edilmiştir." },
          { q: "Mustafa Kemal Atatürk Kurtuluş Savaşı'nı başlatmak üzere 19 Mayıs 1919'da hangi şehre çıktı?", options: ["Ankara", "Samsun", "İzmir", "Erzurum"], answer: 1, explanation: "Atatürk Bandırma Vapuru ile 19 Mayıs 1919'da Samsun'a çıkmıştır." },
          { q: "Aşağıdakilerden hangisi Türkiye'nin başkentidir?", options: ["İstanbul", "İzmir", "Ankara", "Bursa"], answer: 2, explanation: "13 Ekim 1923'te Ankara başkent ilan edilmiştir." },
          { q: "Aşağıdakilerden hangisi geçmişten günümüze kalan bir tarihî mirastır?", options: ["Alışveriş merkezi", "Efes Antik Kenti", "Otoyol köprüsü", "Stadyum"], answer: 1, explanation: "Efes Antik Kenti Anadolu'daki en önemli tarihî miraslardan biridir." }
        ]
      },
      ortaokul: {
        cards: [
          { front: "Malazgirt Zaferi (1071)", badge: "Türk Tarihi", back: "Sultan Alparslan komutasındaki Büyük Selçuklu ordusunun zaferiyle Anadolu'nun kapıları Türklere açıldı.", tip: "Anadolu'da ilk Türk beylikleri bu zaferden sonra kuruldu." },
          { front: "İstanbul'un Fethi (29 Mayıs 1453)", badge: "Osmanlı Tarihi", back: "Fatih Sultan Mehmet İstanbul'u fethederek Orta Çağ'ı kapattı, Yeni Çağ'ı başlattı.", tip: "Osmanlı Devleti yükselme dönemine girdi." },
          { front: "Amasya Genelgesi (1919)", badge: "İnkılap Tarihi", back: "'Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır' maddesiyle ilk kez ulusal egemenliğe işaret edildi.", tip: "Millî Mücadele'nin amacı, gerekçesi ve yöntemi burada açıklandı." },
          { front: "Lozan Barış Antlaşması (24 Temmuz 1923)", badge: "İnkılap Tarihi", back: "Yeni Türk devletinin bağımsızlığı uluslararası alanda resmen tanındı ve kapitülasyonlar kaldırıldı.", tip: "Sevr Antlaşması tamamen geçersiz sayıldı." }
        ],
        questions: [
          { q: "Anadolu'nun kapılarını Türklere açan 1071 tarihli savaş hangisidir?", options: ["Miryokefalon Savaşı", "Malazgirt Savaşı", "Dandanakan Savaşı", "Kösedağ Savaşı"], answer: 1, explanation: "1071 Malazgirt Zaferi ile Anadolu Türklere yurt olmaya başladı." },
          { q: "1453 yılında İstanbul'u fethederek Çağ açıp Çağ kapatan Osmanlı padişahı kimdir?", options: ["Osman Bey", "Yıldırım Bayezid", "II. Mehmet (Fatih)", "Kanuni Sultan Süleyman"], answer: 2, explanation: "II. Mehmet (Fatih Sultan Mehmet) 29 Mayıs 1453'te İstanbul'u fethetti." },
          { q: "Millî Mücadele'nin amacı, gerekçesi ve yönteminin ilk kez açıklandığı belge hangisidir?", options: ["Amasya Genelgesi", "Mudanya Ateşkesi", "Lozan Antlaşması", "Kanun-i Esasi"], answer: 0, explanation: "Amasya Genelgesi Millî Mücadele'nin yol haritasıdır." },
          { q: "Başkomutanlık Meydan Muharebesi (30 Ağustos 1922) hangi cephede kazanılmıştır?", options: ["Doğu Cephesi", "Güney Cephesi", "Batı Cephesi", "Kafkas Cephesi"], answer: 2, explanation: "Büyük Taarruz ve Başkomutanlık Meydan Muharebesi Batı Cephesi'nde Yunan ordusuna karşı kazanıldı." },
          { q: "Türkiye'de saltanatın kaldırılması hangi tarihte gerçekleşti?", options: ["1 Kasım 1922", "3 Mart 1924", "29 Ekim 1923", "19 Mayıs 1919"], answer: 0, explanation: "Saltanat 1 Kasım 1922'de TBMM tarafından kaldırılmıştır." }
        ]
      },
      lise_9_10: {
        cards: [
          { front: "Yazının İcadı (MÖ 3200)", badge: "İlk Çağ", back: "Sümerler tarafından bulunan çivi yazısı ile Tarih Öncesi Devirler bitip Tarih Çağları başlamıştır.", tip: "Yazıyı bilmek uygarlıkların bilgi birikimini sonraki nesillere aktarmasını sağladı." },
          { front: "Orhun Abideleri", badge: "Orta Asya Türk Tarihi", back: "II. Göktürk Devleti döneminde dikilen, Türk tarihinin ve edebiyatının ilk yazılı belgeleridir.", tip: "Bilge Kağan, Kül Tigin ve Vezir Tonyukuk adına dikilmiştir." },
          { front: "Tımar Sistemi", badge: "Osmanlı Teşkilatı", back: "Devlet toprağının geliri karşılığında memurlara maaş verilmesi ve 'Cebelu' adlı atlı asker yetiştirilmesidir.", tip: "Tarımda süreklilik ve taşrada güvenlik sağlanmıştır." },
          { front: "Coğrafi Keşifler & Rönesans", badge: "Yeni Çağ Avrupa", back: "15-16. yy'da yeni ticaret yolları bulunmuş, Akdeniz limanları önemini kaybedip Atlantik limanları yükselmiştir.", tip: "Rönesans İtalya'da sanat, bilim ve edebiyatta yeniden doğuşu başlattı." }
        ],
        questions: [
          { q: "Yazıyı bularak Tarih Çağlarını başlatan Mezopotamya uygarlığı hangisidir?", options: ["Asurlar", "Sümerler", "Babiller", "Hititler"], answer: 1, explanation: "Sümerler MÖ 3200 civarında çivi yazısını bularak tarih devirlerini başlattı." },
          { q: "Türk tarihinin ve edebiyatının bilinen ilk yazılı belgeleri olan Orhun Abideleri hangi devlete aittir?", options: ["Asya Hun", "Uygurlar", "II. Göktürk (Kutluk)", "Karahanlılar"], answer: 2, explanation: "Orhun Yazıtları II. Göktürk Devleti dönemine aittir." },
          { q: "Osmanlı Devleti'nde hazineden para çıkmadan taşrada atlı asker (cebelu) yetiştirilmesini sağlayan sistem hangisidir?", options: ["İltizam", "Tımar (Dirlik)", "Lonca", "Devşirme"], answer: 1, explanation: "Tımar sisteminde toprak geliri karşılığında asker beslenir ve üretim sürdürülürdü." },
          { q: "Coğrafi Keşifler sonrasında Avrupa'da sanat ve bilimde yeniden doğuşu ifade eden gelişme hangisidir?", options: ["Rönesans", "Feodalite", "Haçlı Seferleri", "Skolastik Düşünce"], answer: 0, explanation: "Rönesans İtalya'da başlayarak Avrupa'da özgür düşünceyi ve sanatı canlandırdı." },
          { q: "İlk Türk İslam devleti olan ve Türkçeyi resmi dil olarak koruyan devletlerden biri olan Karahanlılar hangi coğrafyada kuruldu?", options: ["Orta Asya (Maveraünnehir)", "Mısır", "İspanya", "Balkanlar"], answer: 0, explanation: "Karahanlılar Orta Asya'da kurulmuş ilk Müslüman Türk devletlerinden biridir." }
        ]
      },
      lise_11_12: {
        cards: [
          { front: "1789 Fransız İhtilali", badge: "Yakın Çağ", back: "Eşitlik, özgürlük ve milliyetçilik fikirlerini yaydı; çok uluslu imparatorlukların dağılma sürecini hızlandırdı.", tip: "Osmanlı'da Tanzimat, Islahat ve Meşrutiyet adımları bu etkiye karşı atıldı." },
          { front: "Sanayi İnkılabı", badge: "Ekonomi & Tarih", back: "18. yy'da İngiltere'de buhar gücünün üretime uygulanmasıyla el tezgahlarından fabrikalara geçildi.", tip: "Hammadde ve pazar arayışı sömürgeciliği ve I. Dünya Savaşı'nı tetikledi." },
          { front: "Atatürk İlkeleri", badge: "İnkılap Tarihi", back: "Cumhuriyetçilik, Milliyetçilik, Halkçılık, Devletçilik, Laiklik, İnkılapçılık.", tip: "1937 yılında bu 6 ilke anayasaya girmiştir." },
          { front: "Soğuk Savaş Dönemi (1947–1991)", badge: "Çağdaş Tarih", back: "ABD (NATO) ile SSCB (Varşova Paktı) arasında doğrudan sıcak çatışma olmadan süren ideolojik ve siyasi rekabet.", tip: "Berlin Duvarı'nın yıkılışı (1989) ve SSCB'nin dağılmasıyla (1991) sona erdi." }
        ],
        questions: [
          { q: "Çok uluslu imparatorluklarda azınlık isyanlarını tetikleyen 'milliyetçilik' akımı özellikle hangi olayla dünyaya yayıldı?", options: ["Yüzyıl Savaşları", "1789 Fransız İhtilali", "Viyana Kongresi", "Magna Carta"], answer: 1, explanation: "1789 Fransız İhtilali milliyetçilik ve insan hakları fikirlerini tüm dünyaya yaydı." },
          { q: "Aşağıdakilerden hangisi 1937 yılında Türkiye Cumhuriyeti Anayasası'na giren Atatürk İlkelerinden biri DEĞİLDİR?", options: ["Laiklik", "Halkçılık", "Devletçilik", "Monarşizm"], answer: 3, explanation: "Monarşizm (tek kişi hakimiyeti) Cumhuriyetçilik ve halk egemenliğine aykırıdır." },
          { q: "Sanayi İnkılabı ilk olarak hangi ülkede ve hangi alanda başlamıştır?", options: ["Fransa - Tarım", "İngiltere - Dokuma ve buhar gücü", "Almanya - Otomotiv", "İtalya - Denizcilik"], answer: 1, explanation: "18. yüzyıl ortalarında İngiltere'de tekstilde buhar makinesinin kullanımıyla başladı." },
          { q: "İkinci Dünya Savaşı sonrasında ABD ve SSCB arasındaki kutuplaşma dönemi tarihte ne adla anılır?", options: ["Orta Çağ", "Soğuk Savaş", "Lale Devri", "Detant Öncesi"], answer: 1, explanation: "İki süper güç arasındaki doğrudan savaşsız küresel rekabete Soğuk Savaş denir." },
          { q: "Türkiye 1952 yılında hangi uluslararası savunma ittifakına katılmıştır?", options: ["Varşova Paktı", "NATO", "Avrupa Birliği", "Sadabat Paktı"], answer: 1, explanation: "Türkiye 1952'de Kuzey Atlantik Antlaşması Örgütü'ne (NATO) üye oldu." }
        ]
      }
    },

    // =========================================================
    // 6. COĞRAFYA
    // =========================================================
    geography: {
      ilkokul: {
        cards: [
          { front: "Ana ve Ara Yönler", badge: "Yön Bulma", back: "Ana yönler: Kuzey, Güney, Doğu, Batı. Güneş doğudan doğar, batıdan batar.", tip: "Sağ kolunu Güneş'in doğduğu yöne (Doğu) uzatırsan önün Kuzey, arkan Güney olur." },
          { front: "Dünya'nın Şekli ve Hareketi", badge: "Dünya & Uzay", back: "Dünya kendi ekseni etrafında dönünce gece-gündüz (24 saat), Güneş etrafında dolanınca mevsimler (365 gün 6 saat) oluşur.", tip: "Kutup Yıldızı daima Kuzeyi gösterir." },
          { front: "Doğal ve Beşeri Unsurlar", badge: "Çevre", back: "Dağ, nehir, deniz doğaldır; köprü, yol, bina insanların yaptığı beşeri unsurlardır.", tip: "İnsanlar doğal çevreyi koruyarak yaşamalıdır." },
          { front: "Yeryüzü Şekilleri", badge: "Harita", back: "Dağ (yüksek kabartı), Ova (geniş düzlük), Vadi (akarsu yatağı), Göl (karayla çevrili su).", tip: "Üç tarafı sularla çevrili kara parçasına yarımada denir (Anadolu gibi!)." }
        ],
        questions: [
          { q: "Güneş'in doğduğu yöne sağ kolumuzu uzattığımızda yüzümüz hangi yönü gösterir?", options: ["Güney", "Batı", "Kuzey", "Doğu"], answer: 2, explanation: "Sağ kol Doğu ise sol kol Batı, önümüz Kuzey ve arkamız Güney olur." },
          { q: "Dünya'nın kendi ekseni etrafında dönmesi sonucu ne oluşur?", options: ["Mevsimler", "Gece ve gündüz", "Depremler", "Yanardağlar"], answer: 1, explanation: "Dünya'nın 24 saatlik kendi ekseni dönüşü gece ve gündüzü oluşturur." },
          { q: "Aşağıdakilerden hangisi insanların yaptığı beşeri bir unsurdur?", options: ["Akarsu", "Dağ", "Köprü", "Orman"], answer: 2, explanation: "Köprü insanlar tarafından inşa edildiği için beşeri unsurdur." },
          { q: "Üç tarafı denizlerle çevrili kara parçasına ne denir?", options: ["Ada", "Yarımada", "Ova", "Körfez"], answer: 1, explanation: "Üç tarafı suyla çevrili karaya yarımada, dört tarafı suyla çevrili karaya ada denir." },
          { q: "Pusulanın renkli ibresi her zaman hangi yönü gösterir?", options: ["Güney", "Doğu", "Kuzey", "Batı"], answer: 2, explanation: "Pusula iğnesi Dünya'nın manyetik alanı nedeniyle daima Kuzeyi gösterir." }
        ]
      },
      ortaokul: {
        cards: [
          { front: "Türkiye'nin Coğrafi Konumu", badge: "Ülkemiz", back: "Türkiye 36°-42° Kuzey paralelleri ile 26°-45° Doğu meridyenleri arasındadır.", tip: "Üç kıtanın (Asya, Avrupa, Afrika) kesişim noktasında köprü konumundadır." },
          { front: "Türkiye'de İklim Tipleri", badge: "İklim", back: "Karadeniz (her mevsim yağışlı), Akdeniz (yazlar sıcak-kurak, kışlar ılık-yağışlı), Karasal (yaz sıcak, kış soğuk-karlı).", tip: "Karasal iklim Türkiye'de en geniş alanda görülür." },
          { front: "Harita Ölçeği", badge: "Harita Bilgisi", back: "Haritadaki küçültme oranına ölçek denir. Payda büyüdükçe harita daha çok küçülür ve ayrıntı azalır.", tip: "1/100.000 ölçek, 1/1.000.000 ölçekten daha ayrıntılıdır." },
          { front: "Türkiye'nin Bölgeleri & Denizleri", badge: "Türkiye Coğrafyası", back: "Kuzeyde Karadeniz, batıda Ege, kuzeybatıda Marmara ve güneyde Akdeniz yer alır.", tip: "En yüksek dağımız Ağrı Dağı (5137 m), en büyük gölümüz Van Gölü'dür." }
        ],
        questions: [
          { q: "Yazları sıcak ve kurak, kışları ılık ve yağışlı geçen iklim tipi hangisidir?", options: ["Karadeniz İklimi", "Akdeniz İklimi", "Karasal İklim", "Kutup İklimi"], answer: 1, explanation: "Bu özellikler Akdeniz İklimi'nin tipik tanımıdır." },
          { q: "Türkiye'nin yüzölçümü bakımından en büyük gölü hangisidir?", options: ["Tuz Gölü", "Van Gölü", "Beyşehir Gölü", "Eğirdir Gölü"], answer: 1, explanation: "Van Gölü Türkiye'nin en büyük gölüdür (ikinci en büyük Tuz Gölü'dür)." },
          { q: "Aşağıdaki ölçeklerden hangisi ile çizilen haritada ayrıntı en FAZLADIR?", options: ["1 / 50.000", "1 / 250.000", "1 / 1.000.000", "1 / 5.000.000"], answer: 0, explanation: "Paydası en küçük olan ölçek (1/50.000) en büyük ölçek olup ayrıntıyı en iyi gösterir." },
          { q: "Türkiye aşağıdaki hangi matematik konum değerleri arasındadır?", options: ["36°-42° Güney, 26°-45° Batı", "36°-42° Kuzey, 26°-45° Doğu", "10°-20° Kuzey, 0°-15° Doğu", "50°-60° Kuzey, 30°-40° Batı"], answer: 1, explanation: "Türkiye Kuzey Yarım Küre'de 36°-42° Kuzey paralelleri ve 26°-45° Doğu meridyenlerindedir." },
          { q: "Her mevsim yağış alabilen ve bitki örtüsü gür ormanlar olan iklim bölgemiz hangisidir?", options: ["Karadeniz İklimi", "Karasal İklim", "Çöl İklimi", "Akdeniz İklimi"], answer: 0, explanation: "Karadeniz İklimi yıl boyunca düzenli yağış alır." }
        ]
      },
      lise_9_10: {
        cards: [
          { front: "Paralel ve Meridyen Özellikleri", badge: "Koordinat Sistemi", back: "İki paralel arası her yerde 111 km'dir. Meridyenler arası mesafe Ekvator'da 111 km olup kutuplara doğru daralır.", tip: "Ardışık iki meridyen arasında 4 dakikalık yerel saat farkı vardır." },
          { front: "Dünya'nın Eksen Eğikliği (23° 27')", badge: "İklim & Mevsim", back: "Mevsimlerin oluşmasının, gece-gündüz sürelerinin yıl içinde değişmesinin temel nedenidir.", tip: "21 Haziran'da Kuzey Yarım Küre'de en uzun gündüz yaşanır." },
          { front: "Atmosfer Katmanları", badge: "Atmosfer", back: "Troposfer (hava olaylarının yaşandığı en alt katman), Stratosfer (ozon tabakası), Mezosfer, Termosfer.", tip: "Su buharının tamamı Troposfer'de bulunur." },
          { front: "İç Kuvvetler", badge: "Jeomorfoloji", back: "Orojenez (dağ oluşumu), Epirojenez (kıta oluşumu), Volkanizma ve Depremler (Seizma).", tip: "Enerjisini yerin içindeki mantodan (konveksiyonel akımlardan) alır." }
        ],
        questions: [
          { q: "Ardışık iki meridyen arasındaki yerel saat farkı kaç dakikadır?", options: ["2 dk", "4 dk", "15 dk", "60 dk"], answer: 1, explanation: "Dünya 360°'yi 24 saatte (1440 dk) döner: 1440 / 360 = 4 dakika." },
          { q: "Yağmur, rüzgar ve kar gibi hava olaylarının gerçekleştiği en alt atmosfer katmanı hangisidir?", options: ["Stratosfer", "Mezosfer", "Troposfer", "Termosfer"], answer: 2, explanation: "Su buharının ve hava olaylarının tamamı Troposfer katmanında görülür." },
          { q: "Kuzey Yarım Küre'de en uzun gündüzün yaşandığı tarih hangisidir?", options: ["21 Mart", "21 Haziran", "23 Eylül", "21 Aralık"], answer: 1, explanation: "21 Haziran'da Güneş ışınları Yengeç Dönencesi'ne dik gelir ve KYK'de en uzun gündüz yaşanır." },
          { q: "Enerjisini yerin iç ısısından (mantodan) almayan kuvvet hangisidir?", options: ["Volkanizma", "Deprem", "Akarsu aşındırması", "Orojenez"], answer: 2, explanation: "Akarsular, rüzgar ve buzullar enerjisini Güneş'ten alan dış kuvvetlerdir." },
          { q: "İki paralel dairesi arasındaki kuş uçumu mesafe her yerde yaklaşık kaç km'dir?", options: ["4 km", "45 km", "111 km", "400 km"], answer: 2, explanation: "Paralel daireleri arasındaki mesafe kutuplardan ekvatora her yerde 111 km'dir." }
        ]
      },
      lise_11_12: {
        cards: [
          { front: "Biyoçeşitlilik ve Biyomlar", badge: "Ekosistem", back: "Sıcaklık ve yağışın yüksek olduğu Tropikal Yağmur Ormanları biyomu en zengin biyoçeşitliliğe sahiptir.", tip: "Tundra ve Çöl biyomlarında tür çeşitliliği en azdır." },
          { front: "Türkiye'de Nüfus Piramitleri", badge: "Beşeri Coğrafya", back: "Geniş tabanlı piramit yüksek doğum oranını, tabanı daralan piramit yaşlanan ve gelişmiş nüfus yapısını gösterir.", tip: "Türkiye günümüzde arı kovanı/durağan görünüme yaklaşan bir nüfus yapısındadır." },
          { front: "Ekonomik Faaliyet Kolları", badge: "Ekonomi", back: "Birincil (tarım-madencilik), İkincil (sanayi), Üçüncül (hizmet), Dördüncül (yazılım-Ar-Ge), Beşincil (üst düzey yönetim).", tip: "Gelişmiş ülkelerde çalışanların büyük oranı hizmet ve Ar-Ge sektöründedir." },
          { front: "Bölgesel Kalkınma Projeleri", badge: "Türkiye Coğrafyası", back: "GAP (Güneydoğu Anadolu), DOKAP (Doğu Karadeniz), KOP (Konya Ovası), ZBK (Zonguldak-Bartın-Karabük).", tip: "GAP sulama ile bölgedeki pamuk ve tarım verimini büyük ölçüde artırmıştır." }
        ],
        questions: [
          { q: "Yeryüzünde biyoçeşitliliğin en zengin olduğu karasal biyom hangisidir?", options: ["Tundra Biyomu", "Çöl Biyomu", "Tropikal Yağmur Ormanları", "İğne Yapraklı Ormanlar"], answer: 2, explanation: "Yüksek sıcaklık ve bol yağış nedeniyle Tropikal Yağmur Ormanları en yüksek biyoçeşitliliğe sahiptir." },
          { q: "Yazılım geliştirme, veri analizi ve Ar-Ge faaliyetleri hangi ekonomik faaliyet koluna girer?", options: ["Birincil", "İkincil", "Üçüncül", "Dördüncül"], answer: 3, explanation: "Bilgi teknolojileri, Ar-Ge ve danışmanlık Dördüncül ekonomik faaliyet koludur." },
          { q: "Türkiye'de Fırat ve Dicle nehirleri üzerindeki baraj ve sulama yatırımlarını kapsayan en büyük proje hangisidir?", options: ["DOKAP", "GAP", "KOP", "ZBK"], answer: 1, explanation: "Güneydoğu Anadolu Projesi (GAP) Fırat ve Dicle havzalarını kapsar." },
          { q: "Nüfus piramidinin tabanının hızla daralması aşağıdakilerden hangisinin göstergesidir?", options: ["Doğum oranlarının düştüğünün", "Göçün sıfırlandığının", "Ortalama ömrün kısaldığının", "Tarım çalışanlarının arttığının"], answer: 0, explanation: "Piramit tabanı 0-14 yaş çocuk nüfusunu gösterir; daralması doğum oranının azaldığını ifade eder." },
          { q: "Türkiye'de demir-çelik ve taş kömürü madenciliğine dayalı sanayi ağırlıklı kalkınma projesi hangisidir?", options: ["ZBK", "KOP", "DAP", "GAP"], answer: 0, explanation: "Zonguldak-Bartın-Karabük (ZBK) projesi taş kömürü ve demir-çelik sanayisini odağına alır." }
        ]
      }
    },

    // =========================================================
    // 7. TÜRKÇE & EDEBİYAT
    // =========================================================
    turkish: {
      ilkokul: {
        cards: [
          { front: "Eş Anlamlı Kelimeler", badge: "Sözcükte Anlam", back: "Yazılışları farklı ama anlamları aynı olan kelimelerdir: Okul = Mektep, Al = Kırmızı, Yıl = Sene.", tip: "Cümlede birbirinin yerine kullanıldıklarında anlam bozulmaz." },
          { front: "Zıt (Karşıt) Anlamlı Kelimeler", badge: "Sözcükte Anlam", back: "Anlamca birbirinin tam tersi olan kelimelerdir: Sıcak - Soğuk, Uzun - Kısa, Gece - Gündüz.", tip: "Bir kelimenin olumsuzu (gel - gelme) onun zıt anlamlısı değildir!" },
          { front: "Noktalama İşaretleri", badge: "Yazım", back: "Nokta (.) bitmiş cümleye, Soru işareti (?) soru cümlesine, Ünlem (!) sevinç/şaşırma/korku cümlesine konur.", tip: "Özel isimlerin ilk harfi her zaman büyük yazılır." },
          { front: "Ad (İsim) Nedir?", badge: "Dil Bilgisi", back: "Canlı ve cansız varlıkları, kavramları karşılayan sözcüklerdir. Özel ad (Ankara, Tekir) ve Tür adı (kedi, kitap) olarak ikiye ayrılır.", tip: "Özel isimlere gelen ekler kesme işaretiyle (') ayrılır: Ankara'da." }
        ],
        questions: [
          { q: "Aşağıdaki kelime çiftlerinden hangisi eş anlamlıdır?", options: ["Büyük - Küçük", "Yıl - Sene", "Hızlı - Yavaş", "Açık - Kapalı"], answer: 1, explanation: "'Yıl' ve 'Sene' yazılışları farklı fakat aynı anlama gelen eş anlamlı sözcüklerdir." },
          { q: "\"Yaşlı\" kelimesinin zıt (karşıt) anlamlısı hangisidir?", options: ["İhtiyar", "Genç", "Yaşsız", "Büyük"], answer: 1, explanation: "Yaşlı kelimesinin karşıt anlamlısı 'genç'tir ('ihtiyar' eş anlamlısıdır)." },
          { q: "Aşağıdaki cümlelerin hangisinde büyük harf yazımı doğrudur?", options: ["yarın izmir'e gideceğiz.", "Yarın İzmir'e gideceğiz.", "Yarın izmir'e gideceğiz.", "yarın İzmir'e gideceğiz."], answer: 1, explanation: "Cümle başı ve özel isim (İzmir) büyük harfle başlamalı, gelen ek kesmeyle ayrılmalıdır." },
          { q: "\"Eyvah, otobüsü kaçırdık__\" cümlesinin sonuna hangi noktalama işareti gelmelidir?", options: [".", "?", "!", ","], answer: 2, explanation: "Üzüntü ve heyecan bildiren ünlem cümlelerinin sonuna (!) konur." },
          { q: "\"Gitmek\" kelimesinin zıt anlamlısı nedir?", options: ["Gitmemek", "Gelmek", "Yürümek", "Koşmak"], answer: 1, explanation: "'Gitmemek' olumsuzudur; zıt anlamlısı 'gelmek'tir." }
        ]
      },
      ortaokul: {
        cards: [
          { front: "Gerçek, Mecaz ve Terim Anlam", badge: "Sözcükte Anlam", back: "Gerçek: akla gelen ilk anlam. Mecaz: gerçek anlamdan tamamen uzaklaşmış yeni anlam. Terim: bilim/sanat dalına özgü sözcük (üçgen, nota).", tip: "'Bu soğuk davranışın beni üzdü' cümlesinde 'soğuk' mecaz anlamdadır." },
          { front: "Fiilimsiler (Eylemsiler)", badge: "Dil Bilgisi", back: "İsim-fiil (-ma, -ış, -mak), Sıfat-fiil (-an, -ası, -mez, -ar, -dik, -ecek, -miş), Zarf-fiil (-ıp, -arak, -ken, -meden...).", tip: "Fiilimsiler kip ve şahıs eki almazlar, yan cümle kurarlar." },
          { front: "Cümlenin Ögeleri", badge: "Cümle Bilgisi", back: "Temel ögeler: Yüklem ve Özne. Yardımcı ögeler: Nesne (Belirtili/Belirtisiz), Dolaylı Tümleç (Yer Tamlayıcısı), Zarf Tümleci.", tip: "Ögeler bulunurken önce daima YÜKLEM, ardından ÖZNE bulunur!" },
          { front: "Söz Sanatları", badge: "Edebî Sanatlar", back: "Benzetme (Teşbih), Kişileştirme (Teşhis: insan dışı varlığa insan özelliği), Konuşturma (İntak), Abartma (Mübalağa).", tip: "Kişileştirme olan her yerde genellikle benzetme de vardır." }
        ],
        questions: [
          { q: "Aşağıdaki cümlelerin hangisinde 'kırmak' sözcüğü mecaz anlamda kullanılmıştır?", options: ["Rüzgar ağacın dalını kırdı.", "Söylediğin sözlerle kalbimi kırdın.", "Cam bardağı yanlışlıkla kırdım.", "Cevizi taşla kırdık."], answer: 1, explanation: "Kalbini kırmak fiziksel değil, üzmek anlamında mecaz kullanımdır." },
          { q: "\"Çalışan öğrenciler sınavda başarılı olur.\" cümlesinde altı çizili 'çalışan' sözcüğü hangi fiilimsi türündedir?", options: ["İsim-fiil", "Sıfat-fiil", "Zarf-fiil", "Çekimli fiil"], answer: 1, explanation: "'-an' eki 'öğrenciler' ismini niteleyen bir sıfat-fiil (ortaç) ekidir." },
          { q: "\"Sabahları bahçedeki çiçekleri sularım.\" cümlesinde 'Sabahları' hangi ögedir?", options: ["Özne", "Belirtili Nesne", "Zarf Tümleci", "Dolaylı Tümleç"], answer: 2, explanation: "'Ne zaman sularım?' sorusuna yanıt verdiği için Zarf Tümlecidir." },
          { q: "\"Güneş bize gülümsüyordu.\" cümlesinde hangi söz sanatı vardır?", options: ["Abartma", "Kişileştirme (Teşhis)", "Tezat", "Konuşturma"], answer: 1, explanation: "İnsana özgü gülümseme özelliği Güneş'e verilerek kişileştirme yapılmıştır." },
          { q: "Aşağıdaki cümlelerin hangisinde 'de/da' bağlacı YANLIŞ yazılmıştır?", options: ["Sen de bizimle gel.", "Kitabım okulda kalmış.", "Bu soruda çok kolaymış.", "Evde kimse yokmuş."], answer: 2, explanation: "'Bu soru da çok kolaymış' cümlesinde 'da' bağlaç olduğundan ayrı yazılmalıydı." }
        ]
      },
      lise_9_10: {
        cards: [
          { front: "İsim ve Sıfat Tamlamaları", badge: "Sözcük Türleri", back: "Belirtili İsim Tamlaması (kapı-nın kol-u), Belirtisiz (okul çanta-sı), Zincirleme (okul bahçesinin kapısı).", tip: "Sıfat tamlamalarında tamlayan ek almaz (mavi kalem)." },
          { front: "Ses Olayları", badge: "Ses Bilgisi", back: "Ünsüz Yumuşaması (kitap → kitabı), Ünsüz Benzeşmesi (süt + cü → sütçü), Ünlü Düşmesi (burun + u → burnu), Ünlü Daralması (bekle + yor → bekliyor).", tip: "Ses olayları kelimenin kökündeki değişim incelenerek bulunur." },
          { front: "Şiir Bilgisi & Nazım Birimi", badge: "Edebiyat", back: "Dize (Mısra), Beyit (2 dize - Divan edebiyatı), Dörtlük (4 dize - Halk edebiyatı), Bent (3+ dize).", tip: "Ölçü türleri: Hece ölçüsü (Türk edebiyatı millî ölçüsü), Aruz ölçüsü, Serbest ölçü." },
          { front: "Edebî Akımlar", badge: "Edebiyat", back: "Klasisizm (akıl ve kural), Romantizm (duygu ve hayal), Realizm (gerçekçi gözlem), Sembolizm (kapalı anlam ve musiki).", tip: "Türk edebiyatında Tanzimat 1. dönem genellikle Romantizm, Servetifünun Realizm etkisindedir." }
        ],
        questions: [
          { q: "\"Omuz\" kelimesine '-u' eki gelince \"omzu\" olması hangi ses olayıdır?", options: ["Ünlü türemesi", "Ünlü düşmesi", "Ünsüz yumuşaması", "Ünlü daralması"], answer: 1, explanation: "İkinci hecedeki dar ünlü ('u') düştüğü için Ünlü Düşmesi gerçekleşmiştir." },
          { q: "Aşağıdakilerden hangisi belirtisiz isim tamlamasıdır?", options: ["Evin anahtarı", "Türkçe defteri", "Kırmızı kalem", "Büyük ağaç"], answer: 1, explanation: "Tamlayanı ek almayıp tamlananı iyelik eki alan 'Türkçe defteri' belirtisiz isim tamlamasıdır." },
          { q: "Halk edebiyatında en yaygın kullanılan nazım birimi ve ölçü hangisidir?", options: ["Beyit - Aruz", "Dörtlük - Hece ölçüsü", "Bent - Serbest ölçü", "Tek dize - Aruz"], answer: 1, explanation: "Halk edebiyatının temel nazım birimi dörtlük, ölçüsü ise hece ölçüsüdür." },
          { q: "\"Kitap + ı → Kitabı\" değişiminde görülen ses olayı hangisidir?", options: ["Ünsüz sertleşmesi", "Ünsüz yumuşaması (değişimi)", "Ünlü daralması", "Ulama"], answer: 1, explanation: "Sert ünsüz 'p', ünlü ile başlayan ek alınca yumuşayarak 'b'ye dönüşmüştür." },
          { q: "Duygu, coşku ve hayalleri ön plana çıkaran, Klasisizme tepki olarak doğan edebî akım hangisidir?", options: ["Realizm", "Natüralizm", "Romantizm", "Parnasizm"], answer: 2, explanation: "Romantizm akımı aklın katı kurallarına karşı duygu ve özgürlüğü savunmuştur." }
        ]
      },
      lise_11_12: {
        cards: [
          { front: "Anlatım Bozuklukları", badge: "TYT Türkçe", back: "Gereksiz sözcük kullanımı ('yüksek sesle bağırdı'), anlamca çelişen sözcükler ('kesinlikle olabilir'), özne-yüklem uyumsuzluğu.", tip: "Önce anlamca, sonra yapısal (dil bilgisi) uyum kontrol edilir." },
          { front: "Cümle Çeşitleri (Yapısına Göre)", badge: "Dil Bilgisi", back: "Basit (tek yüklem, fiilimsi yok), Birleşik (fiilimsi / ki / şartlı yan cümle), Sıralı (virgülle bağlı yüklemler), Bağlı (bağlaçla bağlı yüklemler).", tip: "İçinde fiilimsi geçen tek yüklemli cümleler GİRİŞİK BİRLEŞİK cümledir." },
          { front: "Divan Edebiyatı Nazım Şekilleri", badge: "AYT Edebiyat", back: "Gazel (aşk-şarap, aa ba ca...), Kaside (övgü, 33-99 beyit), Mesnevi (her beyti kendi içinde uyaklı aa bb cc, uzun hikayeler).", tip: "Fuzuli, Baki, Nedim ve Şeyh Galip önemli Divan şairleridir." },
          { front: "Cumhuriyet Dönemi Şiir Toplulukları", badge: "AYT Edebiyat", back: "Beş Hececiler, Garipçiler (Orhan Veli: ölçü-uyak yok, günlük dil), İkinci Yeni (Cemal Süreya, Turgut Uyar: imgeci-kapalı), Toplumcu Gerçekçiler (Nazım Hikmet).", tip: "Garip hareketi şiiri şairanelikten çıkarıp sokağın diline yaklaştırdı." }
        ],
        questions: [
          { q: "\"Kesinlikle yarın yağmur yağabilir.\" cümlesindeki anlatım bozukluğunun nedeni nedir?", options: ["Gereksiz ek", "Anlamca çelişen sözcüklerin bir arada kullanılması", "Özne eksikliği", "Tamlama yanlışı"], answer: 1, explanation: "'Kesinlikle' (kesinlik) ile 'yağabilir' (olasılık) anlamca çelişmektedir." },
          { q: "Her beyti kendi içinde uyaklı (aa, bb, cc...) olan ve Divan edebiyatında uzun olay hikayelerinin yazıldığı nazım şekli hangisidir?", options: ["Gazel", "Kaside", "Mesnevi", "Rubai"], answer: 2, explanation: "Mesnevi beyit sınırı olmadan her beyti kendi içinde kafiyeli yazılan nazım biçimidir." },
          { q: "Ölçü ve uyağı reddederek günlük konuşma dilini şiire taşıyan Garip akımının öncüsü kimdir?", options: ["Yahya Kemal Beyatlı", "Orhan Veli Kanık", "Ahmet Haşim", "Namık Kemal"], answer: 1, explanation: "Orhan Veli Kanık, Melih Cevdet Anday ve Oktay Rifat Garip (I. Yeni) akımının kurucularıdır." },
          { q: "\"Eve gelince hemen ödevlerini yaptı.\" cümlesi yapısına göre nasıl bir cümledir?", options: ["Basit cümle", "Girişik birleşik cümle", "Sıralı cümle", "Bağlı cümle"], answer: 1, explanation: "'gelince' zarf-fiili yan cümlecik oluşturduğu için cümle girişik birleşiktir." },
          { q: "\"Ona verdiğim sırrı hiç unutmadı.\" cümlesinde aşağıdaki ögelerden hangisi YOKTUR?", options: ["Belirtili Nesne", "Zarf Tümleci", "Yüklem", "Dolaylı Tümleç (tek başına)"], answer: 3, explanation: "'Ona' sözcüğü 'verdiğim' sıfat-fiil grubunun içinde kalır; ana yükleme bağlı bağımsız bir dolaylı tümleç yoktur." }
        ]
      }
    }
  };

  function getSubject(subjectId) {
    return SUBJECTS[subjectId] || SUBJECTS.math;
  }

  function getCards(subjectId, gradeId) {
    const tier = normalizeGradeTier(gradeId);
    const subjData = DATA[subjectId] || DATA.math;
    return (subjData[tier] && subjData[tier].cards) || [];
  }

  function getQuestions(subjectId, gradeId) {
    const tier = normalizeGradeTier(gradeId);
    const subjData = DATA[subjectId] || DATA.math;
    return (subjData[tier] && subjData[tier].questions) || [];
  }

  function getMixedQuestions(gradeId, count = 7, seed = 1) {
    const tier = normalizeGradeTier(gradeId);
    const picked = [];
    SUBJECT_ORDER.forEach((subjId, idx) => {
      const list = getQuestions(subjId, tier);
      if (list.length) {
        const q = list[(seed + idx) % list.length];
        picked.push({
          ...q,
          subjectId: subjId,
          subjectName: SUBJECTS[subjId].name,
          subjectIcon: SUBJECTS[subjId].icon
        });
      }
    });
    return picked.slice(0, count);
  }

  function getDailySubjectTask(gradeId, dateStr) {
    const seed = C.hashDate("subj_" + dateStr + "_" + gradeId);
    const subjId = SUBJECT_ORDER[seed % SUBJECT_ORDER.length];
    const subj = SUBJECTS[subjId];
    const gradeInfo = C.GRADES[gradeId] || C.GRADES.lise_9_10;

    return {
      id: `daily_subject_${subj.id}`,
      type: "subject_quiz",
      subjectId: subj.id,
      gradeId,
      icon: subj.icon,
      title: `Günün Dersi: ${subj.name}`,
      desc: `${gradeInfo.shortLabel} düzeyinde 5 soruluk açıklamalı ${subj.name} pratiği.`,
      xp: 25,
      duration: "4 dk",
      level: gradeInfo.shortLabel,
      seed
    };
  }

  return {
    SUBJECTS,
    SUBJECT_ORDER,
    getSubject,
    getCards,
    getQuestions,
    getMixedQuestions,
    getDailySubjectTask
  };
})();
