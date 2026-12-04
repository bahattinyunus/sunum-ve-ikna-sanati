---
marp: true
theme: default
paginate: true
backgroundColor: "#0F172A"
color: "#F8FAFC"
---

# LogGuard
### Dağıtık sistemlerde sessiz hataları **11 saniyede** yakalayan akış motoru

**Ekip:** Sistem Güvenilirlik Grubu · **Süre:** 10 Dakika

<!--
KONUŞMACI NOTU (İlk 20 sn):
Ekrana bakmadan dinleyicilerle göz teması kur. 2 saniye sus.
"Merhaba, biz LogGuard ekibi. Büyük sistemlerin sessizce nasıl arızalandığını 10 dakikada göstereceğiz."
-->

---

# Geçen ay tek bir sessiz hata 47 dakikada **1,9M TL** kaybettirdi

- 4 milyon log satırı arasında tek kritik `timeout` kayboldu
- İzleme panelleri "yeşil" görünürken ödeme adımı %62 düştü
- Mühendisler hatayı müşteri şikâyeti geldikten sonra fark etti

<!--
KONUŞMACI NOTU (Kanca — 40 sn):
Burada asıl problem log eksikliği değil, gürültü içinde sinyal kaybı.
-->

---

# Mevcut araçlar ya **çok geç** uyarıyor ya da **yanlış alarmla** boğuyor

| Yaklaşım | Tespit Süresi | Yanlış Alarm | Kritik Eksik |
| :--- | :---: | :---: | :--- |
| Statik Eşik (Threshold) | 15–45 dk | Çok Yüksek | Yeni hata kalıplarını kaçırır |
| Toplu ML Analizi (Batch) | 10–30 dk | Orta | Canlı kriz anında geç kalır |
| **LogGuard (Akış İçi)** | **11 sn** | **%1,8** | **Gerçek zamanlı pencereleme** |

<!--
KONUŞMACI NOTU (Gerilim — 1 dk):
"Hazır araçlar varken neden bunu yazdık?" sorusunu burada önden kapatıyoruz.
-->

---

# Çözüm çekirdeği: Logları depolamadan önce **akış üzerinde** sınıflandırıyoruz

```text
[Servis Logları] ──▶ [Akıllı Örnekleme] ──▶ [LogGuard Pencere Motoru] ──▶ [Anlık Uyarı]
```

- Disk yazma ve indeksleme beklemesi **sıfırlandı**
- Yalnızca anormal kümeler yüksek öncelikle saklanıyor

<!--
KONUŞMACI NOTU (Çözüm — 1 dk 30 sn):
Feynman benzetmesi: "Tüm postaları arşive kaldırıp ertesi gün okumak yerine, kapıda acil zarfları ayıran akıllı bir ayıklama masası kurduk."
-->

---

# Mimari: 5 temel bileşenle yüksek erişilebilirlik

1. **Toplayıcı Ajan:** Sıfır blokajlı hafif log iletimi
2. **Olay Kuyruğu:** Trafik sıçramalarında tamponlama
3. **Anomali Motoru:** Kayan pencerede desen karşılaştırma
4. **Kök Neden Bağlayıcı:** İlgili son 30 sn logunu tek kartta toplama
5. **Uyarı Yönlendirici:** Slack / PagerDuty'ye tek tıklamalık özet

<!--
KONUŞMACI NOTU (Mimari — 1 dk 30 sn):
"Tüm yan servisleri çıkardığımızda sistemin omurgası bu 5 adımdan oluşuyor."
-->

---

# Canlı Demo: 45 saniyede simüle edilmiş ödeme krizi

- **Girdi:** Saniyede 5.000 normal istek + gizli `%3` hata enjeksiyonu
- **Beklenen:** 15 saniye içinde kök neden kartının düşmesi
- *(Yedek Plan B: Gömülü 45 sn video hazır)*

<!--
KONUŞMACI NOTU (Demo — 1 dk 30 sn):
"Şimdi teoriyi bırakıp canlı sistemde sahte bir ödeme arızası enjekte edelim."
-->

---

# 1,2 milyon gerçek logda tespit süresi **%99 düştü**

- **Ortalama Tespit Süresi:** `28 dk` → **`11 sn`**
- **Yanlış Alarm (False Positive):** `%14,0` → **`%1,8`**
- **Depolama Maliyeti:** Gereksiz tekrar loglarının elenmesiyle **`-%42`**

<!--
KONUŞMACI NOTU (Kanıt — 1 dk):
Önce ve sonra sayılarını söylerken her rakamdan önce 1 saniye duraksa.
-->

---

# Sınırlar ve sıradaki iki mühendislik eşiği

- **Bugün Hazır:** Saniyede 25.000 log satırına kadar tek küme ile üretim ortamı
- **Bilinen Sınır:** Çok bölgeli (multi-region) korelasyon henüz Faz-2 kapsamındadır
- **Yol Haritası:** 30 gün içinde OpenTelemetry yerel bağdaştırıcısı

<!--
KONUŞMACI NOTU (Ethos — 30 sn):
Sınırları jüri sormadan siz söyleyin.
-->

---

# Sonraki Adım (CTA): 14 Günlük Gölge Pilot

- Mevcut izleme sisteminizi **kapatmadan** yanına gölge (shadow) modda bağlanır
- Kurulum süresi: **15 dakika** · İlk rapor: **14. gün**
- **İstek:** 3 ekip için üretim-benzeri test ortamı onayı

<!--
KONUŞMACI NOTU (Kapanış — 30 sn):
Aşağı inen, kararlı ses tonuyla bitir. "Teşekkürler, sorular?" DEME.
"Bu Cuma gölge kurulumu başlatabilmemiz için pilot ekip onayınızı rica ediyorum."
-->
