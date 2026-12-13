/* =========================================================
   LingoStep — Curriculum & Placement Test Database
   ========================================================= */

window.LingoCurriculum = (function () {
  const GRADES = {
    ilkokul: {
      id: "ilkokul",
      label: "İlkokul (1 - 4. Sınıf)",
      shortLabel: "İlkokul",
      recommendedMinLevel: "A1",
      focusNote: "Temel kelimeler, renkler, aile, hayvanlar ve günlük kısa diyaloglar.",
      themeLabel: "Okul & Günlük Hayat",
      planBullets: [
        "🃏 Görsel ve sesli günlük kelime kartları",
        "🧩 Eğlenceli basit cümle kurma oyunları",
        "🎧 Kısa İngilizce dinleme ve telaffuz pratiği",
        "🔥 Her gün 5 dakikalık seri (Daily Streak) takibi"
      ]
    },
    ortaokul: {
      id: "ortaokul",
      label: "Ortaokul (5 - 8. Sınıf)",
      shortLabel: "Ortaokul",
      recommendedMinLevel: "A1",
      focusNote: "Günlük rutinler, zamanlar (Simple Present / Past) ve LGS tarzı kısa okumalar.",
      themeLabel: "Rutinler & LGS Temelleri",
      planBullets: [
        "📚 Müfredata uygun günlük kelime ve kalıp çalışmaları",
        "✍️ Zamanlar ve temel dilbilgisi boşluk doldurma",
        "📖 Kısa diyalog ve okuduğunu anlama soruları",
        "🔥 Günlük seri hedefiyle düzenli çalışma alışkanlığı"
      ]
    },
    lise_9_10: {
      id: "lise_9_10",
      label: "Lise (9 - 10. Sınıf)",
      shortLabel: "Lise 9-10",
      recommendedMinLevel: "A2",
      focusNote: "Orta seviye dilbilgisi, teknoloji, hobiler, seyahat ve akıcı cümle kurma.",
      themeLabel: "Lise Müfredatı & İletişim",
      planBullets: [
        "💡 9-10. sınıf düzeyine uygun günlük kelime ve deyimler",
        "⚙️ Present Perfect, bağlaçlar ve karşılaştırma alıştırmaları",
        "🎧 Akıcı dinleme ve cümle kurma atölyesi",
        "🔥 Her gün kaydedilen ilerleme ve seri takvimi"
      ]
    },
    lise_11_12: {
      id: "lise_11_12",
      label: "Lise (11 - 12. Sınıf / YDT)",
      shortLabel: "Lise 11-12",
      recommendedMinLevel: "B1",
      focusNote: "Akademik kelimeler, phrasal verbs, ileri dilbilgisi ve sınav paragraf analizi.",
      themeLabel: "Akademik İngilizce & YDT",
      planBullets: [
        "🎓 YDT ve sınav odaklı akademik kelime setleri",
        "🧠 Conditionals, Passive Voice ve Modals pratiği",
        "📰 Paragraf okuma, çıkarım yapma ve bağlaç soruları",
        "🔥 Sınav gününe kadar kesintisiz günlük seri takibi"
      ]
    },
    universite: {
      id: "universite",
      label: "Üniversite / Yetişkin",
      shortLabel: "Üniversite+",
      recommendedMinLevel: "A2",
      focusNote: "İş, akademik yaşam, seyahat ve doğal günlük konuşma kalıpları.",
      themeLabel: "Kariyer & Akıcı İngilizce",
      planBullets: [
        "💼 Profesyonel ve günlük konuşma kelimeleri",
        "🗣️ Doğal cümle yapıları ve dinleme anlama",
        "📖 Güncel kısa metinler ve dilbilgisi incelemeleri",
        "🔥 Günlük hedeflerle istikrarlı dil gelişimi"
      ]
    }
  };

  const LEVELS = {
    A1: {
      code: "A1",
      name: "Başlangıç (Beginner)",
      desc: "Temel kelimeleri, selamlaşmayı, basit cümle yapılarını (am/is/are, Simple Present) sağlamlaştırarak başlıyoruz!",
      tip: "A1 aşamasında her gün en az 5 yeni kelimeyi sesli dinleyerek tekrar etmek hızla temel oluşturur."
    },
    A2: {
      code: "A2",
      name: "Temel (Elementary)",
      desc: "Günlük yaşamda kendini ifade edebilecek geçmiş zaman, gelecek planları ve temel okuma becerilerini geliştiriyoruz.",
      tip: "A2 seviyesinde cümle kurma ve geçmiş/gelecek zaman ayrımına odaklanarak B1'e geçiş yapabilirsin."
    },
    B1: {
      code: "B1",
      name: "Orta (Intermediate)",
      desc: "Present Perfect, koşul cümleleri, edilgen çatı ve daha zengin kelime dağarcığıyla akıcılığa doğru ilerliyorsun!",
      tip: "B1 seviyesinde okuma parçalarını sesli dinlemek ve bağlaçları doğru kullanmak seni B2'ye taşır."
    },
    B2: {
      code: "B2",
      name: "İleri Orta (Upper-Intermediate)",
      desc: "Akademik ifadeler, ileri dilbilgisi yapıları, ince anlam farkları ve karmaşık metin analiziyle ustalaşıyorsun!",
      tip: "B2 seviyesinde akademik kelimeler ve karmaşık koşul/olasılık cümleleriyle tam akıcılık kazanabilirsin."
    }
  };

  // 10 progressive placement test questions (2-3 per level from A1 to B2)
  const PLACEMENT_TEST = [
    {
      id: "pt1",
      level: "A1",
      weight: 1,
      category: "Dilbilgisi (A1)",
      question: "She ___ a student at a high school.",
      options: ["am", "is", "are", "be"],
      answer: 1
    },
    {
      id: "pt2",
      level: "A1",
      weight: 1,
      category: "Kelime Bilgisi (A1)",
      question: "\"Library\" kelimesinin Türkçe anlamı nedir?",
      options: ["Hastane", "Kütüphane", "Sınıf", "Bahçe"],
      answer: 1
    },
    {
      id: "pt3",
      level: "A1",
      weight: 1,
      category: "Günlük İfade (A1)",
      question: "My brother ___ football every Sunday.",
      options: ["play", "playing", "plays", "played"],
      answer: 2
    },
    {
      id: "pt4",
      level: "A2",
      weight: 2,
      category: "Geçmiş Zaman (A2)",
      question: "We ___ a great movie at the cinema last night.",
      options: ["watch", "watched", "watching", "watches"],
      answer: 1
    },
    {
      id: "pt5",
      level: "A2",
      weight: 2,
      category: "Karşılaştırma (A2)",
      question: "This exam is ___ than the one we took last week.",
      options: ["more easy", "easiest", "easier", "easy"],
      answer: 2
    },
    {
      id: "pt6",
      level: "A2",
      weight: 2,
      category: "Kelime Bilgisi (A2)",
      question: "I couldn't buy the jacket because it was too ___.",
      options: ["expensive", "delicious", "crowded", "friendly"],
      answer: 0
    },
    {
      id: "pt7",
      level: "B1",
      weight: 3,
      category: "Zamanlar (B1)",
      question: "I have lived in Istanbul ___ 2019.",
      options: ["for", "since", "during", "from"],
      answer: 1
    },
    {
      id: "pt8",
      level: "B1",
      weight: 3,
      category: "Koşul Cümlesi (B1)",
      question: "If I ___ more free time, I would learn to play the violin.",
      options: ["have", "will have", "had", "would have"],
      answer: 2
    },
    {
      id: "pt9",
      level: "B2",
      weight: 4,
      category: "Bağlaçlar (B2)",
      question: "___ the heavy rain, the outdoor concert continued as planned.",
      options: ["Although", "Despite", "However", "Whereas"],
      answer: 1
    },
    {
      id: "pt10",
      level: "B2",
      weight: 4,
      category: "İleri Yapılar (B2)",
      question: "By the time we arrived at the station, the train ___.",
      options: ["already left", "has already left", "had already left", "was leaving"],
      answer: 2
    }
  ];

  // =========================================================
  // VOCABULARY BANK (16 rich entries per level = 64 words)
  // =========================================================
  const VOCAB = {
    A1: [
      { word: "Friend", pos: "isim", phonetic: "/frend/", tr: "Arkadaş", enEx: "My best friend lives next door.", trEx: "En iyi arkadaşım yan evde yaşıyor." },
      { word: "Morning", pos: "isim", phonetic: "/ˈmɔːr.nɪŋ/", tr: "Sabah", enEx: "I drink milk every morning.", trEx: "Her sabah süt içerim." },
      { word: "Teacher", pos: "isim", phonetic: "/ˈtiː.tʃər/", tr: "Öğretmen", enEx: "Our English teacher is very kind.", trEx: "İngilizce öğretmenimiz çok naziktir." },
      { word: "Breakfast", pos: "isim", phonetic: "/ˈbrek.fəst/", tr: "Kahvaltı", enEx: "We have breakfast at seven o'clock.", trEx: "Saat yedide kahvaltı yaparız." },
      { word: "Always", pos: "zarf", phonetic: "/ˈɔːl.weɪz/", tr: "Her zaman", enEx: "She always does her homework.", trEx: "O her zaman ödevini yapar." },
      { word: "Weather", pos: "isim", phonetic: "/ˈweð.ər/", tr: "Hava durumu", enEx: "The weather is sunny today.", trEx: "Bugün hava güneşli." },
      { word: "Notebook", pos: "isim", phonetic: "/ˈnoʊt.bʊk/", tr: "Defter", enEx: "Write the new words in your notebook.", trEx: "Yeni kelimeleri defterine yaz." },
      { word: "Listen", pos: "fiil", phonetic: "/ˈlɪs.ən/", tr: "Dinlemek", enEx: "Please listen to the music carefully.", trEx: "Lütfen müziği dikkatlice dinle." },
      { word: "Happy", pos: "sıfat", phonetic: "/ˈhæp.i/", tr: "Mutlu", enEx: "I feel very happy today.", trEx: "Bugün çok mutlu hissediyorum." },
      { word: "Family", pos: "isim", phonetic: "/ˈfæm.ə.li/", tr: "Aile", enEx: "I love spending time with my family.", trEx: "Ailemle vakit geçirmeyi seviyorum." },
      { word: "Weekend", pos: "isim", phonetic: "/ˈwiːk.end/", tr: "Hafta sonu", enEx: "What do you do at the weekend?", trEx: "Hafta sonu ne yaparsın?" },
      { word: "Read", pos: "fiil", phonetic: "/riːd/", tr: "Okumak", enEx: "I read twenty pages before bed.", trEx: "Yatmadan önce yirmi sayfa okurum." },
      { word: "Library", pos: "isim", phonetic: "/ˈlaɪ.brer.i/", tr: "Kütüphane", enEx: "The school library is very quiet.", trEx: "Okul kütüphanesi çok sessizdir." },
      { word: "Kitchen", pos: "isim", phonetic: "/ˈkɪtʃ.ən/", tr: "Mutfak", enEx: "My dad is cooking in the kitchen.", trEx: "Babam mutfakta yemek pişiriyor." },
      { word: "Helpful", pos: "sıfat", phonetic: "/ˈhelp.fəl/", tr: "Yardımsever", enEx: "Thank you, you are very helpful.", trEx: "Teşekkürler, çok yardımseversin." },
      { word: "Question", pos: "isim", phonetic: "/ˈkwes.tʃən/", tr: "Soru", enEx: "Can I ask you a quick question?", trEx: "Sana hızlı bir soru sorabilir miyim?" }
    ],
    A2: [
      { word: "Journey", pos: "isim", phonetic: "/ˈdʒɜːr.ni/", tr: "Yolculuk", enEx: "The train journey took four hours.", trEx: "Tren yolculuğu dört saat sürdü." },
      { word: "Decide", pos: "fiil", phonetic: "/dɪˈsaɪd/", tr: "Karar vermek", enEx: "We need to decide where to go.", trEx: "Nereye gideceğimize karar vermeliyiz." },
      { word: "Crowded", pos: "sıfat", phonetic: "/ˈkraʊ.dɪd/", tr: "Kalabalık", enEx: "The bus was really crowded this morning.", trEx: "Otobüs bu sabah gerçekten kalabalıktı." },
      { word: "Improve", pos: "fiil", phonetic: "/ɪmˈpruːv/", tr: "Geliştirmek", enEx: "Daily practice will improve your English.", trEx: "Günlük pratik İngilizceni geliştirecek." },
      { word: "Expensive", pos: "sıfat", phonetic: "/ɪkˈspen.sɪv/", tr: "Pahalı", enEx: "This phone is too expensive for me.", trEx: "Bu telefon benim için fazla pahalı." },
      { word: "Borrow", pos: "fiil", phonetic: "/ˈbɑːr.oʊ/", tr: "Ödünç almak", enEx: "Can I borrow your pen for a second?", trEx: "Kalemini bir saniyeliğine ödünç alabilir miyim?" },
      { word: "Prepare", pos: "fiil", phonetic: "/prɪˈper/", tr: "Hazırlamak", enEx: "She is preparing for her math exam.", trEx: "Matematik sınavına hazırlanıyor." },
      { word: "Healthy", pos: "sıfat", phonetic: "/ˈhel.θi/", tr: "Sağlıklı", enEx: "Eating fresh fruit keeps you healthy.", trEx: "Taze meyve yemek seni sağlıklı tutar." },
      { word: "Celebrate", pos: "fiil", phonetic: "/ˈsel.ə.breɪt/", tr: "Kutlamak", enEx: "We will celebrate her birthday tomorrow.", trEx: "Yarın onun doğum gününü kutlayacağız." },
      { word: "Advice", pos: "isim", phonetic: "/ədˈvaɪs/", tr: "Tavsiye", enEx: "My coach gave me some great advice.", trEx: "Antrenörüm bana harika bir tavsiye verdi." },
      { word: "Exciting", pos: "sıfat", phonetic: "/ɪkˈsaɪ.tɪŋ/", tr: "Heyecan verici", enEx: "The final match was very exciting.", trEx: "Final maçı çok heyecan vericiydi." },
      { word: "Remember", pos: "fiil", phonetic: "/rɪˈmem.bər/", tr: "Hatırlamak", enEx: "Please remember to lock the door.", trEx: "Lütfen kapıyı kilitlemeyi hatırla." },
      { word: "Weather forecast", pos: "isim", phonetic: "/ˈweð.ər ˈfɔːr.kæst/", tr: "Hava tahmini", enEx: "Check the weather forecast before leaving.", trEx: "Çıkmadan önce hava tahminine bak." },
      { word: "Neighbor", pos: "isim", phonetic: "/ˈneɪ.bər/", tr: "Komşu", enEx: "Our new neighbor baked a cake for us.", trEx: "Yeni komşumuz bizim için kek pişirdi." },
      { word: "Dangerous", pos: "sıfat", phonetic: "/ˈdeɪn.dʒər.əs/", tr: "Tehlikeli", enEx: "It is dangerous to text while walking.", trEx: "Yürürken mesajlaşmak tehlikelidir." },
      { word: "Schedule", pos: "isim", phonetic: "/ˈskedʒ.uːl/", tr: "Program / Çizelge", enEx: "I have a busy study schedule this week.", trEx: "Bu hafta yoğun bir ders programım var." }
    ],
    B1: [
      { word: "Achieve", pos: "fiil", phonetic: "/əˈtʃiːv/", tr: "Başarmak, ulaşmak", enEx: "You can achieve anything with consistency.", trEx: "İstikrarla her şeyi başarabilirsin." },
      { word: "Opportunity", pos: "isim", phonetic: "/ˌɑː.pərˈtuː.nə.ti/", tr: "Fırsat", enEx: "This scholarship is a wonderful opportunity.", trEx: "Bu burs harika bir fırsat." },
      { word: "Environment", pos: "isim", phonetic: "/ɪnˈvaɪ.rən.mənt/", tr: "Çevre", enEx: "Recycling helps protect the environment.", trEx: "Geri dönüşüm çevreyi korumaya yardımcı olur." },
      { word: "Encourage", pos: "fiil", phonetic: "/ɪnˈkɜːr.ɪdʒ/", tr: "Teşvik etmek, cesaretlendirmek", enEx: "Good teachers encourage students to ask questions.", trEx: "İyi öğretmenler öğrencileri soru sormaya teşvik eder." },
      { word: "Reliable", pos: "sıfat", phonetic: "/rɪˈlaɪ.ə.bəl/", tr: "Güvenilir", enEx: "Use reliable sources for your project.", trEx: "Projen için güvenilir kaynaklar kullan." },
      { word: "Challenge", pos: "isim", phonetic: "/ˈtʃæl.ɪndʒ/", tr: "Zorluk, meydan okuma", enEx: "Learning a new skill is a fun challenge.", trEx: "Yeni bir beceri öğrenmek eğlenceli bir meydan okumadır." },
      { word: "Solution", pos: "isim", phonetic: "/səˈluː.ʃən/", tr: "Çözüm", enEx: "We found a creative solution to the problem.", trEx: "Soruna yaratıcı bir çözüm bulduk." },
      { word: "Independent", pos: "sıfat", phonetic: "/ˌɪn.dɪˈpen.dənt/", tr: "Bağımsız", enEx: "Living abroad made her more independent.", trEx: "Yurt dışında yaşamak onu daha bağımsız yaptı." },
      { word: "Benefit", pos: "isim", phonetic: "/ˈben.ə.fɪt/", tr: "Fayda, yarar", enEx: "Regular exercise has many health benefits.", trEx: "Düzenli egzersizin birçok sağlık faydası vardır." },
      { word: "Avoid", pos: "fiil", phonetic: "/əˈvɔɪd/", tr: "Kaçınmak", enEx: "Try to avoid distractions while studying.", trEx: "Ders çalışırken dikkat dağıtıcılardan kaçınmaya çalış." },
      { word: "Experience", pos: "isim", phonetic: "/ɪkˈspɪr.i.əns/", tr: "Deneyim, tecrübe", enEx: "Volunteering was an unforgettable experience.", trEx: "Gönüllülük unutulmaz bir deneyimdi." },
      { word: "Effective", pos: "sıfat", phonetic: "/ɪˈfek.tɪv/", tr: "Etkili", enEx: "Flashcards are an effective study method.", trEx: "Bilgi kartları etkili bir çalışma yöntemidir." },
      { word: "Persuade", pos: "fiil", phonetic: "/pərˈsweɪd/", tr: "İkna etmek", enEx: "She persuaded her friends to join the club.", trEx: "Arkadaşlarını kulübe katılmaya ikna etti." },
      { word: "Curious", pos: "sıfat", phonetic: "/ˈkjʊr.i.əs/", tr: "Meraklı", enEx: "Curious minds always discover new ideas.", trEx: "Meraklı zihinler her zaman yeni fikirler keşfeder." },
      { word: "Predict", pos: "fiil", phonetic: "/prɪˈdɪkt/", tr: "Tahmin etmek", enEx: "It is hard to predict the future of AI.", trEx: "Yapay zekanın geleceğini tahmin etmek zor." },
      { word: "Responsibility", pos: "isim", phonetic: "/rɪˌspɑːn.səˈbɪl.ə.ti/", tr: "Sorumluluk", enEx: "Taking care of a pet is a big responsibility.", trEx: "Evcil hayvana bakmak büyük bir sorumluluktur." }
    ],
    B2: [
      { word: "Inevitable", pos: "sıfat", phonetic: "/ɪnˈev.ɪ.tə.bəl/", tr: "Kaçınılmaz", enEx: "Technological change is inevitable in modern life.", trEx: "Teknolojik değişim modern yaşamda kaçınılmazdır." },
      { word: "Significant", pos: "sıfat", phonetic: "/sɪɡˈnɪf.ɪ.kənt/", tr: "Önemli, kayda değer", enEx: "There was a significant increase in test scores.", trEx: "Sınav puanlarında kayda değer bir artış oldu." },
      { word: "Evaluate", pos: "fiil", phonetic: "/ɪˈvæl.ju.eɪt/", tr: "Değerlendirmek", enEx: "Scientists evaluate the data before publishing.", trEx: "Bilim insanları yayınlamadan önce verileri değerlendirir." },
      { word: "Sustainable", pos: "sıfat", phonetic: "/səˈsteɪ.nə.bəl/", tr: "Sürdürülebilir", enEx: "Solar power is a sustainable energy source.", trEx: "Güneş enerjisi sürdürülebilir bir enerji kaynağıdır." },
      { word: "Distinguish", pos: "fiil", phonetic: "/dɪˈstɪŋ.ɡwɪʃ/", tr: "Ayırt etmek", enEx: "It is vital to distinguish facts from opinions.", trEx: "Gerçekleri görüşlerden ayırt etmek hayati önem taşır." },
      { word: "Resilient", pos: "sıfat", phonetic: "/rɪˈzɪl.jənt/", tr: "Dayanıklı, çabuk toparlanan", enEx: "Resilient learners view mistakes as feedback.", trEx: "Dayanıklı öğrenciler hataları geri bildirim olarak görür." },
      { word: "Consequently", pos: "zarf", phonetic: "/ˈkɑːn.sə.kwənt.li/", tr: "Sonuç olarak", enEx: "He missed the bus; consequently, he arrived late.", trEx: "Otobüsü kaçırdı; sonuç olarak geç kaldı." },
      { word: "Implement", pos: "fiil", phonetic: "/ˈɪm.plə.ment/", tr: "Uygulamak, hayata geçirmek", enEx: "The school decided to implement a green policy.", trEx: "Okul yeşil bir politika uygulamaya karar verdi." },
      { word: "Perspective", pos: "isim", phonetic: "/pərˈspek.tɪv/", tr: "Bakış açısı", enEx: "Reading literature broadens your perspective.", trEx: "Edebiyat okumak bakış açını genişletir." },
      { word: "Controversial", pos: "sıfat", phonetic: "/ˌkɑːn.trəˈvɜːr.ʃəl/", tr: "Tartışmalı", enEx: "The new regulation sparked a controversial debate.", trEx: "Yeni düzenleme tartışmalı bir münazarayı tetikledi." },
      { word: "Acquire", pos: "fiil", phonetic: "/əˈkwaɪər/", tr: "Edinmek, kazanmak", enEx: "Children acquire languages remarkably fast.", trEx: "Çocuklar dilleri şaşırtıcı derecede hızlı edinir." },
      { word: "Comprehensive", pos: "sıfat", phonetic: "/ˌkɑːm.prɪˈhen.sɪv/", tr: "Kapsamlı", enEx: "She wrote a comprehensive guide to physics.", trEx: "Fizik üzerine kapsamlı bir rehber yazdı." },
      { word: "Nevertheless", pos: "zarf", phonetic: "/ˌnev.ər.ðəˈles/", tr: "Yine de, buna rağmen", enEx: "The exam was tough; nevertheless, I passed.", trEx: "Sınav zordu; yine de geçtim." },
      { word: "Collaborate", pos: "fiil", phonetic: "/kəˈlæb.ə.reɪt/", tr: "İş birliği yapmak", enEx: "Students collaborate on science experiments.", trEx: "Öğrenciler fen deneylerinde iş birliği yapar." },
      { word: "Fluctuate", pos: "fiil", phonetic: "/ˈflʌk.tʃu.eɪt/", tr: "Dalgalanmak, değişkenlik göstermek", enEx: "Temperatures fluctuate widely in spring.", trEx: "İlkbaharda sıcaklıklar büyük ölçüde dalgalanır." },
      { word: "Substantial", pos: "sıfat", phonetic: "/səbˈstæn.ʃəl/", tr: "Önemli ölçüde, büyük", enEx: "She made substantial progress in speaking.", trEx: "Konuşmada önemli ölçüde ilerleme kaydetti." }
    ]
  };

  // =========================================================
  // GRAMMAR QUESTIONS (8 per level = 32 questions)
  // =========================================================
  const GRAMMAR = {
    A1: [
      {
        q: "They ___ from Turkey.",
        options: ["am", "is", "are", "be"],
        answer: 2,
        explanation: "'They' (onlar) çoğul öznesi ile 'to be' fiili 'are' olarak kullanılır."
      },
      {
        q: "I ___ to school by bus every day.",
        options: ["go", "goes", "going", "am go"],
        answer: 0,
        explanation: "Geniş zamanda (Simple Present) 'I' öznesiyle fiil yalın halde (go) kullanılır."
      },
      {
        q: "___ you like ice cream?",
        options: ["Does", "Are", "Do", "Is"],
        answer: 2,
        explanation: "Geniş zamanda 'you' öznesiyle fiil cümlelerinde soru 'Do' ile sorulur."
      },
      {
        q: "There ___ three books on the desk.",
        options: ["is", "are", "am", "be"],
        answer: 1,
        explanation: "'Three books' çoğul olduğu için 'There are' yapısı kullanılır."
      },
      {
        q: "My sister ___ not like spicy food.",
        options: ["do", "is", "does", "are"],
        answer: 2,
        explanation: "'My sister' (she) 3. tekil şahıs olduğundan olumsuz cümlede 'does not' kullanılır."
      },
      {
        q: "Look! The cat ___ on the sofa right now.",
        options: ["sleep", "sleeps", "is sleeping", "sleeping"],
        answer: 2,
        explanation: "'Look!' ve 'right now' şu an olan bir eylemi gösterir: Present Continuous (is sleeping)."
      },
      {
        q: "She has ___ umbrella because it is raining.",
        options: ["a", "an", "two", "the a"],
        answer: 1,
        explanation: "'Umbrella' sesli bir harf sesiyle (/ʌ/) başladığı için 'an' artikeli alır."
      },
      {
        q: "We usually play basketball ___ Saturdays.",
        options: ["in", "at", "on", "to"],
        answer: 2,
        explanation: "Haftanın günlerinden önce her zaman 'on' edatı kullanılır (on Saturdays)."
      }
    ],
    A2: [
      {
        q: "Yesterday, we ___ to the museum with our class.",
        options: ["go", "went", "gone", "going"],
        answer: 1,
        explanation: "'Yesterday' geçmiş zaman belirtir. 'Go' fiilinin 2. hali düzensiz olarak 'went' olur."
      },
      {
        q: "A cheetah is ___ than a horse.",
        options: ["fast", "more fast", "faster", "fastest"],
        answer: 2,
        explanation: "Tek heceli sıfatlarda karşılaştırma (comparative) '-er' eki ile yapılır: faster."
      },
      {
        q: "I ___ call you as soon as I get home.",
        options: ["will", "am", "was", "did"],
        answer: 0,
        explanation: "Anlık kararlar ve söz verme ifadelerinde 'will' gelecek zaman yapısı kullanılır."
      },
      {
        q: "You ___ wear a seatbelt in the car. It's the law.",
        options: ["must", "can't", "might", "don't have to"],
        answer: 0,
        explanation: "Yasal zorunluluk ve güçlü gerekliliklerde 'must' kullanılır."
      },
      {
        q: "While I ___ dinner, the phone rang.",
        options: ["cooked", "was cooking", "cook", "am cooking"],
        answer: 1,
        explanation: "Geçmişte devam eden bir eylem başka bir eylemle kesildiğinde 'was/were + V-ing' kullanılır."
      },
      {
        q: "How ___ water do you drink in a day?",
        options: ["many", "much", "a few", "any"],
        answer: 1,
        explanation: "'Water' sayılamayan bir isimdir; miktar sorarken 'How much' kullanılır."
      },
      {
        q: "Did you ___ the email I sent you?",
        options: ["received", "receiving", "receive", "receives"],
        answer: 2,
        explanation: "Geçmiş zaman soru cümlesinde 'Did' kullanıldığında ana fiil yalın (V1: receive) kalır."
      },
      {
        q: "This is the ___ book I have ever read.",
        options: ["interesting", "more interesting", "most interesting", "interestinger"],
        answer: 2,
        explanation: "Çok heceli sıfatlarda en üstünlük (superlative) derecesi 'the most + sıfat' ile yapılır."
      }
    ],
    B1: [
      {
        q: "She has been studying English ___ five years.",
        options: ["since", "for", "during", "from"],
        answer: 1,
        explanation: "Süre uzunluğu belirtirken (five years) 'for', başlangıç noktası belirtirken 'since' kullanılır."
      },
      {
        q: "If it rains tomorrow, we ___ the picnic.",
        options: ["cancel", "cancelled", "will cancel", "would cancel"],
        answer: 2,
        explanation: "First Conditional (Tip 1 Koşul): If + Present Simple, ... will + V1."
      },
      {
        q: "The bridge ___ in 1973.",
        options: ["built", "was built", "is built", "has built"],
        answer: 1,
        explanation: "Geçmiş zamanda edilgen çatı (Past Simple Passive): was/were + V3 (was built)."
      },
      {
        q: "That's the scientist ___ discovered the new planet.",
        options: ["which", "where", "who", "whose"],
        answer: 2,
        explanation: "İnsanları tanımlayan ilgi zamiri (Relative Pronoun) olarak 'who' kullanılır."
      },
      {
        q: "I enjoy ___ documentaries about space.",
        options: ["watch", "to watch", "watching", "watched"],
        answer: 2,
        explanation: "'Enjoy' fiilinden sonra gelen diğer fiil gerund (-ing) formunda olmalıdır: enjoy watching."
      },
      {
        q: "He ___ play the piano when he was a child, but he stopped.",
        options: ["used to", "is used to", "uses to", "was using to"],
        answer: 0,
        explanation: "Geçmişte düzenli yapılıp artık yapılmayan alışkanlıklar için 'used to + V1' kullanılır."
      },
      {
        q: "If I ___ you, I would accept that internship.",
        options: ["am", "would be", "were", "will be"],
        answer: 2,
        explanation: "Second Conditional (hayali durum / tavsiye) yapısında tüm öznelerle 'were' tercih edilir."
      },
      {
        q: "She asked me where I ___ from.",
        options: ["am", "was", "will be", "have"],
        answer: 1,
        explanation: "Dolaylı anlatımda (Reported Speech) geçmiş zaman aktarımında zaman bir derece geçmişe kayar (was)."
      }
    ],
    B2: [
      {
        q: "If they had left earlier, they ___ the flight.",
        options: ["wouldn't miss", "won't miss", "wouldn't have missed", "didn't miss"],
        answer: 2,
        explanation: "Third Conditional (geçmişteki pişmanlık/varsayım): If + Past Perfect, ... would have + V3."
      },
      {
        q: "___ having a tight budget, the team delivered an outstanding project.",
        options: ["Although", "Despite", "Even though", "Whereas"],
        answer: 1,
        explanation: "'Despite' ardından isim veya gerund (having) alır; 'Although/Even though' tam cümle ister."
      },
      {
        q: "Not only ___ the race, but she also broke the national record.",
        options: ["she won", "did she win", "she did win", "won she"],
        answer: 1,
        explanation: "'Not only' cümle başında olduğunda devrik yapı (inversion) gerekir: did + özne + V1."
      },
      {
        q: "The lights are off and nobody answers the door. They ___ gone out.",
        options: ["must have", "should have", "can't have", "needn't have"],
        answer: 0,
        explanation: "Geçmişe dair güçlü mantıksal çıkarımlarda 'must have + V3' kullanılır."
      },
      {
        q: "I wish I ___ more attention during last year's chemistry classes.",
        options: ["paid", "have paid", "had paid", "would pay"],
        answer: 2,
        explanation: "Geçmişe yönelik keşkelerde 'I wish + Past Perfect (had + V3)' kullanılır."
      },
      {
        q: "It is high time students ___ how to manage their digital footprint.",
        options: ["learn", "learned", "will learn", "have learned"],
        answer: 1,
        explanation: "'It is high time + özne + Past Simple (V2)' kalıbı, artık bir şeyin yapılma vaktinin geldiğini belirtir."
      },
      {
        q: "The report, ___ was published yesterday, highlights climate trends.",
        options: ["that", "what", "which", "who"],
        answer: 2,
        explanation: "Virgüller arasındaki (non-defining) ilgi cümleciklerinde nesneler için 'that' değil 'which' kullanılır."
      },
      {
        q: "She avoided ___ the question directly during the interview.",
        options: ["to answer", "answering", "answer", "answered"],
        answer: 1,
        explanation: "'Avoid' fiili her zaman kendisinden sonra gerund (-ing) alır: avoid answering."
      }
    ]
  };

  // =========================================================
  // SENTENCE BUILDER EXERCISES (6 per level = 24 exercises)
  // =========================================================
  const SENTENCES = {
    A1: [
      { tr: "Ben her sabah kitap okurum.", en: "I read a book every morning", extras: ["reads"] },
      { tr: "Onun iki kedisi var.", en: "She has two cats", extras: ["have"] },
      { tr: "Bugün hava çok güzel.", en: "The weather is very nice today", extras: ["are"] },
      { tr: "Biz okula yürüyerek gideriz.", en: "We walk to school", extras: ["walks"] },
      { tr: "Benim adım Deniz ve öğrenciyim.", en: "My name is Deniz and I am a student", extras: ["are"] },
      { tr: "Kahvaltıda çay içer misin?", en: "Do you drink tea for breakfast", extras: ["Does"] }
    ],
    A2: [
      { tr: "Dün arkadaşlarımla parka gittim.", en: "I went to the park with my friends yesterday", extras: ["go"] },
      { tr: "Yarın matematik sınavına çalışacağım.", en: "I will study for the math exam tomorrow", extras: ["studied"] },
      { tr: "Bu film diğerinden daha heyecanlı.", en: "This movie is more exciting than the other one", extras: ["most"] },
      { tr: "Kalemini ödünç alabilir miyim?", en: "Can I borrow your pen", extras: ["borrowed"] },
      { tr: "Otobüs bu sabah çok kalabalıktı.", en: "The bus was very crowded this morning", extras: ["were"] },
      { tr: "Sağlıklı kalmak için erken uyumalısın.", en: "You should sleep early to stay healthy", extras: ["sleeping"] }
    ],
    B1: [
      { tr: "Üç yıldır İngilizce öğreniyorum.", en: "I have been learning English for three years", extras: ["since"] },
      { tr: "Yarın yağmur yağarsa evde kalacağız.", en: "If it rains tomorrow we will stay at home", extras: ["rained"] },
      { tr: "Bu kitap yirmi dile çevrildi.", en: "This book was translated into twenty languages", extras: ["translating"] },
      { tr: "Daha fazla zamanım olsaydı seyahat ederdim.", en: "If I had more time I would travel", extras: ["have"] },
      { tr: "Çocukken her yaz köyü ziyaret ederdim.", en: "I used to visit the village every summer", extras: ["using"] },
      { tr: "Çevreyi korumak hepimizin sorumluluğudur.", en: "Protecting the environment is our responsibility", extras: ["Protect"] }
    ],
    B2: [
      { tr: "Zorluklara rağmen projeyi zamanında bitirdik.", en: "Despite the difficulties we finished the project on time", extras: ["Although"] },
      { tr: "Daha erken çıksalardı treni kaçırmazlardı.", en: "If they had left earlier they would not have missed the train", extras: ["will"] },
      { tr: "Verileri yayınlamadan önce dikkatlice değerlendirmeliyiz.", en: "We must evaluate the data carefully before publishing", extras: ["evaluated"] },
      { tr: "Gerçekleri görüşlerden ayırt etmek önemlidir.", en: "It is important to distinguish facts from opinions", extras: ["distinguishing"] },
      { tr: "Sürdürülebilir enerji gelecek için kaçınılmazdır.", en: "Sustainable energy is inevitable for the future", extras: ["inevitably"] },
      { tr: "Sınav zordu; yine de yüksek bir not aldı.", en: "The exam was tough nevertheless she got a high score", extras: ["because"] }
    ]
  };

  // =========================================================
  // LISTENING EXERCISES (6 per level = 24 exercises)
  // =========================================================
  const LISTENING = {
    A1: [
      { audio: "Good morning! How are you today?", question: "Duyduğun cümlenin Türkçe anlamı hangisidir?", options: ["İyi akşamlar! Neredesin?", "Günaydın! Bugün nasılsın?", "İyi geceler! Yarın görüşürüz.", "Merhaba! Adın ne?"], answer: 1 },
      { audio: "My favorite subject at school is English.", question: "Konuşmacının okuldaki en sevdiği ders hangisi?", options: ["Matematik", "Tarih", "İngilizce", "Müzik"], answer: 2 },
      { audio: "I have breakfast with my family at eight o'clock.", question: "Konuşmacı saat kaçta kahvaltı yapıyor?", options: ["Saat 7'de", "Saat 8'de", "Saat 9'da", "Saat 10'da"], answer: 1 },
      { audio: "Please open your notebook and write the date.", question: "Öğretmen öğrencilerden ne yapmasını istiyor?", options: ["Pencereyi açmalarını", "Defterlerini açıp tarihi yazmalarını", "Tahtayı silmelerini", "Sessizce dışarı çıkmalarını"], answer: 1 },
      { audio: "The weather is sunny and warm today.", question: "Bugün hava nasıl?", options: ["Yağmurlu ve soğuk", "Karlı ve rüzgarlı", "Güneşli ve ılık", "Bulutlu ve serin"], answer: 2 },
      { audio: "Can you help me with my homework?", question: "Konuşmacı ne istiyor?", options: ["Ödevi için yardım istiyor", "Yeni bir kalem istiyor", "Saati soruyor", "Kütüphanenin yerini soruyor"], answer: 0 }
    ],
    A2: [
      { audio: "I missed the bus this morning, so I walked to school.", question: "Konuşmacı okula neden yürüyerek gitti?", options: ["Hava güzel olduğu için", "Otobüsü kaçırdığı için", "Bisikleti bozulduğu için", "Arkadaşıyla buluştuğu için"], answer: 1 },
      { audio: "We are going to visit the science museum next Friday.", question: "Bilim müzesine ne zaman gidecekler?", options: ["Dün", "Bu akşam", "Gelecek Cuma", "Geçen hafta"], answer: 2 },
      { audio: "Could you speak a little slower, please?", question: "Konuşmacı karşıdakinden ne rica ediyor?", options: ["Daha yüksek sesle konuşmasını", "Biraz daha yavaş konuşmasını", "Cümleyi yazmasını", "Telefonu kapatmasını"], answer: 1 },
      { audio: "This jacket looks great, but it is too expensive for me.", question: "Konuşmacı ceketi neden almıyor?", options: ["Rengini beğenmedi", "Bedeni küçük geldi", "Kendisi için çok pahalı", "Zaten aynısı var"], answer: 2 },
      { audio: "Don't forget to take your umbrella; the forecast says rain.", question: "Konuşmacı neyi unutmamanı söylüyor?", options: ["Anahtarını", "Şemsiyeni", "Güneş gözlüğünü", "Cüzdanını"], answer: 1 },
      { audio: "Daily practice is the fastest way to improve your vocabulary.", question: "Cümleye göre kelime dağarcığını geliştirmenin en hızlı yolu nedir?", options: ["Sadece film izlemek", "Günlük pratik yapmak", "Uzun kitaplar ezberlemek", "Haftada bir test çözmek"], answer: 1 }
    ],
    B1: [
      { audio: "Although I was tired after school, I still finished my daily English lesson.", question: "Konuşmacı okuldan sonra yorgun olmasına rağmen ne yaptı?", options: ["Hemen uyudu", "Günlük İngilizce dersini bitirdi", "Arkadaşlarıyla dışarı çıktı", "Dersi yarına erteledi"], answer: 1 },
      { audio: "Learning to manage your time effectively reduces exam stress.", question: "Zamanı etkili yönetmek neyi azaltır?", options: ["Uyku süresini", "Sınav stresini", "Ödev miktarını", "Okul saatlerini"], answer: 1 },
      { audio: "If we recycle more plastic, we can protect marine life.", question: "Daha fazla plastik geri dönüştürülürse ne korunabilir?", options: ["Orman yolları", "Deniz yaşamı", "Tarihi binalar", "Hava trafiği"], answer: 1 },
      { audio: "She has worked as a volunteer at the animal shelter since last summer.", question: "Geçen yazdan beri nerede gönüllü olarak çalışıyor?", options: ["Şehir kütüphanesinde", "Hayvan barınağında", "Bilim merkezinde", "Gençlik kampında"], answer: 1 },
      { audio: "Good communication requires listening as much as speaking.", question: "İyi iletişim konuşmak kadar ne gerektirir?", options: ["Hızlı yazmak", "Dinlemek", "Yüksek sesle konuşmak", "Not almak"], answer: 1 },
      { audio: "Before making a big decision, it helps to consider all options carefully.", question: "Büyük bir karar vermeden önce ne yapmak faydalıdır?", options: ["Acele etmek", "Tüm seçenekleri dikkatlice düşünmek", "Kararı ertelemek", "İlk fikri seçmek"], answer: 1 }
    ],
    B2: [
      { audio: "Despite the initial setbacks, the research team achieved a substantial breakthrough.", question: "Başlangıçtaki aksiliklere rağmen araştırma ekibi ne başardı?", options: ["Projeyi iptal etti", "Önemli bir atılım gerçekleştirdi", "Bütçeyi yarıya indirdi", "Ekibi değiştirdi"], answer: 1 },
      { audio: "To evaluate news critically, readers must distinguish verified facts from personal opinions.", question: "Haberleri eleştirel değerlendirmek için okurlar neyi ayırt etmelidir?", options: ["Başlıklarla görselleri", "Doğrulanmış gerçeklerle kişisel görüşleri", "Kısa metinlerle uzun metinleri", "Eski haberlerle yeni haberleri"], answer: 1 },
      { audio: "Had we invested in renewable infrastructure earlier, energy costs would be much lower today.", question: "Yenilenebilir altyapıya daha erken yatırım yapılsaydı bugün ne olurdu?", options: ["Enerji maliyetleri çok daha düşük olurdu", "Elektrik tüketimi artardı", "Yeni fabrikalar kapanırdı", "Ulaşım yavaşlardı"], answer: 0 },
      { audio: "Collaborating across different disciplines often leads to the most creative solutions.", question: "Farklı disiplinler arasında iş birliği yapmak genellikle neye yol açar?", options: ["Daha fazla gecikmeye", "En yaratıcı çözümlere", "Daha az iletişime", "Bütçe aşımına"], answer: 1 },
      { audio: "Resilient students treat challenging mistakes as valuable opportunities for growth.", question: "Dayanıklı öğrenciler zorlayıcı hataları nasıl görür?", options: ["Başarısızlık kanıtı olarak", "Gelişim için değerli fırsatlar olarak", "Kaçınılması gereken zaman kaybı olarak", "Başkalarının sorumluluğu olarak"], answer: 1 },
      { audio: "Nevertheless, experts warn that rapid automation will require continuous lifelong learning.", question: "Uzmanlar hızlı otomasyonun ne gerektireceği konusunda uyarıyor?", options: ["Daha kısa tatiller", "Sürekli yaşam boyu öğrenme", "Daha az teknoloji kullanımı", "Geleneksel sınavlar"], answer: 1 }
    ]
  };

  // =========================================================
  // MINI READING PASSAGES (2 per level, each with 2 questions)
  // =========================================================
  const READINGS = {
    A1: [
      {
        title: "A Day in Ali's Life",
        passage: "Ali is a ten-year-old student. He wakes up at seven o'clock every morning. After breakfast, he walks to school with his sister. His favorite lesson is English because he loves learning new words. In the afternoon, he plays football in the park and does his homework before dinner.",
        questions: [
          {
            q: "How does Ali go to school?",
            options: ["By bus", "By car", "He walks with his sister", "By bicycle"],
            answer: 2,
            explanation: "Metinde 'he walks to school with his sister' (kız kardeşiyle okula yürür) yazmaktadır."
          },
          {
            q: "Why does Ali like English?",
            options: ["Because it is short", "Because he loves learning new words", "Because there is no homework", "Because his friends play games"],
            answer: 1,
            explanation: "Metinde 'because he loves learning new words' ifadesi geçmektedir."
          }
        ]
      },
      {
        title: "My Cozy Weekend",
        passage: "On Saturdays, Zeynep visits her grandparents. Her grandmother makes delicious apple pie in the kitchen. On Sundays, Zeynep goes to the local library to borrow storybooks. She always reads for thirty minutes before going to sleep.",
        questions: [
          {
            q: "What does Zeynep do on Saturdays?",
            options: ["She goes to school", "She visits her grandparents", "She cleans her room", "She plays tennis"],
            answer: 1,
            explanation: "'On Saturdays, Zeynep visits her grandparents' cümlesi doğrudan cevabı verir."
          },
          {
            q: "Where does Zeynep borrow storybooks?",
            options: ["From the local library", "From the supermarket", "From her teacher", "From her cousin"],
            answer: 0,
            explanation: "Metinde 'goes to the local library to borrow storybooks' yazmaktadır."
          }
        ]
      }
    ],
    A2: [
      {
        title: "A Trip to Cappadocia",
        passage: "Last spring, my family and I traveled to Cappadocia for the weekend. We woke up before sunrise to watch hundreds of colorful hot-air balloons rise into the sky. It was the most breathtaking view I have ever seen. Later, we explored ancient underground cities and tried local pottery.",
        questions: [
          {
            q: "Why did they wake up before sunrise?",
            options: ["To catch an early train", "To watch hot-air balloons", "To buy souvenirs", "To climb a snowy mountain"],
            answer: 1,
            explanation: "'We woke up before sunrise to watch hundreds of colorful hot-air balloons' ifadesi bunu belirtir."
          },
          {
            q: "What did they explore later in the day?",
            options: ["Modern shopping malls", "A science museum", "Ancient underground cities", "A seaside castle"],
            answer: 2,
            explanation: "Metnin sonunda 'we explored ancient underground cities' denilmektedir."
          }
        ]
      },
      {
        title: "Building a Study Habit",
        passage: "Many students think they must study for three hours non-stop to learn a language. However, studying for just fifteen minutes every single day works much better. Short daily sessions help your brain remember vocabulary naturally and keep your motivation high.",
        questions: [
          {
            q: "According to the passage, what works better than studying three hours non-stop?",
            options: ["Studying once a month", "Studying fifteen minutes every day", "Only reading grammar books", "Memorizing a dictionary"],
            answer: 1,
            explanation: "Metin günde 15 dakika düzenli çalışmanın çok daha etkili olduğunu vurgular."
          },
          {
            q: "What is one benefit of short daily sessions?",
            options: ["They require no effort", "They keep motivation high", "They replace school exams", "They make books cheaper"],
            answer: 1,
            explanation: "'keep your motivation high' (motivasyonu yüksek tutar) açıkça belirtilmiştir."
          }
        ]
      }
    ],
    B1: [
      {
        title: "The Power of Curiosity",
        passage: "Curiosity is more than just asking questions; it is the engine behind scientific discovery and personal growth. When students feel genuinely curious about a topic, their brains release chemicals that improve memory. That is why connecting English lessons to topics you already enjoy—like music, gaming, or space—makes learning faster and far more enjoyable.",
        questions: [
          {
            q: "What happens in the brain when students are genuinely curious?",
            options: ["They get tired faster", "It releases chemicals that improve memory", "They forget older topics", "It slows down reading speed"],
            answer: 1,
            explanation: "Metinde 'their brains release chemicals that improve memory' belirtilmiştir."
          },
          {
            q: "How can learners make English study more enjoyable?",
            options: ["By connecting lessons to topics they already enjoy", "By avoiding difficult words", "By studying only late at night", "By translating word by word"],
            answer: 0,
            explanation: "Müzik, oyun veya uzay gibi sevilen konularla İngilizceyi bağdaştırmak önerilmektedir."
          }
        ]
      },
      {
        title: "Green Schools Initiative",
        passage: "Over the past decade, hundreds of high schools have launched sustainability clubs. Students organize recycling stations, plant trees in school yards, and measure how much electricity classrooms save each month. These projects show young people that small local actions can create meaningful environmental change.",
        questions: [
          {
            q: "Which activity is NOT mentioned as part of sustainability clubs?",
            options: ["Organizing recycling stations", "Planting trees", "Measuring electricity savings", "Building electric cars"],
            answer: 3,
            explanation: "Geri dönüşüm, ağaç dikme ve elektrik tasarrufu ölçümü geçer; elektrikli araba yapmak geçmez."
          },
          {
            q: "What lesson do these projects teach students?",
            options: ["Only governments can help nature", "Small local actions can create meaningful change", "Recycling is too expensive", "Trees grow best indoors"],
            answer: 1,
            explanation: "Son cümlede 'small local actions can create meaningful environmental change' vurgulanır."
          }
        ]
      }
    ],
    B2: [
      {
        title: "Spaced Repetition and Memory",
        passage: "Psychologists have long observed that humans rapidly forget newly acquired information unless it is revisited strategically. Spaced repetition—reviewing material at gradually increasing intervals—counters this forgetting curve effectively. Rather than cramming the night before an exam, learners who schedule brief, spaced reviews retain complex vocabulary and grammar for years.",
        questions: [
          {
            q: "What is spaced repetition?",
            options: ["Studying all night before a test", "Reviewing material at gradually increasing intervals", "Reading the same page ten times in a row", "Avoiding review after learning"],
            answer: 1,
            explanation: "Metin aralıklı tekrarı 'reviewing material at gradually increasing intervals' olarak tanımlar."
          },
          {
            q: "What is the main advantage over last-minute cramming?",
            options: ["It takes zero time", "It leads to long-term retention for years", "It eliminates the need for grammar", "It only works for young children"],
            answer: 1,
            explanation: "'retain complex vocabulary and grammar for years' ifadesi uzun vadeli kalıcılığı vurgular."
          }
        ]
      },
      {
        title: "Digital Literacy in the 21st Century",
        passage: "Access to vast online archives has transformed how students conduct research. Nevertheless, abundance of information does not automatically guarantee accuracy. Developing strong digital literacy—evaluating sources, cross-checking claims, and recognizing bias—has become an indispensable academic skill for both high school and university students.",
        questions: [
          {
            q: "What caution does the author highlight about online information?",
            options: ["There is not enough information online", "Abundance of information does not guarantee accuracy", "Libraries are completely obsolete", "Online articles are always shorter"],
            answer: 1,
            explanation: "'abundance of information does not automatically guarantee accuracy' doğrudan uyarıyı verir."
          },
          {
            q: "According to the text, what does digital literacy involve?",
            options: ["Memorizing website URLs", "Evaluating sources and recognizing bias", "Typing faster than average", "Sharing articles without reading them"],
            answer: 1,
            explanation: "Kaynak değerlendirme, iddiaları çapraz kontrol etme ve önyargıyı fark etme sayılmaktadır."
          }
        ]
      }
    ]
  };

  // Helper: deterministic daily rotation based on YYYY-MM-DD seed
  function hashDate(dateStr) {
    let h = 0;
    for (let i = 0; i < dateStr.length; i++) {
      h = (h * 31 + dateStr.charCodeAt(i)) >>> 0;
    }
    return h;
  }

  function pickSlice(arr, count, seed) {
    if (!arr || !arr.length) return [];
    const result = [];
    const start = seed % arr.length;
    for (let i = 0; i < Math.min(count, arr.length); i++) {
      result.push(arr[(start + i) % arr.length]);
    }
    return result;
  }

  function evaluatePlacement(correctCount, totalWeightedScore, gradeId) {
    // Max weighted score is 1*3 + 2*3 + 3*2 + 4*2 = 3 + 6 + 6 + 8 = 23
    let level = "A1";
    if (totalWeightedScore >= 18) level = "B2";
    else if (totalWeightedScore >= 12) level = "B1";
    else if (totalWeightedScore >= 6) level = "A2";
    else level = "A1";

    // Keep İlkokul gently capped at B1 max unless exceptional
    if (gradeId === "ilkokul" && level === "B2" && correctCount < 9) {
      level = "B1";
    }
    return level;
  }

  function getDailyPlan(level, gradeId, dateStr) {
    const seed = hashDate(dateStr + "_" + level);
    const gradeInfo = GRADES[gradeId] || GRADES.lise_9_10;
    const lvlInfo = LEVELS[level] || LEVELS.A1;

    return [
      {
        id: "daily_vocab",
        type: "vocab",
        icon: "🃏",
        title: "Günün Kelime Kartları",
        desc: `${lvlInfo.code} düzeyinde 5 yeni kelimeyi dinle, öğren ve eşleştir.`,
        xp: 20,
        duration: "3 dk",
        level,
        seed: seed + 1
      },
      {
        id: "daily_grammar",
        type: "grammar",
        icon: "✍️",
        title: "Dilbilgisi & Boşluk Doldurma",
        desc: `${gradeInfo.shortLabel} hedefine uygun 5 seçilmiş dilbilgisi sorusu.`,
        xp: 25,
        duration: "4 dk",
        level,
        seed: seed + 2
      },
      {
        id: "daily_sentence",
        type: "sentence",
        icon: "🧩",
        title: "Cümle Kurma Atölyesi",
        desc: `Türkçe cümleleri doğru İngilizce sırayla oluştur (4 cümle).`,
        xp: 25,
        duration: "4 dk",
        level,
        seed: seed + 3
      },
      {
        id: "daily_listening",
        type: "listening",
        icon: "🎧",
        title: "Dinleme & Anlama Pratiği",
        desc: `İngilizce telaffuzları dinleyerek doğru anlamı yakala (4 soru).`,
        xp: 20,
        duration: "3 dk",
        level,
        seed: seed + 4
      },
      {
        id: "daily_reading",
        type: "reading",
        icon: "📖",
        title: "Günün Okuma Parçası",
        desc: `${lvlInfo.code} seviyesinde kısa metni oku ve soruları yanıtla.`,
        xp: 30,
        duration: "5 dk",
        level,
        seed: seed + 5
      }
    ];
  }

  function getWordOfTheDay(level, dateStr) {
    const list = VOCAB[level] || VOCAB.A1;
    const seed = hashDate("wotd_" + dateStr + "_" + level);
    return list[seed % list.length];
  }

  return {
    GRADES,
    LEVELS,
    PLACEMENT_TEST,
    VOCAB,
    GRAMMAR,
    SENTENCES,
    LISTENING,
    READINGS,
    pickSlice,
    hashDate,
    evaluatePlacement,
    getDailyPlan,
    getWordOfTheDay
  };
})();
