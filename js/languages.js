/* =========================================================
   LingoStep — Multi-Language Curriculum Engine (EN, DE, ES, FR, JA)
   ========================================================= */

window.LingoLanguages = (function () {
  const C = window.LingoCurriculum;

  const LANGUAGES = {
    en: {
      id: "en",
      name: "İngilizce",
      nativeName: "English",
      flag: "🇬🇧",
      speechLang: "en-US",
      desc: "Küresel iletişim, okul ve YDT sınavları"
    },
    de: {
      id: "de",
      name: "Almanca",
      nativeName: "Deutsch",
      flag: "🇩🇪",
      speechLang: "de-DE",
      desc: "Lise ikinci yabancı dil ve Avrupa eğitimi"
    },
    es: {
      id: "es",
      name: "İspanyolca",
      nativeName: "Español",
      flag: "🇪🇸",
      speechLang: "es-ES",
      desc: "Dünyada en çok konuşulan dillerden biri"
    },
    fr: {
      id: "fr",
      name: "Fransızca",
      nativeName: "Français",
      flag: "🇫🇷",
      speechLang: "fr-FR",
      desc: "Kültür, diplomasi ve ikinci yabancı dil"
    },
    ja: {
      id: "ja",
      name: "Japonca",
      nativeName: "日本語",
      flag: "🇯🇵",
      speechLang: "ja-JP",
      desc: "Romaji + Kana desteğiyle keyifli başlangıç"
    }
  };

  const LANGUAGE_ORDER = ["en", "de", "es", "fr", "ja"];

  // =========================================================
  // GERMAN (DE) CURRICULUM
  // =========================================================
  const DE_DATA = {
    PLACEMENT: [
      { id: "de_pt1", level: "A1", weight: 1, category: "Almanca Temel (A1)", question: "Ich ___ fünfzehn Jahre alt.", options: ["bist", "bin", "sind", "ist"], answer: 1 },
      { id: "de_pt2", level: "A1", weight: 1, category: "Kelime Bilgisi (A1)", question: "\"Schule\" kelimesinin Türkçe anlamı nedir?", options: ["Hastane", "Okul", "Ev", "Kütüphane"], answer: 1 },
      { id: "de_pt3", level: "A2", weight: 2, category: "Geçmiş Zaman (A2)", question: "Gestern ___ wir ins Kino gegangen.", options: ["haben", "sind", "werden", "hatten"], answer: 1 },
      { id: "de_pt4", level: "A2", weight: 2, category: "Modal Fiiller (A2)", question: "Ich ___ morgen sehr früh aufstehen.", options: ["muss", "musst", "müssen", "gemusst"], answer: 0 },
      { id: "de_pt5", level: "B1", weight: 3, category: "Yan Cümle (B1)", question: "Ich lerne Deutsch, ___ ich in Berlin studieren möchte.", options: ["aber", "weil", "denn", "oder"], answer: 1 },
      { id: "de_pt6", level: "B1", weight: 3, category: "Bağlaçlar (B1)", question: "___ es regnet, gehen wir spazieren.", options: ["Obwohl", "Weil", "Deshalb", "Trotz"], answer: 0 },
      { id: "de_pt7", level: "B2", weight: 4, category: "Edat & İsim (B2)", question: "___ des starken Regens fand das Fußballspiel statt.", options: ["Obwohl", "Trotz", "Während", "Damit"], answer: 1 },
      { id: "de_pt8", level: "B2", weight: 4, category: "Edilgen Çatı (B2)", question: "Dieses Buch ___ vor hundert Jahren geschrieben.", options: ["hat", "ist", "wurde", "wird"], answer: 2 }
    ],
    VOCAB: {
      A1: [
        { word: "der Freund", pos: "isim", phonetic: "/frɔʏnt/", tr: "Arkadaş (erkek)", enEx: "Mein bester Freund heißt Lukas.", trEx: "En iyi arkadaşımın adı Lukas." },
        { word: "die Schule", pos: "isim", phonetic: "/ˈʃuːlə/", tr: "Okul", enEx: "Ich gehe jeden Tag zur Schule.", trEx: "Her gün okula giderim." },
        { word: "das Buch", pos: "isim", phonetic: "/buːx/", tr: "Kitap", enEx: "Ich lese ein interessantes Buch.", trEx: "İlginç bir kitap okuyorum." },
        { word: "lernen", pos: "fiil", phonetic: "/ˈlɛrnən/", tr: "Öğrenmek", enEx: "Wir lernen zusammen Deutsch.", trEx: "Birlikte Almanca öğreniyoruz." },
        { word: "der Morgen", pos: "isim", phonetic: "/ˈmɔrɡn̩/", tr: "Sabah", enEx: "Guten Morgen! Wie geht es dir?", trEx: "Günaydın! Nasılsın?" },
        { word: "das Wasser", pos: "isim", phonetic: "/ˈvasɐ/", tr: "Su", enEx: "Ich trinke gern kaltes Wasser.", trEx: "Soğuk su içmeyi severim." },
        { word: "immer", pos: "zarf", phonetic: "/ˈɪmɐ/", tr: "Her zaman", enEx: "Sie macht immer ihre Hausaufgaben.", trEx: "O her zaman ödevlerini yapar." },
        { word: "glücklich", pos: "sıfat", phonetic: "/ˈɡlʏklɪç/", tr: "Mutlu", enEx: "Heute bin ich sehr glücklich.", trEx: "Bugün çok mutluyum." }
      ],
      A2: [
        { word: "die Reise", pos: "isim", phonetic: "/ˈraɪ̯zə/", tr: "Yolculuk", enEx: "Unsere Reise nach München war toll.", trEx: "Münih yolculuğumuz harikaydı." },
        { word: "entscheiden", pos: "fiil", phonetic: "/ɛntˈʃaɪ̯dn̩/", tr: "Karar vermek", enEx: "Wir müssen schnell entscheiden.", trEx: "Hızlı karar vermeliyiz." },
        { word: "gesund", pos: "sıfat", phonetic: "/ɡəˈzʊnt/", tr: "Sağlıklı", enEx: "Frisches Obst hält uns gesund.", trEx: "Taze meyve bizi sağlıklı tutar." },
        { word: "vorbereiten", pos: "fiil", phonetic: "/ˈfoːɐ̯bəˌraɪ̯tn̩/", tr: "Hazırlamak", enEx: "Er bereitet sich auf die Prüfung vor.", trEx: "Sınava hazırlanıyor." },
        { word: "der Nachbar", pos: "isim", phonetic: "/ˈnaxbaːɐ̯/", tr: "Komşu", enEx: "Unser Nachbar ist sehr hilfsbereit.", trEx: "Komşumuz çok yardımseverdir." },
        { word: "teuer", pos: "sıfat", phonetic: "/ˈtɔʏ̯ɐ/", tr: "Pahalı", enEx: "Diese Jacke ist mir leider zu teuer.", trEx: "Bu ceket maalesef benim için fazla pahalı." },
        { word: "erinnern", pos: "fiil", phonetic: "/ɛɐ̯ˈʔɪnɐn/", tr: "Hatırlamak", enEx: "Ich erinnere mich gut an diesen Tag.", trEx: "O günü çok iyi hatırlıyorum." },
        { word: "der Termin", pos: "isim", phonetic: "/tɛrˈmiːn/", tr: "Randevu", enEx: "Am Montag habe ich einen Arzttermin.", trEx: "Pazartesi günü doktor randevum var." }
      ],
      B1: [
        { word: "erreichen", pos: "fiil", phonetic: "/ɛɐ̯ˈraɪ̯çn̩/", tr: "Başarmak, ulaşmak", enEx: "Mit Fleiß kannst du dein Ziel erreichen.", trEx: "Çalışkanlıkla hedefine ulaşabilirsin." },
        { word: "die Umwelt", pos: "isim", phonetic: "/ˈʊmvɛlt/", tr: "Çevre", enEx: "Wir sollten unsere Umwelt schützen.", trEx: "Çevremizi korumalıyız." },
        { word: "die Erfahrung", pos: "isim", phonetic: "/ɛɐ̯ˈfaːrʊŋ/", tr: "Deneyim, tecrübe", enEx: "Das Praktikum war eine wichtige Erfahrung.", trEx: "Staj önemli bir deneyimdi." },
        { word: "zuverlässig", pos: "sıfat", phonetic: "/ˈtsuːfɛɐ̯ˌlɛsɪç/", tr: "Güvenilir", enEx: "Sie ist eine sehr zuverlässige Freundin.", trEx: "O çok güvenilir bir arkadaştır." },
        { word: "vermeiden", pos: "fiil", phonetic: "/fɛɐ̯ˈmaɪ̯dn̩/", tr: "Kaçınmak", enEx: "Man sollte unnötige Fehler vermeiden.", trEx: "Gereksiz hatalardan kaçınmak gerekir." },
        { word: "die Lösung", pos: "isim", phonetic: "/ˈløːzʊŋ/", tr: "Çözüm", enEx: "Gemeinsam finden wir eine gute Lösung.", trEx: "Birlikte iyi bir çözüm buluruz." },
        { word: "unabhängig", pos: "sıfat", phonetic: "/ˈʊnʔapˌhɛŋɪç/", tr: "Bağımsız", enEx: "Er möchte finanziell unabhängig sein.", trEx: "Maddi olarak bağımsız olmak istiyor." },
        { word: "überzeugen", pos: "fiil", phonetic: "/yːbɐˈtsɔʏ̯ɡn̩/", tr: "İkna etmek", enEx: "Ihre Argumente haben mich überzeugt.", trEx: "Argümanları beni ikna etti." }
      ],
      B2: [
        { word: "unvermeidlich", pos: "sıfat", phonetic: "/ʊnfɛɐ̯ˈmaɪ̯tlɪç/", tr: "Kaçınılmaz", enEx: "Technologischer Wandel ist unvermeidlich.", trEx: "Teknolojik değişim kaçınılmazdır." },
        { word: "nachhaltig", pos: "sıfat", phonetic: "/ˈnaːxhaltɪç/", tr: "Sürdürülebilir", enEx: "Solarenergie ist eine nachhaltige Quelle.", trEx: "Güneş enerjisi sürdürülebilir bir kaynaktır." },
        { word: "bewerten", pos: "fiil", phonetic: "/bəˈveːɐ̯tn̩/", tr: "Değerlendirmek", enEx: "Wissenschaftler bewerten die neuen Daten.", trEx: "Bilim insanları yeni verileri değerlendiriyor." },
        { word: "unterscheiden", pos: "fiil", phonetic: "/ʊntɐˈʃaɪ̯dn̩/", tr: "Ayırt etmek", enEx: "Man muss Fakten von Meinungen unterscheiden.", trEx: "Gerçekleri görüşlerden ayırt etmek gerekir." },
        { word: "bedeutend", pos: "sıfat", phonetic: "/bəˈdɔʏ̯tn̩t/", tr: "Önemli, kayda değer", enEx: "Das war ein bedeutender Fortschritt.", trEx: "Bu kayda değer bir ilerlemeydi." },
        { word: "dennoch", pos: "zarf", phonetic: "/ˈdɛnɔx/", tr: "Yine de, buna rağmen", enEx: "Es war schwer; dennoch hat sie gewonnen.", trEx: "Zordu; yine de kazandı." },
        { word: "zusammenarbeiten", pos: "fiil", phonetic: "/tsuˈzamənˌʔarbaɪ̯tn̩/", tr: "İş birliği yapmak", enEx: "Beide Teams arbeiten eng zusammen.", trEx: "İki ekip yakından iş birliği yapıyor." },
        { word: "die Perspektive", pos: "isim", phonetic: "/pɛrspɛkˈtiːvə/", tr: "Bakış açısı", enEx: "Reisen erweitert die eigene Perspektive.", trEx: "Seyahat etmek kişinin bakış açısını genişletir." }
      ]
    },
    GRAMMAR: {
      A1: [
        { q: "Du ___ sehr gut Deutsch!", options: ["spreche", "sprichst", "sprecht", "sprechen"], answer: 1, explanation: "'Du' (sen) öznesinde 'sprechen' fiili düzensizleşerek 'sprichst' olur." },
        { q: "Das ist ___ Apfel.", options: ["eine", "ein", "einen", "einem"], answer: 1, explanation: "'der Apfel' eril (maskulin) olduğundan yalın halde (Nominativ) 'ein' alır." },
        { q: "Wir ___ heute Fußball.", options: ["spiele", "spielst", "spielen", "spielt"], answer: 2, explanation: "Çoğul 'wir' (biz) öznesi ile fiil mastar eki '-en' alır: spielen." },
        { q: "Hast du ___ Bruder?", options: ["ein", "eine", "einen", "einer"], answer: 2, explanation: "'haben' fiili Akkusativ (-i hali) ister; 'der Bruder' Akkusativ'de 'einen' olur." },
        { q: "Woher ___ ihr?", options: ["kommst", "kommt", "kommen", "komme"], answer: 1, explanation: "'ihr' (siz) öznesi ile fiil '-t' eki alır: kommt." }
      ],
      A2: [
        { q: "Gestern ___ ich lange geschlafen.", options: ["bin", "habe", "hat", "wurde"], answer: 1, explanation: "'schlafen' (uyumak) fiili Perfekt geçmiş zamanını 'haben' yardımcı fiiliyle kurar." },
        { q: "Mein Fahrrad ist ___ als dein Fahrrad.", options: ["schnell", "schneller", "am schnellsten", "mehr schnell"], answer: 1, explanation: "Karşılaştırma (Komparativ) '-er' eki ve 'als' ile kurulur: schneller als." },
        { q: "Ich ___ morgen meine Großeltern besuchen.", options: ["werde", "wirst", "werdet", "bin"], answer: 0, explanation: "Gelecek zaman (Futur I) 'ich' öznesinde 'werde + mastar' ile yapılır." },
        { q: "Die Katze schläft ___ dem Sofa.", options: ["in", "auf", "zu", "nach"], answer: 1, explanation: "Üzerinde konum belirtirken (Dativ ile) 'auf dem Sofa' kullanılır." },
        { q: "Kannst du mir bitte ___?", options: ["helfen", "hilfst", "geholfen", "hilft"], answer: 0, explanation: "Modal fiilden (kannst) sonra cümle sonundaki ana fiil mastar (helfen) kalır." }
      ],
      B1: [
        { q: "Er bleibt zu Hause, ___ er krank ist.", options: ["denn", "weil", "aber", "und"], answer: 1, explanation: "Fiili cümle sonuna ('ist') gönderen neden bağlacı 'weil'dir." },
        { q: "Wenn ich mehr Zeit hätte, ___ ich viel reisen.", options: ["werde", "würde", "will", "kann"], answer: 1, explanation: "Konjunktiv II (hayali durum) yapısında 'würde + mastar' kullanılır." },
        { q: "Das ist der Lehrer, ___ uns Mathematik unterrichtet.", options: ["die", "das", "der", "den"], answer: 2, explanation: "'der Lehrer' eril ve özne konumunda olduğu için ilgi zamiri 'der'dir." },
        { q: "Seit zwei Jahren ___ sie in Hamburg.", options: ["wohnt", "wohnte", "hat gewohnt", "wird wohnen"], answer: 0, explanation: "Geçmişte başlayıp hala süren eylemler için Almancada 'seit + Präsens (wohnt)' kullanılır." },
        { q: "Ich freue mich ___ die Sommerferien.", options: ["über", "auf", "an", "mit"], answer: 1, explanation: "Gelecekteki bir şeye sevinmek 'sich freuen auf + Akkusativ' kalıbıyla ifade edilir." }
      ],
      B2: [
        { q: "___ seiner Müdigkeit lernte er weiter.", options: ["Obwohl", "Trotz", "Weil", "Während"], answer: 1, explanation: "'Trotz' edatı Genitiv isim grubu ('seiner Müdigkeit') alır; 'Obwohl' tam cümle ister." },
        { q: "Je mehr man liest, ___ besser schreibt man.", options: ["so", "desto", "als", "wie"], answer: 1, explanation: "'Je ... desto ...' (ne kadar ... o kadar ...) ikili karşılaştırma kalıbıdır." },
        { q: "Das Projekt ___ rechtzeitig abgeschlossen werden.", options: ["hat", "kann", "ist", "wurden"], answer: 1, explanation: "Modal fiilli edilgen yapı: 'kann + Partizip II + werden'." },
        { q: "Sie tat so, als ___ sie nichts gehört.", options: ["hat", "hätte", "hatte", "haben"], answer: 1, explanation: "'als ob / als' ile gerçek dışı benzetmelerde Konjunktiv II ('hätte') kullanılır." },
        { q: "Anstatt fernzusehen, ___ wir Vokabeln wiederholen.", options: ["sollten", "sollen wir", "müsste", "habt"], answer: 0, explanation: "'wir' öznesiyle öneri bildiren Konjunktiv II biçimi 'sollten'dir." }
      ]
    },
    SENTENCES: {
      A1: [
        { tr: "Ben her gün Almanca öğreniyorum.", en: "Ich lerne jeden Tag Deutsch", extras: ["lernst"] },
        { tr: "Benim adım Deniz.", en: "Mein Name ist Deniz", extras: ["sind"] },
        { tr: "Biz okula gidiyoruz.", en: "Wir gehen zur Schule", extras: ["geht"] },
        { tr: "Bu kitap çok ilginç.", en: "Dieses Buch ist sehr interessant", extras: ["sind"] }
      ],
      A2: [
        { tr: "Dün sinemaya gittik.", en: "Wir sind gestern ins Kino gegangen", extras: ["haben"] },
        { tr: "Yarın sınava hazırlanacağım.", en: "Ich werde mich morgen auf die Prüfung vorbereiten", extras: ["wirst"] },
        { tr: "Bu ceket çok pahalı.", en: "Diese Jacke ist zu teuer", extras: ["teurer"] },
        { tr: "Bana yardım edebilir misin?", en: "Kannst du mir helfen", extras: ["hilfst"] }
      ],
      B1: [
        { tr: "Eve gidiyorum çünkü yorgunum.", en: "Ich gehe nach Hause weil ich müde bin", extras: ["denn"] },
        { tr: "Çevremizi korumalıyız.", en: "Wir sollten unsere Umwelt schützen", extras: ["schützt"] },
        { tr: "Daha fazla zamanım olsaydı seyahat ederdim.", en: "Wenn ich mehr Zeit hätte würde ich reisen", extras: ["werde"] },
        { tr: "İki yıldır Berlin'de yaşıyor.", en: "Sie wohnt seit zwei Jahren in Berlin", extras: ["vor"] }
      ],
      B2: [
        { tr: "Yağmura rağmen yürüyüşe çıktık.", en: "Trotz des Regens gingen wir spazieren", extras: ["Obwohl"] },
        { tr: "Ne kadar çok pratik yaparsan o kadar hızlı öğrenirsin.", en: "Je mehr du übst desto schneller lernst du", extras: ["als"] },
        { tr: "Gerçekleri görüşlerden ayırt etmeliyiz.", en: "Wir müssen Fakten von Meinungen unterscheiden", extras: ["unterschieden"] },
        { tr: "Zordu ama yine de başardık.", en: "Es war schwer dennoch haben wir es geschafft", extras: ["weil"] }
      ]
    },
    LISTENING: {
      A1: [
        { audio: "Guten Morgen! Ich heiße Anna und komme aus Berlin.", question: "Anna nereden geliyor?", options: ["Münih", "Berlin", "Viyana", "Zürih"], answer: 1 },
        { audio: "Mein Lieblingsfach in der Schule ist Mathematik.", question: "Okuldaki en sevdiği ders hangisi?", options: ["Tarih", "İngilizce", "Matematik", "Müzik"], answer: 2 },
        { audio: "Ich trinke jeden Morgen ein Glas Wasser.", question: "Her sabah ne içiyor?", options: ["Süt", "Çay", "Bir bardak su", "Kahve"], answer: 2 },
        { audio: "Heute ist das Wetter sonnig und warm.", question: "Bugün hava nasıl?", options: ["Yağmurlu", "Güneşli ve ılık", "Karlı", "Rüzgarlı"], answer: 1 }
      ],
      A2: [
        { audio: "Gestern habe ich den Zug verpasst, deshalb kam ich spät.", question: "Neden geç geldi?", options: ["Uyumuş kaldı", "Treni kaçırdı", "Hastaydı", "Yolu unuttu"], answer: 1 },
        { audio: "Am Wochenende fahren wir mit der Familie nach Köln.", question: "Hafta sonu nereye gidiyorlar?", options: ["Köln'e", "Hamburg'a", "Frankfurt'a", "Stuttgart'a"], answer: 0 },
        { audio: "Könnten Sie bitte etwas langsamer sprechen?", question: "Konuşmacı ne rica ediyor?", options: ["Daha yüksek sesle konuşmayı", "Biraz daha yavaş konuşmayı", "Tekrar yazmayı", "Kapıyı kapatmayı"], answer: 1 },
        { audio: "Frisches Gemüse und Sport halten den Körper gesund.", question: "Vücudu sağlıklı tutan nedir?", options: ["Taze sebze ve spor", "Sadece uyku", "Şekerli içecekler", "Televizyon"], answer: 0 }
      ],
      B1: [
        { audio: "Obwohl ich nach der Schule müde war, habe ich meine Vokabeln gelernt.", question: "Okuldan sonra yorgun olmasına rağmen ne yaptı?", options: ["Hemen uyudu", "Kelimelerini çalıştı", "Dışarı çıktı", "Oyun oynadı"], answer: 1 },
        { audio: "Seit drei Jahren spielt mein Bruder Klavier in einer Band.", question: "Erkek kardeşi üç yıldır ne yapıyor?", options: ["Futbol oynuyor", "Bir grupta piyano çalıyor", "Resim çiziyor", "Yüzme dersleri veriyor"], answer: 1 },
        { audio: "Wir müssen eine kreative Lösung für dieses Problem finden.", question: "Ne bulmaları gerekiyor?", options: ["Yeni bir okul", "Yaratıcı bir çözüm", "Daha uzun tatil", "Ucuz bir bilet"], answer: 1 },
        { audio: "Recycling hilft dabei, unsere Umwelt sauber zu halten.", question: "Geri dönüşüm neye yardımcı olur?", options: ["Çevreyi temiz tutmaya", "Trafiği hızlandırmaya", "Dersleri kısaltmaya", "İnterneti hızlandırmaya"], answer: 0 }
      ],
      B2: [
        { audio: "Trotz anfänglicher Schwierigkeiten erreichte das Team ein bedeutendes Ergebnis.", question: "Başlangıçtaki zorluklara rağmen ekip ne elde etti?", options: ["Projeyi durdurdu", "Önemli bir sonuç", "Küçük bir ceza", "Yeni bir tatil"], answer: 1 },
        { audio: "Es ist entscheidend, überprüfte Fakten von persönlichen Meinungen zu unterscheiden.", question: "Neyi ayırt etmek kritik önem taşır?", options: ["Kısa ve uzun metinleri", "Doğrulanmış gerçeklerle kişisel görüşleri", "Renkli ve siyah-beyaz fotoğrafları", "Eski ve yeni kitapları"], answer: 1 },
        { audio: "Durch regelmäßige Wiederholung bleibt das Wissen langfristig im Gedächtnis.", question: "Bilginin uzun süre hafızada kalmasını ne sağlar?", options: ["Düzenli tekrar", "Sadece sınav gecesi çalışmak", "Hiç not almamak", "Çok hızlı okumak"], answer: 0 },
        { audio: "Dennoch erfordert die digitale Welt kontinuierliches Lernen.", question: "Dijital dünya ne gerektiriyor?", options: ["Daha az okuma", "Sürekli öğrenme", "Teknolojiyi bırakma", "Sadece kağıt defterler"], answer: 1 }
      ]
    },
    READINGS: {
      A1: [{
        title: "Ein Tag mit Lukas",
        passage: "Lukas ist vierzehn Jahre alt und wohnt in Dresden. Er steht um sieben Uhr auf und trinkt Tee zum Frühstück. Um acht Uhr geht er zu Fuß zur Schule. Sein Lieblingsfach ist Informatik, weil er gern programmiert.",
        questions: [
          { q: "Wie geht Lukas zur Schule?", options: ["Mit dem Bus", "Zu Fuß", "Mit dem Auto", "Mit dem Zug"], answer: 1, explanation: "Metinde 'geht er zu Fuß zur Schule' (okula yürüyerek gider) yazıyor." },
          { q: "Warum mag er Informatik?", options: ["Weil es kurz ist", "Weil er gern programmiert", "Weil es keine Hausaufgaben gibt", "Weil sein Freund dort ist"], answer: 1, explanation: "'weil er gern programmiert' (çünkü programlamayı seviyor) belirtilmiştir." }
        ]
      }],
      A2: [{
        title: "Jeden Tag ein bisschen lernen",
        passage: "Viele Schüler denken, man muss am Wochenende drei Stunden lernen. Doch fünfzehn Minuten jeden Tag wirken viel besser. Kurze Lerneinheiten stärken das Gedächtnis und halten die Motivation hoch.",
        questions: [
          { q: "Was wirkt laut dem Text besser als drei Stunden am Wochenende?", options: ["Gar nicht lernen", "Jeden Tag fünfzehn Minuten lernen", "Einmal im Monat lesen", "Nur Filme schauen"], answer: 1, explanation: "Her gün 15 dakika çalışmanın çok daha etkili olduğu vurgulanıyor." },
          { q: "Was stärken kurze Lerneinheiten?", options: ["Das Gedächtnis", "Nur die Muskeln", "Den Schlaf", "Die Müdigkeit"], answer: 0, explanation: "'stärken das Gedächtnis' (hafızayı güçlendirir) ifadesi geçiyor." }
        ]
      }],
      B1: [{
        title: "Neugier als Motor des Lernens",
        passage: "Wenn wir neugierig sind, lernt unser Gehirn viel schneller. Deshalb lohnt es sich, die deutsche Sprache mit eigenen Hobbys wie Musik, Sport oder Technik zu verbinden.",
        questions: [
          { q: "Wann lernt das Gehirn schneller?", options: ["Wenn wir müde sind", "Wenn wir neugierig sind", "Wenn wir alles auswendig lernen", "Wenn wir zu spät schlafen"], answer: 1, explanation: "Metnin ilk cümlesinde meraklı olduğumuzda beynin daha hızlı öğrendiği yazıyor." },
          { q: "Womit sollte man Deutsch verbinden?", options: ["Mit eigenen Hobbys", "Mit Stress", "Mit langen Pausen", "Nur mit Grammatiktabellen"], answer: 0, explanation: "Müzik, spor veya teknoloji gibi kendi hobilerimizle bağdaştırmak öneriliyor." }
        ]
      }],
      B2: [{
        title: "Nachhaltige Lerngewohnheiten",
        passage: "Forschungen zeigen, dass verteiltes Lernen über mehrere Wochen deutlich effektiver ist als kurzfristiges Pauken vor Prüfungen. Wer regelmäßig kleine Schritte macht, baut dauerhaftes Sprachwissen auf.",
        questions: [
          { q: "Was ist effektiver als kurzfristiges Pauken?", options: ["Verteiltes Lernen über mehrere Wochen", "Nur eine Nacht lernen", "Nie wiederholen", "Alles übersetzen"], answer: 0, explanation: "Birkaç haftaya yayılan aralıklı öğrenmenin çok daha etkili olduğu belirtiliyor." },
          { q: "Was erreicht man durch regelmäßige kleine Schritte?", options: ["Vergesslichkeit", "Dauerhaftes Sprachwissen", "Weniger Interesse", "Kürzere Pausen"], answer: 1, explanation: "Son cümlede 'dauerhaftes Sprachwissen' (kalıcı dil bilgisi) vurgulanır." }
        ]
      }]
    }
  };

  // =========================================================
  // SPANISH (ES) CURRICULUM
  // =========================================================
  const ES_DATA = {
    PLACEMENT: [
      { id: "es_pt1", level: "A1", weight: 1, category: "İspanyolca Temel (A1)", question: "Yo ___ estudiante de secundaria.", options: ["eres", "soy", "es", "somos"], answer: 1 },
      { id: "es_pt2", level: "A1", weight: 1, category: "Kelime Bilgisi (A1)", question: "\"Biblioteca\" kelimesinin Türkçe anlamı nedir?", options: ["Okul", "Kütüphane", "Park", "Ev"], answer: 1 },
      { id: "es_pt3", level: "A2", weight: 2, category: "Geçmiş Zaman (A2)", question: "Ayer nosotros ___ una película muy divertida.", options: ["vemos", "vimos", "veremos", "veíamos"], answer: 1 },
      { id: "es_pt4", level: "A2", weight: 2, category: "Ser / Estar (A2)", question: "Madrid ___ en el centro de España.", options: ["es", "está", "son", "están"], answer: 1 },
      { id: "es_pt5", level: "B1", weight: 3, category: "Koşul & İstek (B1)", question: "Espero que ___ un buen viaje mañana.", options: ["tienes", "tengas", "tendrás", "tuviste"], answer: 1 },
      { id: "es_pt6", level: "B1", weight: 3, category: "Edatlar (B1)", question: "Estudio español ___ mejorar mi futuro profesional.", options: ["por", "para", "sin", "sobre"], answer: 1 },
      { id: "es_pt7", level: "B2", weight: 4, category: "Bağlaçlar (B2)", question: "___ llovía mucho, salimos a correr por el parque.", options: ["Aunque", "Sin embargo", "Por lo tanto", "Porque"], answer: 0 },
      { id: "es_pt8", level: "B2", weight: 4, category: "Subjuntivo Imperfecto (B2)", question: "Si ___ más tiempo libre, aprendería a tocar la guitarra.", options: ["tengo", "tuviera", "tendré", "tenía"], answer: 1 }
    ],
    VOCAB: {
      A1: [
        { word: "amigo", pos: "isim", phonetic: "/aˈmi.ɣo/", tr: "Arkadaş", enEx: "Mi mejor amigo vive cerca.", trEx: "En iyi arkadaşım yakında yaşıyor." },
        { word: "mañana", pos: "isim", phonetic: "/maˈɲa.na/", tr: "Sabah / Yarın", enEx: "Estudio cada mañana.", trEx: "Her sabah ders çalışırım." },
        { word: "escuela", pos: "isim", phonetic: "/esˈkwe.la/", tr: "Okul", enEx: "Nuestra escuela es muy grande.", trEx: "Okulumuz çok büyüktür." },
        { word: "libro", pos: "isim", phonetic: "/ˈli.βɾo/", tr: "Kitap", enEx: "Leo un libro interesante.", trEx: "İlginç bir kitap okuyorum." },
        { word: "agua", pos: "isim", phonetic: "/ˈa.ɣwa/", tr: "Su", enEx: "Bebo mucha agua cada día.", trEx: "Her gün bol su içerim." },
        { word: "siempre", pos: "zarf", phonetic: "/ˈsjem.pɾe/", tr: "Her zaman", enEx: "Ella siempre llega puntual.", trEx: "O her zaman vaktinde gelir." },
        { word: "feliz", pos: "sıfat", phonetic: "/feˈlis/", tr: "Mutlu", enEx: "Estoy muy feliz hoy.", trEx: "Bugün çok mutluyum." },
        { word: "escuchar", pos: "fiil", phonetic: "/es.kuˈtʃaɾ/", tr: "Dinlemek", enEx: "Me gusta escuchar música.", trEx: "Müzik dinlemeyi severim." }
      ],
      A2: [
        { word: "viaje", pos: "isim", phonetic: "/ˈbja.xe/", tr: "Yolculuk", enEx: "El viaje en tren fue cómodo.", trEx: "Tren yolculuğu rahattı." },
        { word: "decidir", pos: "fiil", phonetic: "/de.siˈðiɾ/", tr: "Karar vermek", enEx: "Debemos decidir el horario hoy.", trEx: "Bugün saate karar vermeliyiz." },
        { word: "mejorar", pos: "fiil", phonetic: "/me.xoˈɾaɾ/", tr: "Geliştirmek", enEx: "La práctica diaria mejora tu nivel.", trEx: "Günlük pratik seviyeni geliştirir." },
        { word: "saludable", pos: "sıfat", phonetic: "/sa.luˈða.βle/", tr: "Sağlıklı", enEx: "Comer fruta es muy saludable.", trEx: "Meyve yemek çok sağlıklıdır." },
        { word: "caro", pos: "sıfat", phonetic: "/ˈka.ɾo/", tr: "Pahalı", enEx: "Ese abrigo es demasiado caro.", trEx: "O palto fazlasıyla pahalı." },
        { word: "recordar", pos: "fiil", phonetic: "/re.koɾˈðaɾ/", tr: "Hatırlamak", enEx: "No puedo recordar su número.", trEx: "Numarasını hatırlayamıyorum." },
        { word: "preparar", pos: "fiil", phonetic: "/pɾe.paˈɾaɾ/", tr: "Hazırlamak", enEx: "Estoy preparando mi presentación.", trEx: "Sunumumu hazırlıyorum." },
        { word: "consejo", pos: "isim", phonetic: "/konˈse.xo/", tr: "Tavsiye", enEx: "Gracias por tu buen consejo.", trEx: "İyi tavsiyen için teşekkürler." }
      ],
      B1: [
        { word: "lograr", pos: "fiil", phonetic: "/loˈɣɾaɾ/", tr: "Başarmak", enEx: "Con constancia puedes lograr tus metas.", trEx: "İstikrarla hedeflerini başarabilirsin." },
        { word: "oportunidad", pos: "isim", phonetic: "/o.poɾ.tu.niˈðað/", tr: "Fırsat", enEx: "Esta beca es una gran oportunidad.", trEx: "Bu burs harika bir fırsat." },
        { word: "medio ambiente", pos: "isim", phonetic: "/ˈme.ðjo amˈbjente/", tr: "Çevre", enEx: "Debemos proteger el medio ambiente.", trEx: "Çevreyi korumalıyız." },
        { word: "solución", pos: "isim", phonetic: "/so.luˈsjon/", tr: "Çözüm", enEx: "Encontramos una solución creativa.", trEx: "Yaratıcı bir çözüm bulduk." },
        { word: "confiable", pos: "sıfat", phonetic: "/konˈfja.βle/", tr: "Güvenilir", enEx: "Busca fuentes confiables para tu ensayo.", trEx: "Makalen için güvenilir kaynaklar ara." },
        { word: "evitar", pos: "fiil", phonetic: "/e.βiˈtaɾ/", tr: "Kaçınmak", enEx: "Intenta evitar las distracciones.", trEx: "Dikkat dağıtıcılardan kaçınmaya çalış." },
        { word: "experiencia", pos: "isim", phonetic: "/eks.peˈɾjen.sja/", tr: "Deneyim", enEx: "Fue una experiencia inolvidable.", trEx: "Unutulmaz bir deneyimdi." },
        { word: "responsabilidad", pos: "isim", phonetic: "/res.pon.sa.βi.liˈðað/", tr: "Sorumluluk", enEx: "Es nuestra responsabilidad cuidar el planeta.", trEx: "Gezegene özen göstermek bizim sorumluluğumuz." }
      ],
      B2: [
        { word: "inevitable", pos: "sıfat", phonetic: "/i.ne.βiˈta.βle/", tr: "Kaçınılmaz", enEx: "El cambio tecnológico es inevitable.", trEx: "Teknolojik değişim kaçınılmazdır." },
        { word: "sostenible", pos: "sıfat", phonetic: "/sos.teˈni.βle/", tr: "Sürdürülebilir", enEx: "La energía solar es sostenible.", trEx: "Güneş enerjisi sürdürülebilirdir." },
        { word: "evaluar", pos: "fiil", phonetic: "/e.βaˈlwaɾ/", tr: "Değerlendirmek", enEx: "Los científicos evalúan los resultados.", trEx: "Bilim insanları sonuçları değerlendiriyor." },
        { word: "distinguir", pos: "fiil", phonetic: "/dis.tiŋˈɡiɾ/", tr: "Ayırt etmek", enEx: "Es clave distinguir hechos de opiniones.", trEx: "Gerçekleri görüşlerden ayırt etmek kritiktir." },
        { word: "significativo", pos: "sıfat", phonetic: "/siɣ.ni.fi.kaˈti.βo/", tr: "Önemli, anlamlı", enEx: "Hubo un progreso significativo.", trEx: "Anlamlı bir ilerleme kaydedildi." },
        { word: "sin embargo", pos: "zarf", phonetic: "/sin emˈbaɾ.ɣo/", tr: "Buna rağmen, yine de", enEx: "El examen fue duro; sin embargo, aprobé.", trEx: "Sınav zordu; buna rağmen geçtim." },
        { word: "colaborar", pos: "fiil", phonetic: "/ko.la.βoˈɾaɾ/", tr: "İş birliği yapmak", enEx: "Los estudiantes colaboran en el proyecto.", trEx: "Öğrenciler projede iş birliği yapıyor." },
        { word: "perspectiva", pos: "isim", phonetic: "/peɾs.pekˈti.βa/", tr: "Bakış açısı", enEx: "Leer amplía tu perspectiva del mundo.", trEx: "Okumak dünyaya bakış açını genişletir." }
      ]
    },
    GRAMMAR: {
      A1: [
        { q: "Nosotros ___ en la escuela.", options: ["estoy", "estás", "estamos", "están"], answer: 2, explanation: "'Nosotros' (biz) öznesi için 'estar' fiili 'estamos' olarak çekimlenir." },
        { q: "Ella ___ español todos los días.", options: ["practico", "practicas", "practica", "practicamos"], answer: 2, explanation: "'Ella' (o) 3. tekil şahıs olduğundan '-ar' fiili '-a' eki alır: practica." },
        { q: "Tengo ___ libros en mi mochila.", options: ["un", "una", "unos", "unas"], answer: 2, explanation: "'libros' eril çoğul isimdir; belirsiz çoğul artikeli 'unos'tur." },
        { q: "¿Dónde ___ tú?", options: ["vivo", "vives", "vive", "viven"], answer: 1, explanation: "'tú' (sen) öznesinde '-ir' fiili '-es' alır: vives." },
        { q: "Me ___ mucho la música.", options: ["gusta", "gustan", "gusto", "gustas"], answer: 0, explanation: "Tekil isim ('la música') ile 'gustar' fiili 3. tekil 'gusta' formundadır." }
      ],
      A2: [
        { q: "Ayer ___ a casa de mis abuelos.", options: ["voy", "fui", "iré", "iba"], answer: 1, explanation: "'Ayer' (dün) kesin geçmiş zaman (Pretérito Indefinido) ister: 'ir' fiili 'fui' olur." },
        { q: "Este ejercicio es ___ fácil que el anterior.", options: ["tan", "más", "muy", "mucho"], answer: 1, explanation: "Karşılaştırma yaparken 'más + sıfat + que' (daha ... -den) kullanılır." },
        { q: "Mañana ___ un examen de historia.", options: ["tengo", "tendré", "tuve", "tenía"], answer: 1, explanation: "'Mañana' (yarın) gelecek zaman belirtir: 'tener' fiilinin gelecek hali 'tendré'." },
        { q: "¿___ azúcar quieres en el té?", options: ["Cuántos", "Cuántas", "Cuánto", "Cómo"], answer: 2, explanation: "'azúcar' sayılamayan eril isim olduğu için 'Cuánto' (ne kadar) kullanılır." },
        { q: "Mientras yo ___, sonó el teléfono.", options: ["cocino", "cocinaba", "cocinaré", "cociné"], answer: 1, explanation: "Geçmişte devam eden eylem (Imperfecto) başka bir eylemle kesildiğinde 'cocinaba' kullanılır." }
      ],
      B1: [
        { q: "Llevo dos años ___ español.", options: ["aprender", "aprendiendo", "aprendido", "aprendo"], answer: 1, explanation: "'llevar + süre + gerundio (-ndo)' kalıbı bir süredir yapılan eylemi anlatır." },
        { q: "Si llueve mañana, no ___ al parque.", options: ["vamos", "iremos", "fuimos", "iríamos"], answer: 1, explanation: "Gerçekleşebilir koşul (Si + Presente): sonuç cümlesi gelecek zaman (iremos) olabilir." },
        { q: "Espero que tú ___ mucho éxito.", options: ["tienes", "tengas", "tendrás", "tenías"], answer: 1, explanation: "'Espero que' (umarım ki) ifadesi dilek kipi (Presente de Subjuntivo: tengas) gerektirir." },
        { q: "Estudio mucho ___ aprobar el examen.", options: ["por", "para", "con", "hacia"], answer: 1, explanation: "Amaç bildirirken ('geçmek için') her zaman 'para + mastar' kullanılır." },
        { q: "El puente ___ construido en 1990.", options: ["es", "fue", "está", "ha"], answer: 1, explanation: "Geçmişte tamamlanmış edilgen eylemde 'fue + ortaça (construido)' kullanılır." }
      ],
      B2: [
        { q: "Si ___ más dinero, viajaría por todo el mundo.", options: ["tengo", "tuviera", "tendré", "tenía"], answer: 1, explanation: "Tip 2 hayali koşul: 'Si + Imperfecto de Subjuntivo (tuviera), ... Condicional (viajaría)'." },
        { q: "___ tener poco tiempo, terminó la tarea.", options: ["Aunque", "A pesar de", "Sin embargo", "Porque"], answer: 1, explanation: "'A pesar de' ardından mastar ('tener') veya isim alır." },
        { q: "No creo que esa noticia ___ verdadera.", options: ["es", "sea", "fue", "será"], answer: 1, explanation: "'No creo que' (sanmıyorum ki) olumsuz inanç bildirdiğinden Subjuntivo ('sea') ister." },
        { q: "Cuando llegamos al cine, la película ya ___.", options: ["empezó", "había empezado", "empieza", "empezará"], answer: 1, explanation: "Geçmişteki başka bir olaydan önce bitmiş eylem Pluscuamperfecto ('había empezado') ile kurulur." },
        { q: "Es imprescindible que todos ___ en el proyecto.", options: ["colaboran", "colaboren", "colaboraron", "colaborarán"], answer: 1, explanation: "'Es imprescindible que' (zorunludur ki) kalıbı Subjuntivo ('colaboren') ister." }
      ]
    },
    SENTENCES: {
      A1: [
        { tr: "Ben her gün İspanyolca öğreniyorum.", en: "Yo aprendo español todos los días", extras: ["aprende"] },
        { tr: "En iyi arkadaşım burada yaşıyor.", en: "Mi mejor amigo vive aquí", extras: ["viven"] },
        { tr: "Bugün çok mutluyum.", en: "Estoy muy feliz hoy", extras: ["Soy"] },
        { tr: "Müzik dinlemeyi severim.", en: "Me gusta escuchar música", extras: ["gustan"] }
      ],
      A2: [
        { tr: "Dün arkadaşlarımla parka gittim.", en: "Ayer fui al parque con mis amigos", extras: ["voy"] },
        { tr: "Yarın sınava hazırlanacağım.", en: "Mañana prepararé el examen", extras: ["preparé"] },
        { tr: "Günlük pratik seviyeni geliştirir.", en: "La práctica diaria mejora tu nivel", extras: ["mejoran"] },
        { tr: "Sağlıklı kalmak için meyve ye.", en: "Come fruta para estar saludable", extras: ["estoy"] }
      ],
      B1: [
        { tr: "İki yıldır İspanyolca çalışıyorum.", en: "Llevo dos años estudiando español", extras: ["estudiar"] },
        { tr: "Çevreyi korumak hepimizin sorumluluğudur.", en: "Proteger el medio ambiente es nuestra responsabilidad", extras: ["Proteges"] },
        { tr: "Yarın yağmur yağarsa evde kalacağız.", en: "Si llueve mañana nos quedaremos en casa", extras: ["llovió"] },
        { tr: "Umarım yakında iyi bir çözüm buluruz.", en: "Espero que encontremos una buena solución pronto", extras: ["encontramos"] }
      ],
      B2: [
        { tr: "Daha fazla zamanım olsaydı seyahat ederdim.", en: "Si tuviera más tiempo viajaría", extras: ["tengo"] },
        { tr: "Zorluklara rağmen projeyi bitirdik.", en: "A pesar de las dificultades terminamos el proyecto", extras: ["Aunque"] },
        { tr: "Gerçekleri görüşlerden ayırt etmek gerekir.", en: "Es necesario distinguir los hechos de las opiniones", extras: ["distinguiendo"] },
        { tr: "Sınav zordu yine de geçtim.", en: "El examen fue duro sin embargo aprobé", extras: ["porque"] }
      ]
    },
    LISTENING: {
      A1: [
        { audio: "¡Buenos días! Me llamo Sofía y soy estudiante.", question: "Sofía kimdir?", options: ["Öğretmen", "Öğrenci", "Doktor", "Mühendis"], answer: 1 },
        { audio: "Mi asignatura favorita en la escuela es el español.", question: "Okuldaki favori dersi hangisidir?", options: ["Matematik", "İspanyolca", "Tarih", "Coğrafya"], answer: 1 },
        { audio: "Bebo un vaso de agua todas las mañanas.", question: "Her sabah ne içiyor?", options: ["Bir bardak su", "Kahve", "Meyve suyu", "Çay"], answer: 0 },
        { audio: "El tiempo está muy soleado hoy.", question: "Bugün hava nasıl?", options: ["Yağmurlu", "Karlı", "Çok güneşli", "Fırtınalı"], answer: 2 }
      ],
      A2: [
        { audio: "Ayer perdí el autobús y tuve que caminar a la escuela.", question: "Neden okula yürümek zorunda kaldı?", options: ["Otobüsü kaçırdı", "Hava sıcaktı", "Bisikleti yoktu", "Erken uyandı"], answer: 0 },
        { audio: "El próximo viernes visitaremos el museo de ciencias.", question: "Gelecek Cuma nereyi ziyaret edecekler?", options: ["Hayvanat bahçesi", "Bilim müzesi", "Kütüphane", "Stadyum"], answer: 1 },
        { audio: "¿Puede hablar un poco más despacio, por favor?", question: "Konuşmacı ne rica ediyor?", options: ["Daha yüksek konuşmayı", "Biraz daha yavaş konuşmayı", "Tekrar yazmayı", "Beklemeyi"], answer: 1 },
        { audio: "Esta chaqueta es bonita, pero es demasiado cara.", question: "Ceketi neden pahalı buluyor?", options: ["Çok büyük", "Rengi soluk", "Fiyatı çok yüksek", "Kumaşı ince"], answer: 2 }
      ],
      B1: [
        { audio: "Aunque estaba cansado, terminé mi lección diaria de español.", question: "Yorgun olmasına rağmen ne yaptı?", options: ["Uyudu", "Günlük İspanyolca dersini bitirdi", "Televizyon izledi", "Yemeğe çıktı"], answer: 1 },
        { audio: "Si reciclamos más plástico, protegeremos los océanos.", question: "Daha fazla plastik geri dönüştürürsek neyi koruruz?", options: ["Okyanusları", "Çölleri", "Binaları", "Yolları"], answer: 0 },
        { audio: "Ella trabaja como voluntaria en un centro juvenil desde el año pasado.", question: "Geçen yıldan beri nerede gönüllü çalışıyor?", options: ["Hastanede", "Bir gençlik merkezinde", "Müzede", "Okul kantininde"], answer: 1 },
        { audio: "La buena comunicación requiere escuchar con atención.", question: "İyi iletişim ne gerektirir?", options: ["Hızlı konuşmayı", "Dikkatle dinlemeyi", "Yüksek sesi", "Az soru sormayı"], answer: 1 }
      ],
      B2: [
        { audio: "A pesar de los obstáculos iniciales, el equipo logró un avance significativo.", question: "Başlangıçtaki engellere rağmen ekip ne başardı?", options: ["Önemli bir ilerleme", "Projeyi erteledi", "Bütçeyi düşürdü", "Yarışı bıraktı"], answer: 0 },
        { audio: "Es fundamental distinguir los hechos verificados de las opiniones personales.", question: "Neyi ayırt etmek temel önem taşır?", options: ["Resimlerle yazıları", "Doğrulanmış gerçeklerle kişisel görüşleri", "Eski ve yeni kitapları", "Kısa ve uzun cümleleri"], answer: 1 },
        { audio: "La energía solar representa una alternativa limpia y sostenible.", question: "Güneş enerjisi nasıl bir alternatif sunar?", options: ["Pahalı ve geçici", "Temiz ve sürdürülebilir", "Yavaş ve gürültülü", "Zor ve tehlikeli"], answer: 1 },
        { audio: "Colaborar con personas de otras culturas amplía nuestra perspectiva.", question: "Farklı kültürlerle iş birliği yapmak ne sağlar?", options: ["Bakış açımızı genişletir", "Zamanı azaltır", "İletişimi zorlaştırır", "Hataları artırır"], answer: 0 }
      ]
    },
    READINGS: {
      A1: [{
        title: "La rutina de Carlos",
        passage: "Carlos tiene quince años y vive en Valencia. Cada mañana se despierta a las siete y toma desayuno con su familia. Después camina a la escuela con su hermana. Le encanta aprender idiomas nuevos.",
        questions: [
          { q: "¿Con quién camina Carlos a la escuela?", options: ["Solo", "Con su hermana", "Con su profesor", "En autobús"], answer: 1, explanation: "Metinde 'camina a la escuela con su hermana' (kız kardeşiyle yürür) yazıyor." },
          { q: "¿Qué le encanta hacer a Carlos?", options: ["Dormir tarde", "Aprender idiomas nuevos", "Ver televisión", "Cocinar"], answer: 1, explanation: "'Le encanta aprender idiomas nuevos' yeni diller öğrenmeye bayıldığını belirtir." }
        ]
      }],
      A2: [{
        title: "Un buen hábito diario",
        passage: "Estudiar quince minutos cada día es mucho más efectivo que estudiar tres horas solo una vez a la semana. Las sesiones cortas ayudan al cerebro a recordar vocabulario de forma natural.",
        questions: [
          { q: "¿Qué es más efectivo según el texto?", options: ["Estudiar una vez al mes", "Estudiar quince minutos cada día", "No repasar nunca", "Memorizar listas largas"], answer: 1, explanation: "Günde 15 dakika çalışmanın haftada bir 3 saatten çok daha etkili olduğu yazıyor." },
          { q: "¿Qué ayudan a recordar las sesiones cortas?", options: ["El vocabulario", "Las fechas antiguas", "Solo los números", "Las canciones"], answer: 0, explanation: "Kısa oturumların kelime dağarcığını ('vocabulario') doğal biçimde hatırlattığı belirtiliyor." }
        ]
      }],
      B1: [{
        title: "El poder de la curiosidad",
        passage: "La curiosidad impulsa el descubrimiento científico y el aprendizaje. Cuando conectamos un idioma nuevo con temas que nos apasionan, como la música o la tecnología, progresamos mucho más rápido.",
        questions: [
          { q: "¿Qué impulsa el descubrimiento científico?", options: ["El cansancio", "La curiosidad", "La prisa", "El silencio"], answer: 1, explanation: "İlk cümlede merakın ('la curiosidad') bilimsel keşfi tetiklediği söyleniyor." },
          { q: "¿Cómo progresamos más rápido?", options: ["Conectando el idioma con temas que nos apasionan", "Evitando hablar", "Leyendo solo diccionarios", "Estudiando sin descansar"], answer: 0, explanation: "Müzik ve teknoloji gibi sevilen konularla bağ kurmak öneriliyor." }
        ]
      }],
      B2: [{
        title: "Alfabetización digital",
        passage: "Hoy tenemos acceso inmediato a millones de artículos en línea. Sin embargo, la abundancia de datos no garantiza su veracidad. Evaluar fuentes y contrastar información es indispensable para cualquier estudiante.",
        questions: [
          { q: "¿Qué no garantiza la abundancia de datos?", options: ["La velocidad", "Su veracidad", "El acceso", "El idioma"], answer: 1, explanation: "Bilgi bolluğunun doğruluğu ('veracidad') garanti etmediği vurgulanıyor." },
          { q: "¿Qué es indispensable para cualquier estudiante?", options: ["Evaluar fuentes y contrastar información", "Leer solo titulares", "Copiar textos", "Evitar internet"], answer: 0, explanation: "Kaynakları değerlendirmek ve bilgiyi karşılaştırmak vazgeçilmez görülüyor." }
        ]
      }]
    }
  };

  // =========================================================
  // FRENCH (FR) CURRICULUM
  // =========================================================
  const FR_DATA = {
    PLACEMENT: [
      { id: "fr_pt1", level: "A1", weight: 1, category: "Fransızca Temel (A1)", question: "Je ___ étudiant au lycée.", options: ["es", "suis", "est", "sommes"], answer: 1 },
      { id: "fr_pt2", level: "A1", weight: 1, category: "Kelime Bilgisi (A1)", question: "\"Bibliothèque\" kelimesinin Türkçe anlamı nedir?", options: ["Okul", "Kütüphane", "Sinema", "Hastane"], answer: 1 },
      { id: "fr_pt3", level: "A2", weight: 2, category: "Geçmiş Zaman (A2)", question: "Hier, nous ___ regardé un très bon film.", options: ["sommes", "avons", "allons", "étions"], answer: 1 },
      { id: "fr_pt4", level: "A2", weight: 2, category: "Karşılaştırma (A2)", question: "Ce livre est ___ intéressant que l'autre.", options: ["plus", "le plus", "très", "beaucoup"], answer: 0 },
      { id: "fr_pt5", level: "B1", weight: 3, category: "İlgi Zamiri (B1)", question: "C'est le professeur ___ enseigne le français.", options: ["que", "qui", "où", "dont"], answer: 1 },
      { id: "fr_pt6", level: "B1", weight: 3, category: "Bağlaçlar (B1)", question: "___ il pleuve, nous sortirons marcher.", options: ["Bien qu'", "Parce qu'", "Car", "Donc"], answer: 0 },
      { id: "fr_pt7", level: "B2", weight: 4, category: "Edat Yapısı (B2)", question: "___ les difficultés, l'équipe a réussi le projet.", options: ["Bien que", "Malgré", "Cependant", "Alors que"], answer: 1 },
      { id: "fr_pt8", level: "B2", weight: 4, category: "Koşul Cümlesi (B2)", question: "Si j'avais su plus tôt, je ___ venu t'aider.", options: ["suis", "serais", "serai", "étais"], answer: 1 }
    ],
    VOCAB: {
      A1: [
        { word: "ami", pos: "isim", phonetic: "/a.mi/", tr: "Arkadaş", enEx: "Mon meilleur ami habite à Lyon.", trEx: "En iyi arkadaşım Lyon'da yaşıyor." },
        { word: "matin", pos: "isim", phonetic: "/ma.tɛ̃/", tr: "Sabah", enEx: "Je bois du thé chaque matin.", trEx: "Her sabah çay içerim." },
        { word: "école", pos: "isim", phonetic: "/e.kɔl/", tr: "Okul", enEx: "L'école commence à huit heures.", trEx: "Okul saat sekizde başlar." },
        { word: "livre", pos: "isim", phonetic: "/livʁ/", tr: "Kitap", enEx: "Je lis un livre passionnant.", trEx: "Heyecan verici bir kitap okuyorum." },
        { word: "eau", pos: "isim", phonetic: "/o/", tr: "Su", enEx: "Je bois beaucoup d'eau.", trEx: "Çok su içerim." },
        { word: "toujours", pos: "zarf", phonetic: "/tu.ʒuʁ/", tr: "Her zaman", enEx: "Elle fait toujours ses devoirs.", trEx: "O her zaman ödevlerini yapar." },
        { word: "heureux", pos: "sıfat", phonetic: "/ø.ʁø/", tr: "Mutlu", enEx: "Je suis très heureux aujourd'hui.", trEx: "Bugün çok mutluyum." },
        { word: "écouter", pos: "fiil", phonetic: "/e.ku.te/", tr: "Dinlemek", enEx: "J'aime écouter de la musique.", trEx: "Müzik dinlemeyi severim." }
      ],
      A2: [
        { word: "voyage", pos: "isim", phonetic: "/vwa.jaʒ/", tr: "Yolculuk", enEx: "Le voyage en train était agréable.", trEx: "Tren yolculuğu keyifliydi." },
        { word: "décider", pos: "fiil", phonetic: "/de.si.de/", tr: "Karar vermek", enEx: "Nous devons décider maintenant.", trEx: "Şimdi karar vermeliyiz." },
        { word: "améliorer", pos: "fiil", phonetic: "/a.me.ljɔ.ʁe/", tr: "Geliştirmek", enEx: "La pratique améliore ton français.", trEx: "Pratik Fransızcanı geliştirir." },
        { word: "sain", pos: "sıfat", phonetic: "/sɛ̃/", tr: "Sağlıklı", enEx: "Manger des fruits est très sain.", trEx: "Meyve yemek çok sağlıklıdır." },
        { word: "cher", pos: "sıfat", phonetic: "/ʃɛʁ/", tr: "Pahalı", enEx: "Ce manteau est trop cher.", trEx: "Bu kaban fazla pahalı." },
        { word: "se souvenir", pos: "fiil", phonetic: "/sə su.vniʁ/", tr: "Hatırlamak", enEx: "Je me souviens de cette journée.", trEx: "O günü hatırlıyorum." },
        { word: "préparer", pos: "fiil", phonetic: "/pʁe.pa.ʁe/", tr: "Hazırlamak", enEx: "Elle prépare son examen de chimie.", trEx: "Kimya sınavına hazırlanıyor." },
        { word: "conseil", pos: "isim", phonetic: "/kɔ̃.sɛj/", tr: "Tavsiye", enEx: "Merci pour ce précieux conseil.", trEx: "Bu değerli tavsiye için teşekkürler." }
      ],
      B1: [
        { word: "réussir", pos: "fiil", phonetic: "/ʁe.y.siʁ/", tr: "Başarmak", enEx: "Avec de la persévérance, tu vas réussir.", trEx: "Azimle başaracaksın." },
        { word: "opportunité", pos: "isim", phonetic: "/ɔ.pɔʁ.ty.ni.te/", tr: "Fırsat", enEx: "Ce stage est une belle opportunité.", trEx: "Bu staj güzel bir fırsat." },
        { word: "environnement", pos: "isim", phonetic: "/ɑ̃.vi.ʁɔn.mɑ̃/", tr: "Çevre", enEx: "Protéger l'environnement est essentiel.", trEx: "Çevreyi korumak çok önemlidir." },
        { word: "solution", pos: "isim", phonetic: "/sɔ.ly.sjɔ̃/", tr: "Çözüm", enEx: "Nous avons trouvé une bonne solution.", trEx: "İyi bir çözüm bulduk." },
        { word: "fiable", pos: "sıfat", phonetic: "/fjabl/", tr: "Güvenilir", enEx: "Utilise des sources fiables.", trEx: "Güvenilir kaynaklar kullan." },
        { word: "éviter", pos: "fiil", phonetic: "/e.vi.te/", tr: "Kaçınmak", enEx: "Il faut éviter les distractions.", trEx: "Dikkat dağıtıcılardan kaçınmak gerekir." },
        { word: "expérience", pos: "isim", phonetic: "/ɛk.spe.ʁjɑ̃s/", tr: "Deneyim", enEx: "Ce voyage fut une belle expérience.", trEx: "Bu gezi güzel bir deneyimdi." },
        { word: "responsabilité", pos: "isim", phonetic: "/ʁɛs.pɔ̃.sa.bi.li.te/", tr: "Sorumluluk", enEx: "Chacun a une responsabilité sociale.", trEx: "Herkesin bir toplumsal sorumluluğu vardır." }
      ],
      B2: [
        { word: "inévitable", pos: "sıfat", phonetic: "/i.ne.vi.tabl/", tr: "Kaçınılmaz", enEx: "L'évolution numérique est inévitable.", trEx: "Dijital gelişim kaçınılmazdır." },
        { word: "durable", pos: "sıfat", phonetic: "/dy.ʁabl/", tr: "Sürdürülebilir", enEx: "L'énergie solaire est durable.", trEx: "Güneş enerjisi sürdürülebilirdir." },
        { word: "évaluer", pos: "fiil", phonetic: "/e.va.lɥe/", tr: "Değerlendirmek", enEx: "Les chercheurs évaluent les données.", trEx: "Araştırmacılar verileri değerlendiriyor." },
        { word: "distinguer", pos: "fiil", phonetic: "/dis.tɛ̃.ɡe/", tr: "Ayırt etmek", enEx: "Il faut distinguer les faits des opinions.", trEx: "Gerçekleri görüşlerden ayırt etmek gerekir." },
        { word: "significatif", pos: "sıfat", phonetic: "/si.ɲi.fi.ka.tif/", tr: "Önemli, kayda değer", enEx: "Elle a fait un progrès significatif.", trEx: "Kayda değer bir ilerleme kaydetti." },
        { word: "néanmoins", pos: "zarf", phonetic: "/ne.ɑ̃.mwɛ̃/", tr: "Yine de, buna rağmen", enEx: "Le test était difficile ; néanmoins, j'ai réussi.", trEx: "Test zordu; yine de başardım." },
        { word: "collaborer", pos: "fiil", phonetic: "/kɔ.la.bɔ.ʁe/", tr: "İş birliği yapmak", enEx: "Les élèves collaborent en équipe.", trEx: "Öğrenciler takım halinde iş birliği yapıyor." },
        { word: "perspective", pos: "isim", phonetic: "/pɛʁs.pɛk.tiv/", tr: "Bakış açısı", enEx: "La lecture élargit notre perspective.", trEx: "Okuma bakış açımızı genişletir." }
      ]
    },
    GRAMMAR: {
      A1: [
        { q: "Nous ___ français à l'école.", options: ["parle", "parles", "parlons", "parlent"], answer: 2, explanation: "'Nous' (biz) öznesiyle fiil '-ons' eki alır: parlons." },
        { q: "Elle ___ deux frères.", options: ["ai", "as", "a", "ont"], answer: 2, explanation: "'Elle' (o) öznesinde 'avoir' (sahip olmak) fiili 'a' olur." },
        { q: "J'ai ___ livre rouge.", options: ["un", "une", "des", "les"], answer: 0, explanation: "'livre' eril tekil isim olduğundan 'un' artikeli alır." },
        { q: "Vous ___ d'Istanbul ?", options: ["viens", "vient", "venez", "viennent"], answer: 2, explanation: "'Vous' (siz) öznesi her zaman '-ez' (venez) ile çekimlenir." },
        { q: "Ils ___ au parc maintenant.", options: ["vais", "vas", "allons", "vont"], answer: 3, explanation: "'Ils' (onlar) öznesiyle 'aller' fiili 'vont' olur." }
      ],
      A2: [
        { q: "Hier, je ___ allé au musée.", options: ["ai", "suis", "as", "est"], answer: 1, explanation: "'aller' (gitmek) hareket fiili Passé Composé'yi 'être' (suis) ile kurar." },
        { q: "Demain, nous ___ un examen.", options: ["avons", "aurons", "avions", "eu"], answer: 1, explanation: "'Demain' (yarın) gelecek zaman ister: 'avoir' fiilinin Futur Simple hali 'aurons'." },
        { q: "Marie est ___ grande que Paul.", options: ["plus", "très", "trop", "beaucoup"], answer: 0, explanation: "Karşılaştırma ('daha uzun') 'plus ... que' yapısıyla kurulur." },
        { q: "Combien ___ livres as-tu ?", options: ["du", "de", "des", "à"], answer: 1, explanation: "'Combien' (kaç tane) sonrasında isim yalın 'de' ile bağlanır: Combien de." },
        { q: "Quand j'étais petit, je ___ beaucoup.", options: ["lisais", "ai lu", "lirai", "lis"], answer: 0, explanation: "Geçmişteki alışkanlıklar Imparfait ('lisais') ile anlatılır." }
      ],
      B1: [
        { q: "J'étudie le français ___ trois ans.", options: ["depuis", "pendant", "dans", "pour"], answer: 0, explanation: "Geçmişte başlayıp hala devam eden süre için 'depuis' + şimdiki zaman kullanılır." },
        { q: "C'est le film ___ j'ai vu hier.", options: ["qui", "que", "où", "dont"], answer: 1, explanation: "Yan cümlenin nesnesini ('izlediğim film') bağlarken 'que' kullanılır." },
        { q: "Si il fait beau demain, nous ___ à la plage.", options: ["allons", "irons", "irions", "allions"], answer: 1, explanation: "Tip 1 koşul: 'Si + Présent, ... Futur Simple (irons)'." },
        { q: "Il faut que tu ___ tes devoirs.", options: ["fais", "fasses", "feras", "faisais"], answer: 1, explanation: "'Il faut que' (gerekir ki) kalıbından sonra Subjonctif ('fasses') gelir." },
        { q: "Cette lettre ___ écrite en 1920.", options: ["a", "a été", "est", "sera"], answer: 1, explanation: "Geçmişte tamamlanmış edilgen cümlede 'a été + V3' kullanılır." }
      ],
      B2: [
        { q: "___ la pluie, le match a continué.", options: ["Bien que", "Malgré", "Pourtant", "Car"], answer: 1, explanation: "'Malgré' ardından doğrudan isim ('la pluie') alır; 'Bien que' tam cümle ve Subjonctif ister." },
        { q: "Si j'___ plus de temps, j'apprendrais le piano.", options: ["ai", "avais", "aurai", "aurais"], answer: 1, explanation: "Tip 2 hayali koşul: 'Si + Imparfait (avais), ... Conditionnel (apprendrais)'." },
        { q: "Bien qu'il ___ fatigué, il a terminé son travail.", options: ["est", "soit", "était", "sera"], answer: 1, explanation: "'Bien que' bağlacı Subjonctif ('soit') gerektirir." },
        { q: "Quand nous sommes arrivés, le train ___ déjà parti.", options: ["est", "était", "sera", "a"], answer: 1, explanation: "Geçmişteki başka bir olaydan önceki durum Plus-que-parfait ('était parti') ile kurulur." },
        { q: "Elle a évité ___ répondre directement.", options: ["à", "de", "pour", "par"], answer: 1, explanation: "'éviter' fiili kendisinden sonra gelen mastarı 'de' ile bağlar: éviter de." }
      ]
    },
    SENTENCES: {
      A1: [
        { tr: "Ben her gün Fransızca öğreniyorum.", en: "J'apprends le français tous les jours", extras: ["apprend"] },
        { tr: "En iyi arkadaşım burada yaşıyor.", en: "Mon meilleur ami habite ici", extras: ["habitent"] },
        { tr: "Bugün çok mutluyum.", en: "Je suis très heureux aujourd'hui", extras: ["est"] },
        { tr: "Müzik dinlemeyi severim.", en: "J'aime écouter de la musique", extras: ["aiment"] }
      ],
      A2: [
        { tr: "Dün müzeye gittim.", en: "Hier je suis allé au musée", extras: ["ai"] },
        { tr: "Yarın sınava hazırlanacağım.", en: "Demain je préparerai l'examen", extras: ["préparé"] },
        { tr: "Günlük pratik seviyeni geliştirir.", en: "La pratique quotidienne améliore ton niveau", extras: ["améliorent"] },
        { tr: "Bu kaban çok pahalı.", en: "Ce manteau est trop cher", extras: ["sont"] }
      ],
      B1: [
        { tr: "Üç yıldır Fransızca çalışıyorum.", en: "J'étudie le français depuis trois ans", extras: ["pendant"] },
        { tr: "Çevreyi korumak çok önemlidir.", en: "Protéger l'environnement est très important", extras: ["Protège"] },
        { tr: "Hava güzel olursa dışarı çıkacağız.", en: "S'il fait beau nous sortirons", extras: ["sortions"] },
        { tr: "İyi bir çözüm bulduk.", en: "Nous avons trouvé une bonne solution", extras: ["sommes"] }
      ],
      B2: [
        { tr: "Zorluklara rağmen projeyi bitirdik.", en: "Malgré les difficultés nous avons fini le projet", extras: ["Bien"] },
        { tr: "Daha fazla zamanım olsaydı seyahat ederdim.", en: "Si j'avais plus de temps je voyagerais", extras: ["aurai"] },
        { tr: "Gerçekleri görüşlerden ayırt etmek gerekir.", en: "Il faut distinguer les faits des opinions", extras: ["distingué"] },
        { tr: "Sınav zordu yine de başardım.", en: "L'examen était difficile néanmoins j'ai réussi", extras: ["parce"] }
      ]
    },
    LISTENING: {
      A1: [
        { audio: "Bonjour ! Je m'appelle Camille et je suis étudiante.", question: "Camille kimdir?", options: ["Öğretmen", "Öğrenci", "Doktor", "Aşçı"], answer: 1 },
        { audio: "Ma matière préférée à l'école est le français.", question: "Okuldaki en sevdiği ders hangisi?", options: ["Matematik", "Fransızca", "Tarih", "Kimya"], answer: 1 },
        { audio: "Je bois un verre d'eau chaque matin.", question: "Her sabah ne içiyor?", options: ["Bir bardak su", "Kahve", "Süt", "Meyve suyu"], answer: 0 },
        { audio: "Il fait beau et chaud aujourd'hui.", question: "Bugün hava nasıl?", options: ["Soğuk", "Yağmurlu", "Güzel ve sıcak", "Karlı"], answer: 2 }
      ],
      A2: [
        { audio: "Hier j'ai raté le bus, donc j'ai marché jusqu'à l'école.", question: "Neden okula yürüdü?", options: ["Otobüsü kaçırdığı için", "Hava soğuk olduğu için", "Erken çıktığı için", "Bisikleti olmadığı için"], answer: 0 },
        { audio: "Vendredi prochain, nous visiterons le musée des sciences.", question: "Gelecek Cuma nereyi gezecekler?", options: ["Kütüphaneyi", "Bilim müzesini", "Parkı", "Tiyatroyu"], answer: 1 },
        { audio: "Pourriez-vous parler un peu plus lentement, s'il vous plaît ?", question: "Konuşmacı ne rica ediyor?", options: ["Daha hızlı konuşmayı", "Biraz daha yavaş konuşmayı", "Tekrar etmeyi", "Yazmayı"], answer: 1 },
        { audio: "Manger des légumes frais aide à rester en bonne santé.", question: "Taze sebze yemek neye yardımcı olur?", options: ["Sağlıklı kalmaya", "Uykuyu azaltmaya", "Hızlı koşmaya", "Yorulmaya"], answer: 0 }
      ],
      B1: [
        { audio: "Bien que je sois fatigué, j'ai terminé ma leçon quotidienne.", question: "Yorgun olmasına rağmen ne yaptı?", options: ["Hemen uyudu", "Günlük dersini bitirdi", "Sinemaya gitti", "Dersi bıraktı"], answer: 1 },
        { audio: "Si nous recyclons le plastique, nous protégerons la nature.", question: "Plastiği geri dönüştürürsek neyi koruruz?", options: ["Doğayı", "Binaları", "Yolları", "Arabaları"], answer: 0 },
        { audio: "Elle joue du violon depuis cinq ans.", question: "Beş yıldır ne çalıyor?", options: ["Piyano", "Keman", "Gitar", "Flüt"], answer: 1 },
        { audio: "Une bonne communication demande d'écouter attentivement.", question: "İyi iletişim ne gerektirir?", options: ["Dikkatlice dinlemeyi", "Çok konuşmayı", "Hızlı yazmayı", "Sessiz kalmayı"], answer: 0 }
      ],
      B2: [
        { audio: "Malgré les obstacles initiaux, l'équipe a obtenu un résultat significatif.", question: "Engellere rağmen ekip ne elde etti?", options: ["Önemli bir sonuç", "Küçük bir ceza", "Yeni bir erteleme", "Daha az zaman"], answer: 0 },
        { audio: "Il est crucial de distinguer les faits vérifiés des opinions.", question: "Neyi ayırt etmek kritik önem taşır?", options: ["Doğrulanmış gerçeklerle görüşleri", "Eski ve yeni kelimeleri", "Kısa ve uzun metinleri", "Soru ve cevapları"], answer: 0 },
        { audio: "L'énergie solaire offre une solution propre et durable.", question: "Güneş enerjisi nasıl bir çözüm sunar?", options: ["Pahalı", "Temiz ve sürdürülebilir", "Yavaş", "Geçici"], answer: 1 },
        { audio: "Collaborer avec d'autres personnes élargit notre perspective.", question: "Başkalarıyla iş birliği yapmak ne sağlar?", options: ["Bakış açımızı genişletir", "İşi yavaşlatır", "Hataları gizler", "Zamanı kısaltır"], answer: 0 }
      ]
    },
    READINGS: {
      A1: [{
        title: "La journée de Léa",
        passage: "Léa a quatorze ans et habite à Nice. Elle se réveille à sept heures et prend son petit-déjeuner avec sa famille. Ensuite, elle va à l'école à pied. Elle adore apprendre les langues.",
        questions: [
          { q: "Comment Léa va-t-elle à l'école ?", options: ["En bus", "À pied", "En voiture", "À vélo"], answer: 1, explanation: "Metinde 'va à l'école à pied' (yürüyerek gider) yazıyor." },
          { q: "Qu'est-ce qu'elle adore faire ?", options: ["Dormir", "Apprendre les langues", "Regarder la télé", "Cuisiner"], answer: 1, explanation: "'Elle adore apprendre les langues' dil öğrenmeyi sevdiğini belirtir." }
        ]
      }],
      A2: [{
        title: "La force des petites habitudes",
        passage: "Étudier quinze minutes chaque jour est bien plus efficace que de réviser trois heures une seule fois par semaine. Les courtes séances renforcent la mémoire naturellement.",
        questions: [
          { q: "Qu'est-ce qui est plus efficace selon le texte ?", options: ["Étudier une fois par mois", "Étudier quinze minutes chaque jour", "Ne jamais réviser", "Lire très vite"], answer: 1, explanation: "Her gün 15 dakika çalışmanın çok daha etkili olduğu belirtiliyor." },
          { q: "Que renforcent les courtes séances ?", options: ["La mémoire", "Le bruit", "La fatigue", "Le retard"], answer: 0, explanation: "Kısa oturumların hafızayı ('la mémoire') güçlendirdiği yazıyor." }
        ]
      }],
      B1: [{
        title: "Le rôle de la curiosité",
        passage: "La curiosité motive la découverte scientifique. Quand on relie une langue étrangère à ses passions comme la musique ou le sport, l'apprentissage devient beaucoup plus rapide et naturel.",
        questions: [
          { q: "Qu'est-ce qui motive la découverte scientifique ?", options: ["La fatigue", "La curiosité", "L'ennui", "La peur"], answer: 1, explanation: "İlk cümlede merakın ('la curiosité') bilimsel keşfi motive ettiği yazıyor." },
          { q: "À quoi peut-on relier une langue étrangère ?", options: ["À ses passions", "Au stress", "Aux examens longs", "À l'oubli"], answer: 0, explanation: "Müzik veya spor gibi tutkulara bağlamak öneriliyor." }
        ]
      }],
      B2: [{
        title: "Esprit critique et information",
        passage: "L'accès immédiat aux articles en ligne ne garantit pas leur exactitude. Développer son esprit critique en vérifiant les sources est devenu indispensable pour réussir ses études.",
        questions: [
          { q: "Que ne garantit pas l'accès immédiat aux articles ?", options: ["La rapidité", "Leur exactitude", "Leur langue", "Leur longueur"], answer: 1, explanation: "Makalelere hızlı erişimin doğruluğu ('exactitude') garanti etmediği vurgulanır." },
          { q: "Que faut-il faire pour développer son esprit critique ?", options: ["Vérifier les sources", "Lire uniquement les titres", "Tout mémoriser", "Ignorer les livres"], answer: 0, explanation: "Kaynakları doğrulamak ('vérifier les sources') şart olarak belirtiliyor." }
        ]
      }]
    }
  };

  // =========================================================
  // JAPANESE (JA) CURRICULUM (Romaji + Kana + TTS)
  // =========================================================
  const JA_DATA = {
    PLACEMENT: [
      { id: "ja_pt1", level: "A1", weight: 1, category: "Japonca Temel (A1)", question: "Watashi ___ gakusei desu. (Ben öğrenciyim.)", options: ["wa", "ga", "wo", "ni"], answer: 0 },
      { id: "ja_pt2", level: "A1", weight: 1, category: "Kelime Bilgisi (A1)", question: "\"Arigatou\" (ありがとう) ifadesinin anlamı nedir?", options: ["Görüşürüz", "Teşekkür ederim", "Özür dilerim", "Günaydın"], answer: 1 },
      { id: "ja_pt3", level: "A2", weight: 2, category: "Nesne Eki (A2)", question: "Mainichi nihongo ___ benkyou shimasu. (Her gün Japonca çalışırım.)", options: ["wa", "de", "wo", "ka"], answer: 2 },
      { id: "ja_pt4", level: "A2", weight: 2, category: "Geçmiş Zaman (A2)", question: "Kinou eiga wo ___ . (Dün film izledim.)", options: ["mimasu", "mimashita", "mimasen", "miru"], answer: 1 },
      { id: "ja_pt5", level: "B1", weight: 3, category: "İstek Kipi (B1)", question: "Nihon ni ___ desu. (Japonya'ya gitmek istiyorum.)", options: ["ikitai", "ikimasu", "itta", "ikimasen"], answer: 0 },
      { id: "ja_pt6", level: "B1", weight: 3, category: "Neden Bağlacı (B1)", question: "Jikan ga nai ___, isogimasu. (Vaktim olmadığı için acele ediyorum.)", options: ["kara", "keredo", "demo", "made"], answer: 0 },
      { id: "ja_pt7", level: "B2", weight: 4, category: "Deneyim Kalıbı (B2)", question: "Fujisan wo mita koto ___ arimasu ka? (Hiç Fuji Dağı'nı gördün mü?)", options: ["wo", "ni", "ga", "de"], answer: 2 },
      { id: "ja_pt8", level: "B2", weight: 4, category: "Zıtlık Bağlacı (B2)", question: "Ame ga futte iru ___, dekakemashita. (Yağmur yağmasına rağmen dışarı çıktık.)", options: ["kara", "noni", "node", "tame"], answer: 1 }
    ],
    VOCAB: {
      A1: [
        { word: "Tomodachi (友達)", pos: "isim", phonetic: "to-mo-da-chi", tr: "Arkadaş", enEx: "Watashi no tomodachi wa shinsetsu desu.", trEx: "Arkadaşım çok naziktir.", speakText: "ともだち。わたしのともだちはしんせつです。" },
        { word: "Gakkou (学校)", pos: "isim", phonetic: "gak-kou", tr: "Okul", enEx: "Mainichi gakkou ni ikimasu.", trEx: "Her gün okula giderim.", speakText: "がっこう。まいにちがっこうにいきます。" },
        { word: "Hon (本)", pos: "isim", phonetic: "hon", tr: "Kitap", enEx: "Omoshiroi hon wo yomimasu.", trEx: "İlginç bir kitap okuyorum.", speakText: "ほん。おもしろいほんをよみます。" },
        { word: "Mizu (水)", pos: "isim", phonetic: "mi-zu", tr: "Su", enEx: "Mizu wo nomimasu.", trEx: "Su içiyorum.", speakText: "みず。みずをのみます。" },
        { word: "Asa (朝)", pos: "isim", phonetic: "a-sa", tr: "Sabah", enEx: "Asa shichi-ji ni okimasu.", trEx: "Sabah saat yedide kalkarım.", speakText: "あさ。あさしちじにおきます。" },
        { word: "Sensei (先生)", pos: "isim", phonetic: "sen-sei", tr: "Öğretmen", enEx: "Sensei wa yasashii desu.", trEx: "Öğretmen naziktir.", speakText: "せんせい。せんせいはやさしいです。" },
        { word: "Tanoshii (楽しい)", pos: "sıfat", phonetic: "ta-no-shii", tr: "Eğlenceli, keyifli", enEx: "Nihongo wa totemo tanoshii desu.", trEx: "Japonca çok eğlencelidir.", speakText: "たのしい。にほんごはとてもたのしいです。" },
        { word: "Itsumo (いつも)", pos: "zarf", phonetic: "i-tsu-mo", tr: "Her zaman", enEx: "Itsumo benkyou shimasu.", trEx: "Her zaman ders çalışırım.", speakText: "いつも。いつもべんきょうします。" }
      ],
      A2: [
        { word: "Ryokou (旅行)", pos: "isim", phonetic: "ryo-kou", tr: "Seyahat, yolculuk", enEx: "Natsu ni Kyoto e ryokou shimasu.", trEx: "Yazın Kyoto'ya seyahat edeceğim.", speakText: "りょこう。なつにきょうとへりょこうします。" },
        { word: "Kimeru (決める)", pos: "fiil", phonetic: "ki-me-ru", tr: "Karar vermek", enEx: "Yotei wo hayaku kimemasu.", trEx: "Plana hızlıca karar vereceğim.", speakText: "きめる。よていをはやくきめます。" },
        { word: "Kenkou (健康)", pos: "isim", phonetic: "ken-kou", tr: "Sağlık", enEx: "Undou wa kenkou ni ii desu.", trEx: "Egzersiz sağlığa iyidir.", speakText: "けんこう。うんどうはけんこうにいいです。" },
        { word: "Takai (高い)", pos: "sıfat", phonetic: "ta-kai", tr: "Pahalı / Yüksek", enEx: "Kono kaban wa sukoshi takai desu.", trEx: "Bu çanta biraz pahalı.", speakText: "たかい。このかばんはすこしたかいです。" },
        { word: "Junbi (準備)", pos: "isim", phonetic: "jun-bi", tr: "Hazırlık", enEx: "Shiken no junbi wo shimasu.", trEx: "Sınava hazırlık yapıyorum.", speakText: "じゅんび。しけんのじゅんびをします。" },
        { word: "Oboeru (覚える)", pos: "fiil", phonetic: "o-bo-e-ru", tr: "Hatırlamak, ezberlemek", enEx: "Atarashii kotoba wo oboemasu.", trEx: "Yeni kelimeler öğrenip aklımda tutuyorum.", speakText: "おぼえる。あたらしいことばをおぼえます。" },
        { word: "Tenki (天気)", pos: "isim", phonetic: "ten-ki", tr: "Hava durumu", enEx: "Kyou wa ii tenki desu ne.", trEx: "Bugün hava güzel değil mi?", speakText: "てんき。きょうはいいてんきですね。" },
        { word: "Yotei (予定)", pos: "isim", phonetic: "yo-tei", tr: "Plan, program", enEx: "Shuumatsu no yotei ga arimasu.", trEx: "Hafta sonu planım var.", speakText: "よてい。しゅうまつのよていがあります。" }
      ],
      B1: [
        { word: "Kankyou (環境)", pos: "isim", phonetic: "kan-kyou", tr: "Çevre", enEx: "Kankyou wo mamoru koto ga taisetsu desu.", trEx: "Çevreyi korumak önemlidir.", speakText: "かんきょう。かんきょうをまもることがたいせつです。" },
        { word: "Keiken (経験)", pos: "isim", phonetic: "kei-ken", tr: "Deneyim, tecrübe", enEx: "Subarashii keiken ni narimashita.", trEx: "Harika bir deneyim oldu.", speakText: "けいけん。すばらしいけいけんになりました。" },
        { word: "Kaiketsu (解決)", pos: "isim", phonetic: "kai-ke-tsu", tr: "Çözüm", enEx: "Mondai wo kaiketsu shimashita.", trEx: "Sorunu çözdük.", speakText: "かいけつ。もんだいをかいけつしました。" },
        { word: "Kikai (機会)", pos: "isim", phonetic: "ki-kai", tr: "Fırsat", enEx: "Ii kikai ga areba chousen shimasu.", trEx: "İyi bir fırsat olursa denerim.", speakText: "きかい。いいきかいがあればちょうせんします。" },
        { word: "Tassei (達成)", pos: "isim", phonetic: "tas-sei", tr: "Başarı, hedefe ulaşma", enEx: "Mokuhyou wo tassei shimashita.", trEx: "Hedefe ulaştım.", speakText: "たっせい。もくひょうをたっせいしました。" },
        { word: "Doryoku (努力)", pos: "isim", phonetic: "do-ryo-ku", tr: "Çaba, gayret", enEx: "Mainichi no doryoku ga daiji desu.", trEx: "Günlük çaba önemlidir.", speakText: "どりょく。まいにちのどりょくがだいじです。" },
        { word: "Kouka (効果)", pos: "isim", phonetic: "kou-ka", tr: "Etki, verim", enEx: "Kono houhou wa kouka ga arimasu.", trEx: "Bu yöntemin etkisi vardır.", speakText: "こうか。このほうほうはこうかがあります。" },
        { word: "Sekinin (責任)", pos: "isim", phonetic: "se-ki-nin", tr: "Sorumluluk", enEx: "Jibun no sekinin wo hatashimasu.", trEx: "Kendi sorumluluğumu yerine getiriyorum.", speakText: "せきにん。じぶんのせきにんをはたします。" }
      ],
      B2: [
        { word: "Jizokukanou (持続可能)", pos: "sıfat", phonetic: "ji-zo-ku-ka-nou", tr: "Sürdürülebilir", enEx: "Jizokukanou na shakai wo mezasu.", trEx: "Sürdürülebilir bir toplum hedefleniyor.", speakText: "じぞくかのう。じぞくかのうなしゃかいをめざす。" },
        { word: "Hyouka (評価)", pos: "isim", phonetic: "hyou-ka", tr: "Değerlendirme", enEx: "Kekka wo seikaku ni hyouka shimasu.", trEx: "Sonuçları doğru değerlendiriyoruz.", speakText: "ひょうか。けっかをせいかくにひょうかします。" },
        { word: "Kubetsu (区別)", pos: "isim", phonetic: "ku-be-tsu", tr: "Ayırt etme", enEx: "Jijitsu to iken wo kubetsu shimasu.", trEx: "Gerçeklerle görüşleri ayırt ediyoruz.", speakText: "くべつ。じじつといけんをくべつします。" },
        { word: "Kyouryoku (協力)", pos: "isim", phonetic: "kyou-ryo-ku", tr: "İş birliği", enEx: "Chiimu de kyouryoku shite susumimasu.", trEx: "Takım olarak iş birliği yapıp ilerliyoruz.", speakText: "きょうりょく。ちーむできょうりょくしてすすみます。" },
        { word: "Shiten (視点)", pos: "isim", phonetic: "shi-ten", tr: "Bakış açısı", enEx: "Atarashii shiten kara kangaemashou.", trEx: "Yeni bir bakış açısından düşünelim.", speakText: "してん。あたらしいしてんからかんがえましょう。" },
        { word: "Juuyou (重要)", pos: "sıfat", phonetic: "juu-you", tr: "Önemli, kritik", enEx: "Kono kenkyuu wa hijou ni juuyou desu.", trEx: "Bu araştırma son derece önemlidir.", speakText: "じゅうよう。このけんきゅうはひじょうにじゅうようです。" },
        { word: "Shikashi (しかし)", pos: "bağlaç", phonetic: "shi-ka-shi", tr: "Ancak, buna rağmen", enEx: "Muzukashikatta, shikashi goukaku shita.", trEx: "Zordu ancak sınavı geçtim.", speakText: "しかし。むずかしかった、しかしごうかくした。" },
        { word: "Hitsuzen (必然)", pos: "isim", phonetic: "hi-tsu-zen", tr: "Kaçınılmazlık", enEx: "Henka wa hitsuzen no nagare desu.", trEx: "Değişim kaçınılmaz bir akıştır.", speakText: "ひつぜん。へんかはひつぜんのながれです。" }
      ]
    },
    GRAMMAR: {
      A1: [
        { q: "Watashi ___ koukou-sei desu. (Ben lise öğrencisiyim.)", options: ["wa", "wo", "ni", "de"], answer: 0, explanation: "Cümle konusunu ('ben') belirtmek için 'wa' (は) edatı kullanılır." },
        { q: "Kore wa nihongo ___ hon desu. (Bu bir Japonca kitabıdır.)", options: ["wa", "no", "ka", "to"], answer: 1, explanation: "İsim tamlaması ('Japonca'nın kitabı') kurmak için 'no' (の) edatı kullanılır." },
        { q: "Anata wa gakusei desu ___? (Sen öğrenci misin?)", options: ["wa", "ne", "ka", "yo"], answer: 2, explanation: "Cümle sonuna eklenen 'ka' (か) soru anlamı verir." },
        { q: "Mainichi mizu ___ nomimasu. (Her gün su içerim.)", options: ["wo", "ni", "wa", "kara"], answer: 0, explanation: "Belirtili nesneyi ('suyu') göstermek için 'wo' (を) edatı kullanılır." },
        { q: "Gakkou ___ ikimasu. (Okula gidiyorum.)", options: ["wo", "ni", "wa", "no"], answer: 1, explanation: "Gidilen yönü ('okula') belirtmek için 'ni' (に) veya 'e' (へ) kullanılır." }
      ],
      A2: [
        { q: "Kinou tomodachi to eiga wo ___. (Dün arkadaşımla film izledim.)", options: ["mimasu", "mimashita", "miru", "mimasen"], answer: 1, explanation: "'Kinou' (dün) geçmiş zaman olduğundan fiil '-mashita' ile biter: mimashita." },
        { q: "Kono hon wa totemo ___. (Bu kitap çok ilginçti.)", options: ["omoshiroi desu", "omoshirokatta desu", "omoshiroikunai", "omoshiroi da"], answer: 1, explanation: "'-i' sıfatlarının geçmiş hali '-katta desu' olur: omoshirokatta desu." },
        { q: "Toshokan ___ benkyou shimasu. (Kütüphanede ders çalışıyorum.)", options: ["ni", "de", "wo", "wa"], answer: 1, explanation: "Bir eylemin yapıldığı yeri ('kütüphanede') belirtirken 'de' (で) kullanılır." },
        { q: "Shuumatsu wa kaimono ni ___. (Hafta sonu alışverişe gideceğim.)", options: ["ikimasu", "ikimashita", "ikimasen deshita", "itta"], answer: 0, explanation: "Gelecek planlar ve alışkanlıklar Japoncada '-masu' (ikimasu) ile ifade edilir." },
        { q: "Watashi wa eigo ___ nihongo ga suki desu. (İngilizce ve Japoncayı severim.)", options: ["to", "wa", "wo", "ni"], answer: 0, explanation: "İki ismi 've' anlamında bağlarken 'to' (と) kullanılır." }
      ],
      B1: [
        { q: "Ashita Kyoto ni ___ desu. (Yarın Kyoto'ya gitmek istiyorum.)", options: ["ikitai", "ikimasu", "itta", "ikou"], answer: 0, explanation: "Fiil köküne '-tai desu' eklenerek istek ('gitmek istiyorum') bildirilir: ikitai desu." },
        { q: "Ame ga futte iru ___, kasa wo motte ikimasu. (Yağmur yağdığı için şemsiye götürüyorum.)", options: ["kara", "keredo", "demo", "made"], answer: 0, explanation: "'kara' (から) sebep-sonuç ('-dığı için') bildirir." },
        { q: "Mainichi renshuu ___ koto ga taisetsu desu. (Her gün pratik yapmak önemlidir.)", options: ["suru", "shite", "shita", "shi"], answer: 0, explanation: "'Fiil (sözlük formu) + koto ga' kalıbı fiili isimleştirir ('yapmak')." },
        { q: "Koko de shashin wo ___ mo ii desu ka? (Burada fotoğraf çekebilir miyim?)", options: ["toru", "totte", "totta", "torimasu"], answer: 1, explanation: "İzin isterken 'te-formu + mo ii desu ka' (totte mo ii desu ka) kullanılır." },
        { q: "Nihongo ga sukoshi hanasu koto ___ dekimasu. (Biraz Japonca konuşabiliyorum.)", options: ["wo", "ga", "wa", "ni"], answer: 1, explanation: "Yeterlilik kalıbı 'koto ga dekimasu' her zaman 'ga' (が) edatıyla kurulur." }
      ],
      B2: [
        { q: "Fujisan ni nobotta koto ___ arimasu. (Fuji Dağı'na tırmanmışlığım var.)", options: ["wo", "ga", "ni", "de"], answer: 1, explanation: "Geçmiş deneyimi anlatan 'ta-form + koto ga arimasu' kalıbı 'ga' alır." },
        { q: "Isogashii ___, mainichi go-fun dake benkyou shimasu. (Meşgul olmama rağmen her gün 5 dk çalışırım.)", options: ["kara", "noni", "node", "tame"], answer: 1, explanation: "'noni' (なのに / のに) beklenmedik zıtlık ('-e rağmen') anlamı katar." },
        { q: "Kono mondai wa kantan ni ___ sou desu. (Bu sorun kolayca çözülecek gibi görünüyor.)", options: ["kaiketsu deki", "kaiketsu suru", "kaiketsu shita", "kaiketsu shite"], answer: 0, explanation: "'-masu' kökü + 'sou desu' ('-ecek gibi görünüyor') yapısında yeterlilik kökü 'deki' kullanılır." },
        { q: "Mokuhyou wo tassei suru ___ ni, keikaku wo tatemashita. (Hedefe ulaşmak için plan yaptım.)", options: ["tame", "koto", "mono", "hazu"], answer: 0, explanation: "'tame ni' (ために) amaç ('ulaşmak için') bildiren bağlaçtır." },
        { q: "Sensei no hanashi ni yoru ___, shiken wa raishuu da sou desu. (Öğretmene göre sınav haftaya imiş.)", options: ["to", "wa", "ga", "de"], answer: 0, explanation: "'... ni yoru to' ('... -e göre') bilgi kaynağı aktarma kalıbıdır." }
      ]
    },
    SENTENCES: {
      A1: [
        { tr: "Ben öğrenciyim.", en: "Watashi wa gakusei desu", extras: ["ga"], speakText: "わたしはがくせいです。" },
        { tr: "Her gün okula giderim.", en: "Mainichi gakkou ni ikimasu", extras: ["wo"], speakText: "まいにちがっこうにいきます。" },
        { tr: "İlginç bir kitap okuyorum.", en: "Omoshiroi hon wo yomimasu", extras: ["nomimasu"], speakText: "おもしろいほんをよみます。" },
        { tr: "Japonca çok eğlencelidir.", en: "Nihongo wa totemo tanoshii desu", extras: ["mizu"], speakText: "にほんごはとてもたのしいです。" }
      ],
      A2: [
        { tr: "Dün arkadaşlarımla film izledim.", en: "Kinou tomodachi to eiga wo mimashita", extras: ["mimasu"], speakText: "きのうともだちとえいがをみました。" },
        { tr: "Sınava hazırlık yapıyorum.", en: "Shiken no junbi wo shimasu", extras: ["wa"], speakText: "しけんのじゅんびをします。" },
        { tr: "Egzersiz sağlığa iyidir.", en: "Undou wa kenkou ni ii desu", extras: ["wo"], speakText: "うんどうはけんこうにいいです。" },
        { tr: "Yeni kelimeler öğreniyorum.", en: "Atarashii kotoba wo oboemasu", extras: ["takai"], speakText: "あたらしいことばをおぼえます。" }
      ],
      B1: [
        { tr: "Kyoto'ya gitmek istiyorum.", en: "Kyoto ni ikitai desu", extras: ["ikimasu"], speakText: "きょうとにいきたいです。" },
        { tr: "Çevreyi korumak önemlidir.", en: "Kankyou wo mamoru koto ga taisetsu desu", extras: ["wa"], speakText: "かんきょうをまもることがたいせつです。" },
        { tr: "Günlük çaba önemlidir.", en: "Mainichi no doryoku ga daiji desu", extras: ["wo"], speakText: "まいにちのどりょくがだいじです。" },
        { tr: "Hedefime ulaştım.", en: "Mokuhyou wo tassei shimashita", extras: ["shimasu"], speakText: "もくひょうをたっせいしました。" }
      ],
      B2: [
        { tr: "Fuji Dağı'na tırmanmışlığım var.", en: "Fujisan ni nobotta koto ga arimasu", extras: ["wo"], speakText: "ふじさんにのぼったことがあります。" },
        { tr: "Gerçeklerle görüşleri ayırt ediyoruz.", en: "Jijitsu to iken wo kubetsu shimasu", extras: ["de"], speakText: "じじつといけんをくべつします。" },
        { tr: "Yeni bir bakış açısından düşünelim.", en: "Atarashii shiten kara kangaemashou", extras: ["made"], speakText: "あたらしいしてんからかんがえましょう。" },
        { tr: "Takım olarak iş birliği yapıyoruz.", en: "Chiimu de kyouryoku shimasu", extras: ["ni"], speakText: "ちーむできょうりょくします。" }
      ]
    },
    LISTENING: {
      A1: [
        { audio: "おはようございます。わたしはケンジです。", displayText: "Ohayou gozaimasu. Watashi wa Kenji desu.", question: "Konuşmacı ne diyor?", options: ["İyi geceler, ben Kenji.", "Günaydın, ben Kenji.", "Hoşça kal, ben Kenji.", "Teşekkürler, ben Kenji."], answer: 1 },
        { audio: "まいにちみずをのみます。", displayText: "Mainichi mizu wo nomimasu.", question: "Her gün ne içiyor?", options: ["Süt", "Çay", "Su", "Kahve"], answer: 2 },
        { audio: "わたしのがっこうはおおきいです。", displayText: "Watashi no gakkou wa ookii desu.", question: "Okulu nasıl?", options: ["Küçük", "Büyük", "Eski", "Uzak"], answer: 1 },
        { audio: "にほんごはとてもたのしいです。", displayText: "Nihongo wa totemo tanoshii desu.", question: "Japonca hakkında ne düşünüyor?", options: ["Çok zor", "Çok eğlenceli", "Çok kısa", "Çok sıkıcı"], answer: 1 }
      ],
      A2: [
        { audio: "きのうとしょかんでほんをよみました。", displayText: "Kinou toshokan de hon wo yomimashita.", question: "Dün kütüphanede ne yaptı?", options: ["Uyudu", "Kitap okudu", "Müzik dinledi", "Yemek yedi"], answer: 1 },
        { audio: "あしたしけんのじゅんびをします。", displayText: "Ashita shiken no junbi wo shimasu.", question: "Yarın ne yapacak?", options: ["Tatile çıkacak", "Sınava hazırlık yapacak", "Sinemaya gidecek", "Alışveriş yapacak"], answer: 1 },
        { audio: "すみません、もうすこしゆっくりはなしてください。", displayText: "Sumimasen, mou sukoshi yukkuri hanashite kudasai.", question: "Konuşmacı ne rica ediyor?", options: ["Biraz daha yavaş konuşmayı", "Daha yüksek sesle okumayı", "Tekrar yazmayı", "Beklemeyi"], answer: 0 },
        { audio: "うんどうはけんこうにいいです。", displayText: "Undou wa kenkou ni ii desu.", question: "Sağlığa iyi gelen nedir?", options: ["Geç uyumak", "Egzersiz", "Fazla şeker", "Oyun"], answer: 1 }
      ],
      B1: [
        { audio: "らいねんにほんへいきたいです。", displayText: "Rainen Nihon e ikitai desu.", question: "Gelecek yıl nereye gitmek istiyor?", options: ["Almanya'ya", "Japonya'ya", "Fransa'ya", "İspanya'ya"], answer: 1 },
        { audio: "かんきょうをまもることはわたしたちのせきにんです。", displayText: "Kankyou wo mamoru koto wa watashitachi no sekinin desu.", question: "Bizim sorumluluğumuz olan nedir?", options: ["Çevreyi korumak", "Trafiği artırmak", "Okulu kapatmak", "Çok uyumak"], answer: 0 },
        { audio: "まいにちのどりょくで、もくひょうをたっせいできます。", displayText: "Mainichi no doryoku de, mokuhyou wo tassei dekimasu.", question: "Günlük çaba ile ne yapılabilir?", options: ["Hedefe ulaşılabilir", "Vakit kaybedilir", "Hata artar", "Yorulunur"], answer: 0 },
        { audio: "こんどのしゅうまつにいいきかいがあります。", displayText: "Kondo no shuumatsu ni ii kikai ga arimasu.", question: "Bu hafta sonu ne var?", options: ["Zor bir sınav", "İyi bir fırsat", "Uzun bir ödev", "Yağmurlu hava"], answer: 1 }
      ],
      B2: [
        { audio: "じじつとこじんのいけんをくべつすることがじゅうようです。", displayText: "Jijitsu to kojin no iken wo kubetsu suru koto ga juuyou desu.", question: "Neyi ayırt etmek önemlidir?", options: ["Gerçeklerle kişisel görüşleri", "Eski ve yeni kitapları", "Kısa ve uzun cümleleri", "Renkleri"], answer: 0 },
        { audio: "ちーむできょうりょくして、あたらしいかいけつをみつけました。", displayText: "Chiimu de kyouryoku shite, atarashii kaiketsu wo mitsukemashita.", question: "Takım halinde iş birliği yaparak ne buldular?", options: ["Yeni bir çözüm", "Eski bir harita", "Uzun bir tatil", "Büyük bir hata"], answer: 0 },
        { audio: "じぞくかのうなしゃかいをつくることがひつようです。", displayText: "Jizokukanou na shakai wo tsukuru koto ga hitsuyou desu.", question: "Nasıl bir toplum kurmak gerekiyor?", options: ["Gürültülü", "Sürdürülebilir", "Pahalı", "Yavaş"], answer: 1 },
        { audio: "あたらしいしてんからかんがえると、まなびがふかまります。", displayText: "Atarashii shiten kara kangaeru to, manabi ga fukamarimasu.", question: "Yeni bir bakış açısından düşünmek ne sağlar?", options: ["Öğrenmeyi derinleştirir", "Dikkati dağıtır", "Zamanı durdurur", "Unutmayı artırır"], answer: 0 }
      ]
    },
    READINGS: {
      A1: [{
        title: "Haruka no Ichinichi (はるかのいちにち)",
        passage: "Haruka wa juu-go-sai no gakusei desu. Mainichi asa shichi-ji ni okimasu. Asagohan no ato de, tomodachi to gakkou ni ikimasu. Haruka wa hon wo yomu koto ga daisuki desu. (Haruka 15 yaşında bir öğrencidir. Her sabah 7'de kalkar, kahvaltıdan sonra arkadaşıyla okula gider ve kitap okumayı çok sever.)",
        speakText: "はるかはじゅうごさいのがくせいです。まいにちあさしちじにおきます。あさごはんのあとで、ともだちとがっこうにいきます。はるかはほんをよむことがだいすきです。",
        questions: [
          { q: "Haruka kiminle okula gidiyor?", options: ["Yalnız", "Arkadaşıyla (tomodachi to)", "Öğretmeniyle", "Kardeşiyle"], answer: 1, explanation: "Metinde 'tomodachi to gakkou ni ikimasu' (arkadaşıyla okula gider) yazıyor." },
          { q: "Haruka ne yapmayı çok seviyor?", options: ["Televizyon izlemeyi", "Kitap okumayı (hon wo yomu)", "Futbol oynamayı", "Yüzmeyi"], answer: 1, explanation: "'hon wo yomu koto ga daisuki desu' kitap okumayı çok sevdiğini gösterir." }
        ]
      }],
      A2: [{
        title: "Mainichi Juppun (まいにちじゅっぷん)",
        passage: "Gaikokugo wo oboeru tame ni wa, mainichi mijikai jikan demo benkyou suru hou ga ii desu. Mai-nichi juppun dake atarashii kotoba wo renshuu suru to, shizen ni oboeraremasu.",
        speakText: "がいこくごをおぼえるためには、まいにちみじかいじかんでもべんきょうするほうがいいです。まいにちじゅっぷんだけあたらしいことばをれんしゅうすると、しぜんにおぼえられます。",
        questions: [
          { q: "Yabancı dil öğrenmek için en iyisi nedir?", options: ["Ayda bir çalışmak", "Her gün kısa süre de olsa çalışmak", "Hiç tekrar etmemek", "Sadece müzik dinlemek"], answer: 1, explanation: "Her gün kısa bir süre de olsa çalışmanın daha iyi olduğu belirtiliyor." },
          { q: "Günde sadece 10 dakika pratik yapınca ne olur?", options: ["Kelimeler doğal olarak akılda kalır", "Yorgunluk artar", "Sınav iptal olur", "Hız yavaşlar"], answer: 0, explanation: "'shizen ni oboeraremasu' (doğal olarak ezberlenir/akılda kalır) yazmaktadır." }
        ]
      }],
      B1: [{
        title: "Koukishin no Chikara (こうきしんのちから)",
        passage: "Koukishin ga aru to, watashitachi no nou wa motto hayaku manabimasu. Ongaku ya supoutsu nado, jibun no suki na koto to nihongo wo musubitsukeru to, benkyou ga tanoshiku narimasu.",
        speakText: "こうきしんがあると、わたしたちののうはもっとはやくまなびます。おんがくやすぽーつなど、じぶんのすきなこととにほんごをむすびつけると、べんきょうがたのしくなります。",
        questions: [
          { q: "Merak (koukishin) olduğunda beyin nasıl öğrenir?", options: ["Daha yavaş", "Daha hızlı (motto hayaku)", "Daha az", "Sadece gece"], answer: 1, explanation: "'nou wa motto hayaku manabimasu' (beyin daha hızlı öğrenir) ifadesi geçiyor." },
          { q: "Çalışmayı eğlenceli hale getirmek için ne öneriliyor?", options: ["Japoncayı sevilen hobilerle bağdaştırmak", "Zor kelimeleri atlamak", "Sadece ezber yapmak", "Mola vermemek"], answer: 0, explanation: "Müzik veya spor gibi sevilen şeylerle Japoncayı birleştirmek öneriliyor." }
        ]
      }],
      B2: [{
        title: "Jizokukanou na Manabi (じぞくかのうなまなび)",
        passage: "Shiken no mae ni ichido ni benkyou suru yori, aida wo akete kurikaesu hou ga kioku ni nokorimasu. Chiisana doryoku wo tsuzukeru koto de, tashika na gogakuryoku ga mi ni tsukimasu.",
        speakText: "しけんのまえにいちどにべんきょうするより、あいたをあけてくりかえすほうがきおくにのこります。ちいさなどりょくをつづけることで、たしかなごがくりょくがみにつきます。",
        questions: [
          { q: "Sınavdan önce bir kerede çalışmaya göre hafızada daha çok ne kalır?", options: ["Aralıklı tekrar etmek (aida wo akete kurikaesu)", "Hiç okumamak", "Sadece başlıkları ezberlemek", "Uyumamak"], answer: 0, explanation: "Aralıklar bırakarak tekrar etmenin hafızada daha kalıcı olduğu vurgulanır." },
          { q: "Küçük çabaları sürdürmek ne kazandırır?", options: ["Sağlam dil yeteneği (tashika na gogakuryoku)", "Stres", "Unutkanlık", "Zaman kaybı"], answer: 0, explanation: "Son cümlede sağlam bir dil yeteneği kazanılacağı belirtiliyor." }
        ]
      }]
    }
  };

  const EXTRA_DATA = {
    de: DE_DATA,
    es: ES_DATA,
    fr: FR_DATA,
    ja: JA_DATA
  };

  function getLanguage(langId) {
    return LANGUAGES[langId] || LANGUAGES.en;
  }

  function getPlacementTest(langId) {
    if (langId === "en") return C.PLACEMENT_TEST;
    return (EXTRA_DATA[langId] && EXTRA_DATA[langId].PLACEMENT) || C.PLACEMENT_TEST;
  }

  function evaluatePlacement(langId, correctCount, weightedScore, gradeId) {
    if (langId === "en") {
      return C.evaluatePlacement(correctCount, weightedScore, gradeId);
    }
    let level = "A1";
    if (weightedScore >= 15) level = "B2";
    else if (weightedScore >= 10) level = "B1";
    else if (weightedScore >= 5) level = "A2";
    else level = "A1";

    if (gradeId === "ilkokul" && level === "B2" && correctCount < 7) {
      level = "B1";
    }
    return level;
  }

  function getVocab(langId, level) {
    if (langId === "en") return C.VOCAB[level] || C.VOCAB.A1;
    const bank = EXTRA_DATA[langId] && EXTRA_DATA[langId].VOCAB;
    return (bank && (bank[level] || bank.A1)) || [];
  }

  function getAllVocabForLang(langId) {
    const langInfo = getLanguage(langId);
    return ["A1", "A2", "B1", "B2"].flatMap((lvl) =>
      getVocab(langId, lvl).map((w) => ({
        ...w,
        level: lvl,
        lang: langId,
        speechLang: langInfo.speechLang
      }))
    );
  }

  function getGrammar(langId, level) {
    if (langId === "en") return C.GRAMMAR[level] || C.GRAMMAR.A1;
    const bank = EXTRA_DATA[langId] && EXTRA_DATA[langId].GRAMMAR;
    return (bank && (bank[level] || bank.A1)) || [];
  }

  function getSentences(langId, level) {
    if (langId === "en") return C.SENTENCES[level] || C.SENTENCES.A1;
    const bank = EXTRA_DATA[langId] && EXTRA_DATA[langId].SENTENCES;
    return (bank && (bank[level] || bank.A1)) || [];
  }

  function getListening(langId, level) {
    if (langId === "en") return C.LISTENING[level] || C.LISTENING.A1;
    const bank = EXTRA_DATA[langId] && EXTRA_DATA[langId].LISTENING;
    return (bank && (bank[level] || bank.A1)) || [];
  }

  function getReadings(langId, level) {
    if (langId === "en") return C.READINGS[level] || C.READINGS.A1;
    const bank = EXTRA_DATA[langId] && EXTRA_DATA[langId].READINGS;
    return (bank && (bank[level] || bank.A1)) || [];
  }

  function getDailyPlan(langId, level, gradeId, dateStr) {
    const langInfo = getLanguage(langId);
    const gradeInfo = C.GRADES[gradeId] || C.GRADES.lise_9_10;
    const lvlInfo = C.LEVELS[level] || C.LEVELS.A1;
    const seed = C.hashDate(dateStr + "_" + langId + "_" + level);

    return [
      {
        id: `daily_${langId}_vocab`,
        type: "vocab",
        langId,
        speechLang: langInfo.speechLang,
        icon: "🃏",
        title: `${langInfo.flag} Günün ${langInfo.name} Kelimeleri`,
        desc: `${lvlInfo.code} düzeyinde 5 yeni ${langInfo.name} kelimeyi dinle, öğren ve eşleştir.`,
        xp: 20,
        duration: "3 dk",
        level,
        seed: seed + 1
      },
      {
        id: `daily_${langId}_grammar`,
        type: "grammar",
        langId,
        speechLang: langInfo.speechLang,
        icon: "✍️",
        title: `${langInfo.name} Dilbilgisi`,
        desc: `${gradeInfo.shortLabel} hedefine uygun ${lvlInfo.code} seviyesi dilbilgisi soruları.`,
        xp: 25,
        duration: "4 dk",
        level,
        seed: seed + 2
      },
      {
        id: `daily_${langId}_sentence`,
        type: "sentence",
        langId,
        speechLang: langInfo.speechLang,
        icon: "🧩",
        title: `${langInfo.name} Cümle Kurma`,
        desc: `Türkçe cümleleri doğru ${langInfo.name} kelime sırasıyla oluştur.`,
        xp: 25,
        duration: "4 dk",
        level,
        seed: seed + 3
      },
      {
        id: `daily_${langId}_listening`,
        type: "listening",
        langId,
        speechLang: langInfo.speechLang,
        icon: "🎧",
        title: `${langInfo.name} Dinleme & Anlama`,
        desc: `${langInfo.name} telaffuzları dinleyerek doğru anlamı yakala.`,
        xp: 20,
        duration: "3 dk",
        level,
        seed: seed + 4
      },
      {
        id: `daily_${langId}_reading`,
        type: "reading",
        langId,
        speechLang: langInfo.speechLang,
        icon: "📖",
        title: `${langInfo.name} Okuma Parçası`,
        desc: `${lvlInfo.code} seviyesinde kısa ${langInfo.name} metni oku ve soruları yanıtla.`,
        xp: 30,
        duration: "5 dk",
        level,
        seed: seed + 5
      }
    ];
  }

  function getWordOfTheDay(langId, level, dateStr) {
    const list = getVocab(langId, level);
    const seed = C.hashDate("wotd_" + dateStr + "_" + langId + "_" + level);
    return list[seed % list.length];
  }

  return {
    LANGUAGES,
    LANGUAGE_ORDER,
    getLanguage,
    getPlacementTest,
    evaluatePlacement,
    getVocab,
    getAllVocabForLang,
    getGrammar,
    getSentences,
    getListening,
    getReadings,
    getDailyPlan,
    getWordOfTheDay
  };
})();
