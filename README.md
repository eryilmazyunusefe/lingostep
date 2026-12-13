# 🎓 LingoStep — Çoklu Dil & Okul Dersleri Çalışma Uygulaması (PWA)

LingoStep, kullanıcıya ilk girişte sınıf düzeyini, öğrenmek istediği dili ve bilgi seviyesini soran; seviyesine uygun **günlük dil etkinlikleri** ve **okul dersi çalışmaları** sunan, tüm ilerlemeyi **otomatik kaydeden**, **Daily Streak (Günlük Seri)** takibi yapan ve hem **mobil** hem **bilgisayarda** uygulama gibi çalışıp otomatik güncellenen bir eğitim uygulamasıdır.

---

## ✨ Neler Var?

### 🌐 5 Yabancı Dil Desteği (A1 – B2)
- 🇬🇧 **İngilizce (English)**
- 🇩🇪 **Almanca (Deutsch)**
- 🇪🇸 **İspanyolca (Español)**
- 🇫🇷 **Fransızca (Français)**
- 🇯🇵 **Japonca (日本語 — Romaji + Kana + Japonca seslendirme)**

Her dil için ayrı seviye belirleme testi, her dile özel günlük 5 etkinlik (**Kelime Kartları, Dilbilgisi, Cümle Kurma, Dinleme & Anlama, Okuma Parçası**), ilgili dilde sesli telaffuz (`Web Speech API`) ve çok dilli **Kelime Defterim**.

### 📚 7 Okul Dersi Merkezi (Sınıf Düzeyine Göre)
**İlkokul (1-4), Ortaokul (5-8), Lise (9-10), Lise (11-12 / YKS)** ve **Üniversite** seviyelerine özel:
- 📐 **Matematik**
- 🔬 **Fizik & Fen**
- ⚗️ **Kimya**
- 🧬 **Biyoloji**
- 🏛️ **Tarih & Sosyal**
- 🌍 **Coğrafya**
- 📚 **Türkçe & Edebiyat**

Her derste **🃏 Kavram / Formül Kartları**, **📝 Konu Testi**, tüm derslerden **⚡ 7 Soruluk Karma Deneme**, günlük plana eklenen **Günün Dersi** görevi ve ders başarı istatistikleri.

### 🔥 Daily Streak, Otomatik Kayıt & PWA
- Günlük seri, en uzun seri rekoru, 7 günlük seri şeridi, 28 günlük aktivite takvimi, 8 rozet ve hata tekrarı (`localStorage` ile cihazda otomatik saklanır).
- Mobil (Android/iOS) ve masaüstüne uygulama olarak yüklenir; çevrimdışı modda bile çalışır.

---

## 🚀 GitHub Pages ile Yayınlama ve Güncelleme Rehberi

Proje `.nojekyll` dosyası ve göreli (`./`) yollar ile GitHub Pages'e %100 hazır gelir.

### 1. İlk Kez Yayınlama
1. GitHub'da **Public** yeni bir depo (*Repository*) oluştur (ör. `lingostep`).
2. Bu klasördeki **tüm dosya ve alt klasörleri** (`.nojekyll`, `index.html`, `manifest.webmanifest`, `sw.js`, `version.json`, `assets/`, `css/`, `js/`) depoya yükle:
   - **Tarayıcıdan:** Depoda *Add file → Upload files* de, klasörün içindeki tüm dosya ve klasörleri sürükleyip bırak, *Commit changes* butonuna bas.
   - **Veya Git CLI ile:**
     ```bash
     git init
     git add .
     git commit -m "LingoStep v1.2.0"
     git branch -M main
     git remote add origin https://github.com/KULLANICI_ADIN/lingostep.git
     git push -u origin main
     ```
3. Depoda **Settings → Pages** bölümüne gir:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → **Save**
4. 1–2 dakika içinde uygulaman `https://KULLANICI_ADIN.github.io/lingostep/` adresinde yayına girer! Bu linki arkadaşlarına gönderebilirsin.

### 2. Uygulamayı Güncellediğinde Arkadaşlarına Otomatik Gitmesi
Yeni kelime, ders sorusu veya özellik eklediğinde kullanıcıların uygulamayı yeniden yüklemesine gerek yoktur:
1. İstediğin dosya değişikliğini yap.
2. Şu **3 dosyadaki sürüm numarasını** bir artır (ör. `1.2.0` → `1.3.0`):
   - `version.json` → `"version": "1.3.0"`
   - `sw.js` → `const SW_VERSION = "1.3.0";`
   - `js/pwa.js` → `const APP_VERSION = "1.3.0";`
3. Değişiklikleri GitHub'a yükle (`Upload files` veya `git push`).

Arkadaşların uygulamayı açtığında yeni sürüm otomatik indirilir, önbellek yenilenir ve **kayıtlı Daily Streak / XP / kelimeleri silinmeden** güncellenmiş arayüzü görürler.
