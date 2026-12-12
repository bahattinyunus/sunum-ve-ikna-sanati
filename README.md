# Sunum ve İkna Sanatı (`sunum-ve-ikna-sanati`)

> **🌐 Canlı İnteraktif Eğitim Akademisi:** [https://sunum-ve-ikna-sanati.netlify.app](https://sunum-ve-ikna-sanati.netlify.app) *(8 Modül · 39 Ders · 100 Puanlık Rubrik · Prova Kronometresi · İkna Pusulası · 10 Soruluk Bilgi Sınavı)*

![Sunum ve İkna Sanatı — Karmaşıklığı Berraklığa ve Eyleme Dönüştürme](./assets/banner-hero.jpg)

> *"En iyi fikre, en sağlam koda veya en güçlü teknolojiye sahip olmanız; onu karşınızdakinin zihninde inşa edemediğiniz sürece bir anlam ifade etmez."*

> *"Karmaşık bir konuyu basitçe anlatamıyorsanız, onu yeterince iyi anlamamışsınız demektir."* — **Richard Feynman**

> *"İnsanlar söylediklerinizi unutabilir, yaptıklarınızı unutabilir; ama onlara ne hissettirdiğinizi ve zihinlerinde hangi resmi çizdiğinizi asla unutmazlar."*

---

## İçindekiler

- [Vizyon ve Temel Felsefe](#vizyon-ve-temel-felsefe)
- [Hızlı Senaryo Seçici](#hızlı-senaryo-seçici-yarın-sunumum-var-nereden-başlayayım)
- [Sayılarla ve Altın Eşikler ile Sunum Özeti](#sayılarla-ve-altın-eşiklerle-sunum-özeti)
- [İknanın Üç Temel Sütunu (Aristoteles Retoriği)](#iknanın-üç-temel-sütunu-aristoteles-retoriği)
- [5 Aşamalı Anlatı Mimarisi (Hikaye Kurgusu)](#5-aşamalı-anlatı-mimarisi-hikaye-kurgusu)
- [Sahne, Slayt ve Görsel Sadeleştirme](#sahne-slayt-ve-görsel-sadeleştirme)
- [Altın Kurallar vs. Anti-Pattern Atlası](#altın-kurallar-vs-anti-pattern-atlası)
- [Soru-Cevap Kalkanı ve Kriz Yönetimi](#soru-cevap-kalkanı-ve-kriz-yönetimi)
- [Prova, Sahne Kontrolü ve 7 Günlük Sprint](#prova-sahne-kontrolü-ve-7-günlük-sprint)
- [Depo Yapısı ve Modül Rehberi](#depo-yapısı)
- [Okuma Listesi ve Referanslar](#okuma-listesi-ve-referanslar)
- [Katkıda Bulunma ve Lisans](#katkıda-bulunma)

---

## Vizyon ve Temel Felsefe

Teknik derinliğe sahip pek çok insan, ürettiği değerin kendi kendine konuşacağını düşünür. Oysa gerçek dünyada en iyi teknoloji değil, **en iyi anlatılan, değeri en net kavranan ve güven uyandıran** teknoloji kazanır.

Bu depo; bir projeyi jüriye sunarken, bir ekibe vizyon çizerken, bir yatırımcıyı, müşteriyi veya karar vericiyi ikna ederken **karmaşıklığı sadeleştirme, retorik kurgulama, görsel netlik sağlama ve dinleyiciyi eyleme geçirme** disiplinini uçtan uca bir mühendislik sistemi gibi ele alır.

```mermaid
flowchart LR
    A["1. Kitle & Tek Mesaj\n(Logos / Ethos / Pathos)"] --> B["2. Anlatı Omurgası\n(5 Aşama veya BLUF)"]
    B --> C["3. Görsel Sadeleştirme\n(1 Slayt = 1 Fikir)"]
    C --> D["4. Kalkan & Kriz\n(K-Ç-K-D & Appendix)"]
    D --> E["5. Prova & Sahne\n(%85 Süre & 85+ Rubrik)"]
```

---

## Hızlı Senaryo Seçici: "Yarın Sunumum Var, Nereden Başlayayım?"

| Durumunuz | Doğrudan Gideceğiniz Rehber |
| :--- | :--- |
| **İlk 15 saniyede dikkati nasıl toplarım?** | [Hikâye Anlatımı ve 7 Kanca](./01-retorik-ve-ikna/hikaye-anlatimi-ve-kancalar.md) |
| **3 dakikalık Hackathon / Demo Day sahnesindeyim** | [3 Dakikalık Hackathon Sprint Şablonu](./02-sunum-sablonlari/hackathon-asansor-sunumu.md) |
| **10–15 dakikalık teknik jüri karşısına çıkıyorum** | [Teknik Proje Sunumu İskeleti](./02-sunum-sablonlari/teknik-proje-sunumu.md) · [Canlı Demo ve Kod Gösterimi](./03-gorsel-sadelestirme/canli-demo-ve-kod-gosterimi.md) |
| **Yatırımcıya girişim (Pitch) sunacağım** | [Girişim Pitch Deck (10 Slayt)](./02-sunum-sablonlari/girisim-pitch-deck.md) |
| **Üst yönetime (C-Level) karar aldıracağım** | [Strateji ve Yönetici Sunumu (BLUF)](./02-sunum-sablonlari/strateji-ve-yonetici-sunumu.md) · [Örnek Yönetici Özeti](./06-uygulamali-ornekler/ornek-yonetici-ozeti-bluf.md) |
| **Müşteriye veya B2B alıcıya ürün satacağım** | [Müşteri ve B2B Satış Sunumu](./02-sunum-sablonlari/musteri-ve-satis-sunumu.md) |
| **Tez savunması veya akademik jüriye sunumum var** | [Akademik ve Araştırma Sunumu](./02-sunum-sablonlari/akademik-ve-arastirma-sunumu.md) |
| **Ekipçe sahneye çıkıyoruz veya paneldeyiz** | [Ekip Sunumları ve Panel Yönetimi](./01-retorik-ve-ikna/ekip-ve-panel-sunumu.md) |
| **Sayısal verileri ve grafikleri sadeleştireceğim** | [Veri Hikâyeciliği ve Grafikler](./03-gorsel-sadelestirme/veri-hikayeciligi-ve-grafikler.md) |
| **Sahnede demo çökerse veya sürem kısılırsa** | [Kriz ve Hata Yönetimi](./04-soru-cevap-kalkani/kriz-ve-hata-yonetimi.md) |
| **Hemen doldurabileceğim boş bir taslak lazım** | [Hızlı Başlangıç Sunum Taslağı](./02-sunum-sablonlari/hizli-baslangic-sablonu.md) |
| **7 günlük plan, geçiş cümleleri ve stres kontrolü lazım** | [7 Günlük Sprint](./08-arac-seti-ve-alistirmalar/7-gunluk-sunum-kapi-plani.md) · [Geçiş Cümleleri](./08-arac-seti-ve-alistirmalar/konusma-metni-ve-gecis-cumleleri.md) · [Stres Yönetimi](./08-arac-seti-ve-alistirmalar/sahne-korkusu-ve-stres-yonetimi.md) |
| **Örnek dönüşüm ve hazır Marp destesi görmek istiyorum** | [Önce/Sonra Vaka İncelemeleri](./06-uygulamali-ornekler/vaka-incelemeleri-once-sonra.md) · [Örnek Marp Destesi](./06-uygulamali-ornekler/ornek-teknik-sunum-destesi.md) |

---

## Sayılarla ve Altın Eşiklerle Sunum Özeti

| Eşik | Kural | Ne Sağlar? |
| :---: | :--- | :--- |
| **15 sn** | İlk 15 saniyede Kanca (Hook) | *"Merhaba bugün X anlatacağım"* sıradanlığını kırar, odağı kilitler |
| **1 : 1** | 1 Slayt = 1 Ana Fikir | Dinleyicinin slaydı okumak yerine sizi dinlemesini sağlar |
| **%35–45** | Minimum Boş Alan (Whitespace) | Bilişsel yükü düşürür, gözü doğrudan mesaja yönlendirir |
| **5–7** | Diyagram Başına Maksimum Düğüm | Spagetti mimarileri 3 saniyede anlaşılır akışa indirger |
| **2 sn** | Stratejik Duraksama | Kritik sayı ve soruların dinleyici zihnine yerleşmesini sağlar |
| **%85** | Provada Hedeflenen Süre Bütçesi | Canlı demo gecikmeleri ve geçişler için %15 sigorta bırakır |
| **10 sn** | Canlı Demo Kurtarma Eşiği | Demo 10 sn'de açılmazsa özür dilemeden Plan B videosuna geçirir |
| **75+** | 100 Puanlık Rubrik Alt Sınırı | Kritik jüri/yatırımcı karşısına çıkmadan önceki kalite barajıdır |

---

## İknanın Üç Temel Sütunu (Aristoteles Retoriği)

![Aristoteles Retoriği: Logos, Ethos ve Pathos](./assets/aristoteles-retorik.jpg)

Etkili bir ikna süreci yalnızca veri yığmakla değil, üç unsurun dengeli birleşimiyle gerçekleşir:

1. **Logos (Mantık, Veri ve Mimari):** İddiaların somut metriklerle, tutarlı neden-sonuç ilişkileriyle ve teknik gerçeklikle desteklenmesi. (*"Bu sistem neden çalışır?"*)
2. **Ethos (Güven, Hazırlık ve Yetkinlik):** Konuşmacının konuya hakimiyeti, dürüstlüğü, sınırları bilmesi ve sahnedeki duruşuyla dinleyicide güven uyandırması. (*"Bu kişiye neden güvenmeliyim?"*)
3. **Pathos (Bağ, Gerilim ve Vizyon):** Dinleyicinin kendi yaşadığı bir problemle temas kurulması ve çözümün yaratacağı dönüşümün zihinde canlandırılması. (*"Bu konu beni neden ilgilendiriyor?"*)

### Dinleyici Profiline Göre İkna Pusulası

| Dinleyici Profili | Logos | Ethos | Pathos | Birincil Karar Sorusu |
| :--- | :---: | :---: | :---: | :--- |
| **Teknik Jüri / Mühendislik** | **%55** | **%30** | **%15** | *"Mimari sağlam mı, darboğazları ve sınırları gerçekten biliyorlar mı?"* |
| **Üst Yönetim (C-Level)** | **%45** | **%30** | **%25** | *"Risk/maliyet dengesi nedir, stratejik hedefimizi nasıl hızlandırır?"* |
| **Yatırımcı / Girişim Jürisi** | **%35** | **%35** | **%30** | *"Pazar büyük mü, bu ekip teslim edebilir mi, büyüme hikâyesi ikna edici mi?"* |
| **B2B Müşteri / Alıcı** | **%40** | **%25** | **%35** | *"Mevcut pahalı problemimi ne kadar sürede ve hangi ROI ile çözüyor?"* |
| **Genel İzleyici / Ekip** | **%20** | **%25** | **%55** | *"Bu değişim benim işimi veya hayatımı neden ve nasıl iyileştirecek?"* |

> Retorik sanatları, cümle kalıpları, bilişsel ikna ilkeleri ve ekip koreografisi için: [01 — Retorik ve İkna](./01-retorik-ve-ikna/README.md) · [07 — İkna Kütüphanesi ve Sözlük](./07-ikna-kutuphanesi-ve-sozluk/README.md)

---

## 5 Aşamalı Anlatı Mimarisi (Hikaye Kurgusu)

![5 Aşamalı Anlatı Mimarisi: A Noktasından B Noktasına](./assets/anlati-mimarisi.jpg)

İyi bir sunum bilgi aktarımı değil, dinleyiciyi A noktasından (mevcut problem) B noktasına (yeni vizyon) taşıyan zihinsel bir yolculuktur:

| Aşama | Süre Payı | Amaç | Uygulama Tekniği | 3 Dk | 10 Dk | 20 Dk |
| :--- | :---: | :--- | :--- | :---: | :---: | :---: |
| **1. Kanca (Hook)** | **%10** | İlk 15 saniyede tüm dikkati toplamak | Çarpıcı bir gerçek, keskin bir soru veya ortak bir kriz anıyla başla. *"Merhaba, bugün size X'i anlatacağım"* girişini terk et. | 0:20 | 1:00 | 2:00 |
| **2. Gerilim (Problem)** | **%20** | Mevcut durumun neden sürdürülemez olduğunu göstermek | Çözülmediği takdirde ortaya çıkacak maliyeti, zaman kaybını ve riski somutlaştır. | 0:35 | 2:00 | 4:00 |
| **3. Mimari ve Çözüm** | **%35** | Yaklaşımın nasıl çalıştığını sade bir dille sunmak | Teknik jargona boğmadan temel mekanizmayı ve fark yaratan kırılma noktasını göster. | 1:00 | 3:30 | 7:00 |
| **4. Kanıt ve Etki** | **%25** | Çözümün çalıştığını doğrulamak | Canlı demo, test metrikleri, karşılaştırma tabloları veya somut senaryolarla güveni mühürle. | 0:45 | 2:30 | 5:00 |
| **5. Eylem Çağrısı (CTA)** | **%10** | Dinleyiciden beklenen adımı netleştirmek | Sunum bittiğinde karşı tarafın ne yapması gerektiğini tek ve net bir cümleyle söyle. | 0:20 | 1:00 | 2:00 |

> Teknik, Pitch, BLUF Yönetici, Akademik, B2B Satış ve Hackathon şablonları için: [02 — Sunum Şablonları](./02-sunum-sablonlari/README.md)

---

## Sahne, Slayt ve Görsel Sadeleştirme

![Slayt Tasarımı ve Görsel Sadeleştirme Karşılaştırması](./assets/sahne-ve-slayt.svg)

### Slayt Tasarım İlkeleri
* **Slayt Teleprompter Değildir:** Ekrana paragraf yazmak, dinleyiciye *"Sen oku, ben de arkadan seslendireyim"* demektir. Her slaytta **tek bir ana fikir** ve o fikri destekleyen tek bir görsel/diyagram yer almalıdır.
* **Mesaj Başlıkları (Assertion Headers):** Slayt başlığı *"Performans Testleri"* gibi bir konu etiketi değil, *"Yeni önbellek katmanı p95 gecikmesini %95 düşürdü"* şeklinde bir sonuç cümlesi olmalıdır.
* **Bilişsel Yükü Azalt:** Karmaşık bir sistem mimarisini tek seferde 25 kutuyla ekrana basmak yerine **C4 Seviye 1–2** soyutlamasıyla ve adım adım inşa ederek gösterin.

### Ses, Tempo ve Sessizlik
* **Stratejik Duraksama:** Kritik bir cümleden hemen önce veya hemen sonra verilen **2 saniyelik sessizlik**, kelimelerin zihne yerleşmesini sağlar ve konuşmacının özgüvenini yansıtır.
* **Yazılı Hazırlık Disiplini:** Doğaçlamanın dağınıklığına düşmemek için açılış, geçiş ve kapanış cümlelerini önceden yaz, sesli prova et ve zamanlamayı kilitle.

> Tasarım kuralları, C4/Mermaid diyagram sadeleştirme, veri grafikleri ve canlı demo kılavuzu için: [03 — Görsel Sadeleştirme](./03-gorsel-sadelestirme/README.md)

---

## Altın Kurallar vs. Anti-Pattern Atlası

| ❌ Asla Yapma (Anti-Pattern) | ✅ Bunun Yerine Yap (Altın Standart) |
| :--- | :--- |
| *"Merhaba, ben Ahmet, bugün size X projesini anlatacağım"* | İlk 15 sn'de **7 Kanca** arketipinden biriyle maliyet, kriz veya keskin soru at |
| *"Vaktim azdı, slaytları dün gece bitirdim"* diye özür dilemek | Gereksiz özürleri sil; hazırlanmış sınırlarını dürüstçe çerçevele (Ethos) |
| Slayda 6 satırlık paragraf yazıp arkadan seslendirmek | Paragrafı konuşmacı notuna taşı; slaytta yalnızca sonuç başlığı + tek görsel bırak |
| 25 kutulu mikroservis şemasını tek slayta basmak | **5–7 düğüme** sadeleştir veya **Adım Adım İnşa** ile 3 karede anlat |
| Yönetici sunumunda sonucu ve öneriyi 12. slayta saklamak | **BLUF** uygula: 1. slaytta kararı, bütçeyi ve beklenen etkiyi söyle |
| *"Hiç rakibimiz yok, benzersiziz"* demek | 2×2 eksende rakipleri ve kendi savunulabilir farkını (hendek/moat) göster |
| *"Pazar 100 milyar \$, %1'ini alsak yeter"* demek | **Bottom-Up** hesap yap: `Ulaşılabilir Müşteri Sayısı × Yıllık Bedel` |
| Canlı demo donunca sahnede 2 dakika debug yapmaya çalışmak | **10 sn** kuralını uygula ve özür dilemeden gömülü **Plan B videosuna** geç |
| Bilmediğin teknik soruda tahmini kesin gerçek gibi uydurmak | *"Kesin veri elimde yok, bugün 18:00'e kadar ölçümü ileteceğim"* de |
| Sunumu *"Sorularınız var mı? Teşekkürler"* ile bitirmek | Önce soruları al; en sonda tek cümlelik güçlü **Eylem Çağrısı (CTA)** ile kapat |

---

## Soru-Cevap Kalkanı ve Kriz Yönetimi

![4 Adımlı Soru-Cevap ve İtiraz Kalkanı](./assets/soru-cevap-kalkani.svg)

* Sunum öncesinde *"Bu projeye en sert eleştiri nereden gelir?"* sorusunu kendine sor (**Kırmızı Takım**) ve en zor 5 sorunun cevabını **Yedek Slaytlarla (Appendix)** önceden hazırla.
* Eleştiri geldiğinde savunmaya geçme; **Kabul Et → Çerçevele → Kanıtla → Doğrula (K-Ç-K-D)** formülüyle önce sorunun haklı payını onayla, ardından veriyi veya çözüm planını net bir dille ortaya koy.
* Sahnede süren yarıya indiğinde **Akordeon Yöntemi** ile destek slaytlarını atlayıp çekirdek 5 slayta geç; zihnin durduğunda 2 saniye nefes al ve son cümleni tekrar et.

> 10 zorlu itiraz arketipi, Kırmızı Takım formu ve sahne kriz protokolü için: [04 — Soru-Cevap Kalkanı](./04-soru-cevap-kalkani/README.md)

---

## Prova, Sahne Kontrolü ve 7 Günlük Sprint

![Prova, Sahne Kontrolü ve 100 Puanlık Rubrik](./assets/sahne-kontrolu.svg)

* **7 Günlük Sprint:** 3. güne kadar slayt programını açmayın; önce Ana Mesaj, Kanca, Omurga ve Kırmızı Takım sorularını kâğıtta kilitleyin.
* **%85 Zaman Tamponu:** 3 turlu sesli provada sunum toplam sürenin **%85'inde** bitmelidir (ör. 10 dakikalık slot için 8,5 dakika).
* **100 Puanlık Rubrik:** Sahneye çıkmadan önce 10 kriterli rubrikle kendinizi ölçün; **75 puanın altındaki** bir akışı sadeleştirmeden sunmayın.

> Geri sayım kontrol listesi, çevrimiçi sunum kurulumu, LLM promptları ve 7 günlük sprint için: [05 — Prova ve Sahne Kontrolü](./05-prova-ve-sahne-kontrolu/README.md) · [08 — Araç Seti ve Alıştırmalar](./08-arac-seti-ve-alistirmalar/README.md)

---

## Depo Yapısı

```text
sunum-ve-ikna-sanati/
├── assets/                          # README ve dokümanlar için Nano Banana + editoryal görseller
├── web/                             # İnteraktif eğitim akademisi ön yüzü (HTML/CSS/JS)
├── scripts/                         # Sıfır bağımlılıklı statik site derleyici ve önizleme sunucusu
├── 01-retorik-ve-ikna/              # Logos/Ethos/Pathos, 7 kanca, bilişsel ikna, ses/tempo, ekip sunumu
├── 02-sunum-sablonlari/             # Teknik, Pitch, Yönetici, Akademik, B2B Satış, Hackathon & taslak
├── 03-gorsel-sadelestirme/          # Slayt tasarımı, C4/Mermaid diyagram, veri grafikleri ve canlı demo
├── 04-soru-cevap-kalkani/           # 10 itiraz arketipi, Kırmızı Takım formu, yedek slayt ve kriz yönetimi
├── 05-prova-ve-sahne-kontrolu/      # 100 puanlık rubrik, geri sayım, çevrimiçi sunum ve YZ promptları
├── 06-uygulamali-ornekler/          # Önce/Sonra vaka dönüşümleri, BLUF notu ve Marp örnek sunum destesi
├── 07-ikna-kutuphanesi-ve-sozluk/   # Retorik sanatları, etik ikna & önyargılar, A–Z terimler sözlüğü
├── 08-arac-seti-ve-alistirmalar/    # 7 günlük sprint planı, stres yönetimi ve 35+ geçiş cümlesi kataloğu
├── netlify.toml                     # Netlify build ve güvenlik başlık yapılandırması
├── package.json                     # Eğitim sitesi derleme ve yerel önizleme komutları
├── CONTRIBUTING.md                  # Katkıda bulunma standartları ve kuralları
├── LICENSE                          # MIT Lisansı
└── README.md                        # Ana manifesto ve kapsamlı rehber dizini
```

### Modül ve İçerik Rehberi

| Modül | Rehberler | Odak |
| :--- | :--- | :--- |
| **[01 — Retorik ve İkna](./01-retorik-ve-ikna/README.md)** | [Logos, Ethos ve Pathos](./01-retorik-ve-ikna/logos-ethos-pathos.md) · [Hikâye Anlatımı ve 7 Kanca](./01-retorik-ve-ikna/hikaye-anlatimi-ve-kancalar.md) · [Bilişsel İkna Prensipleri](./01-retorik-ve-ikna/bilissel-ikna-prensipleri.md) · [Ses, Tempo ve Beden Dili](./01-retorik-ve-ikna/ses-tempo-ve-beden-dili.md) · [Ekip ve Panel Sunumu](./01-retorik-ve-ikna/ekip-ve-panel-sunumu.md) | Mesaj mimarisi, açılış kancaları, psikolojik çerçeveleme ve ekip koreografisi |
| **[02 — Sunum Şablonları](./02-sunum-sablonlari/README.md)** | [Teknik Proje Sunumu](./02-sunum-sablonlari/teknik-proje-sunumu.md) · [Girişim Pitch Deck](./02-sunum-sablonlari/girisim-pitch-deck.md) · [Strateji ve Yönetici Sunumu](./02-sunum-sablonlari/strateji-ve-yonetici-sunumu.md) · [Akademik Sunum](./02-sunum-sablonlari/akademik-ve-arastirma-sunumu.md) · [Müşteri ve B2B Satış](./02-sunum-sablonlari/musteri-ve-satis-sunumu.md) · [3 Dk Hackathon Sprinti](./02-sunum-sablonlari/hackathon-asansor-sunumu.md) · [Hızlı Başlangıç Taslağı](./02-sunum-sablonlari/hizli-baslangic-sablonu.md) | Jüri, yatırımcı, C-Level, akademik, B2B ve hackathon kitleleri için hazır akışlar |
| **[03 — Görsel Sadeleştirme](./03-gorsel-sadelestirme/README.md)** | [Slayt Tasarım Kuralları](./03-gorsel-sadelestirme/slayt-tasarim-kurallari.md) · [Mimari Diyagram Sadeleştirme](./03-gorsel-sadelestirme/mimari-diyagram-sadelestirme.md) · [Veri Hikâyeciliği ve Grafikler](./03-gorsel-sadelestirme/veri-hikayeciligi-ve-grafikler.md) · [Canlı Demo ve Kod Gösterimi](./03-gorsel-sadelestirme/canli-demo-ve-kod-gosterimi.md) | 3 saniye kuralı, C4/Mermaid sadeleştirme, veri grafikleri ve demo güvenliği |
| **[04 — Soru-Cevap Kalkanı](./04-soru-cevap-kalkani/README.md)** | [İtiraz Karşılama Matrisi](./04-soru-cevap-kalkani/itiraz-karsilama-matrisi.md) · [En Zor 5 Soru Hazırlık Şablonu](./04-soru-cevap-kalkani/en-zor-5-soru-hazirlik-sablonu.md) · [Kriz ve Hata Yönetimi](./04-soru-cevap-kalkani/kriz-ve-hata-yonetimi.md) | 10 zorlu itiraz arketipi, Kırmızı Takım formu, Yedek Slayt ve sahne krizleri |
| **[05 — Prova ve Sahne Kontrolü](./05-prova-ve-sahne-kontrolu/README.md)** | [Sunum Puanlama Rubriği](./05-prova-ve-sahne-kontrolu/sunum-puanlama-rubrigi.md) · [Çevrimiçi ve Hibrit Sunum](./05-prova-ve-sahne-kontrolu/cevrimici-ve-hibrit-sunum.md) · [YZ Destekli Hazırlık](./05-prova-ve-sahne-kontrolu/yapay-zeka-destekli-hazirlik.md) | 100 puanlık rubrik, sahne geri sayımı, kamera/ses kurulumu ve LLM promptları |
| **[06 — Uygulamalı Örnekler](./06-uygulamali-ornekler/README.md)** | [Önce/Sonra Vaka İncelemeleri](./06-uygulamali-ornekler/vaka-incelemeleri-once-sonra.md) · [Örnek Yönetici Özeti (BLUF)](./06-uygulamali-ornekler/ornek-yonetici-ozeti-bluf.md) · [Örnek Teknik Sunum Destesi (Marp)](./06-uygulamali-ornekler/ornek-teknik-sunum-destesi.md) | Gerçek dünya dönüşüm vakaları, BLUF karar notu ve slayta hazır Marp kaynağı |
| **[07 — İkna Kütüphanesi ve Sözlük](./07-ikna-kutuphanesi-ve-sozluk/README.md)** | [Retorik Sanatları ve Cümleler](./07-ikna-kutuphanesi-ve-sozluk/retorik-sanatlari-ve-cumle-kaliplari.md) · [Dinleyici Psikolojisi ve Etik](./07-ikna-kutuphanesi-ve-sozluk/dinleyici-psikolojisi-ve-ikna-etigi.md) · [A–Z Terimler Sözlüğü](./07-ikna-kutuphanesi-ve-sozluk/sunum-ve-ikna-sozlugu.md) | Üçlü kural, antitez, anafora, karar önyargıları ve 25+ temel kavram sözlüğü |
| **[08 — Araç Seti ve Alıştırmalar](./08-arac-seti-ve-alistirmalar/README.md)** | [7 Günlük Sunum Sprinti](./08-arac-seti-ve-alistirmalar/7-gunluk-sunum-kapi-plani.md) · [Sahne Korkusu ve Stres Yönetimi](./08-arac-seti-ve-alistirmalar/sahne-korkusu-ve-stres-yonetimi.md) · [Geçiş Cümleleri Kataloğu](./08-arac-seti-ve-alistirmalar/konusma-metni-ve-gecis-cumleleri.md) | Sıfırdan sahneye 7 günlük plan, adrenalin protokolü ve 35+ konuşma köprüsü |

---

## Okuma Listesi ve Referanslar

* **Retorik** — *Aristoteles* (Logos, Ethos ve Pathos temelleri)
* **TED Gibi Konuş (Talk Like TED)** — *Carmine Gallo* (Anlatı temposu, kanca ve duygusal zirveler)
* **İknanın Psikolojisi (Influence)** — *Robert B. Cialdini* (Sosyal kanıt, otorite ve karar tetikleyicileri)
* **Slide:ology** & **Resonate** — *Nancy Duarte* (Görsel hikaye anlatımı ve Sparkline gerilim kurgusu)
* **The Pyramid Principle** — *Barbara Minto* (Tümdengelimci mesaj hiyerarşisi ve SCQA kurgusu)
* **Storytelling with Data** — *Cole Nussbaumer Knaflic* (Gürültü temizliği ve karar verdiren grafik tasarımı)
* **Made to Stick** — *Chip Heath & Dan Heath* (Fikirlerin zihne yapışmasını sağlayan SUCCESs çerçevesi)

---

## Katkıda Bulunma

Yeni sektör şablonları, Önce/Sonra vaka incelemeleri veya itiraz senaryoları eklemek için [Katkıda Bulunma Rehberi](./CONTRIBUTING.md) kurallarını inceleyebilirsiniz.

---

## Lisans

Bu depo [MIT Lisansı](./LICENSE) ile lisanslanmıştır.
ਊ瀼愠楬湧∽散瑮牥㸢 㰠畳㹢敄楳湧戠⁹猼牴湯㹧牁瑡䐠湹浡捩㱳猯牴湯㹧⼼畳㹢㰊瀯ਾ

---

<!-- ARAT-DYNAMICS-BRAND -->
<div align="center">

<a href="https://github.com/ARAT-DYNAMICS">
  <img src="https://img.shields.io/badge/ARAT_DYNAMICS-ENGINEERING%20%26%20OPEN%20SOURCE-0B1F3A?style=for-the-badge" alt="Arat Dynamics" />
</a>

<br/><br/>

<img src="https://img.shields.io/badge/PROJECT%20FOCUS-S%C4%B0STEM%20TASARIMI-163A5F?style=for-the-badge" alt="Project focus: SİSTEM TASARIMI" />
<img src="https://img.shields.io/badge/OPEN%20SOURCE-ARAT%20DYNAMICS-8B6F47?style=for-the-badge" alt="Open source by Arat Dynamics" />

<br/><br/>

<sub><strong>BUILDING WHAT COMES NEXT</strong></sub><br/>
<sub>Designed &amp; engineered by</sub><br/>
<a href="https://github.com/ARAT-DYNAMICS"><strong>Arat Dynamics</strong></a>
&nbsp;&middot;&nbsp;
<strong>Bahattin Yunus ÇETİN</strong>

</div>
<!-- /ARAT-DYNAMICS-BRAND -->
