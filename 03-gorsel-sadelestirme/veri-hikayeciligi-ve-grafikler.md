# Veri Hikâyeciliği ve Grafik Tasarım Kuralları

Bir slayta Excel'den kopyalanmış 8 sütunlu bir tablo veya karmaşık bir grafik koyduğunuzda dinleyiciden şunu istemiş olursunuz: *"Benim yerime veriyi sen analiz et ve anlamı kendin çıkar."* Oysa sunucunun görevi **veriyi göstermek değil, verinin içindeki tek mesajı çekip görünür kılmaktır**.

---

## 1. Veri Gösteriminde 4 Altın Kural

1. **Grafiğin Başlığı Kararı Söylemeli:**
   - ❌ *"Aylık Satış ve İade Oranları (Q1–Q4)"*
   - ✅ *"3. Çeyrekte yeni onboarding akışıyla iadeler %38 düştü"*
2. **Kreatif Gürültüyü (Chartjunk) Silin:**
   - 3 boyutlu efektler, gereksiz arka plan ızgara çizgileri, her veri noktasındaki uzun ondalıklar (`42.847%` yerine `%43`), eğik yazılmış eksen etiketleri ve gereksiz lejand kutularını kaldırın.
3. **Renk = Dikkat Yönetimi:**
   - 5 sütunlu bir çubuk grafikte 5 farklı gökkuşağı rengi kullanmayın. **4 sütunu nötr gri (`#64748B`)**, yalnızca odaklandığınız **1 sütunu parlak vurgu rengi (`#F59E0B`)** yapın.
4. **Sıfır Başlangıç Kuralı:**
   - Çubuk grafiklerde (bar chart) Y ekseni mutlaka `0`'dan başlamalıdır; ekseni `80`'den başlatıp %2'lik farkı 10 kat büyükmüş gibi göstermek güveni (Ethos) yok eder.

---

## 2. Tablo Ne Zaman Grafiğe Dönüştürülmeli?

| Durum | Tercih Edilecek Format | İpucu |
| :--- | :--- | :--- |
| Dinleyici tek tek her satırdaki kesin rakama bakacaksa | **Sadeleştirilmiş Tablo** | En fazla 4 sütun × 5 satır; kazanan satırı hafif vurgu rengiyle ayırın |
| Trend, oran, kırılım veya "önce vs. sonra" farkı anlatılacaksa | **Grafik (Çubuk / Çizgi)** | Eksen yerine doğrudan çubukların ucuna değer yazın (direct labeling) |
| Tek bir kritik başarı metriği vurgulanacaksa | **Dev Sayı (Hero KPI)** | Örn: Dev fontla **`%94,2`** + altında 5 kelimelik net bağlam |

---

## 3. Yanıltıcı veya Okunaksız Grafik Hataları

- **Pasta Grafiği (Pie Chart) Tuzağı:** 3'ten fazla dilim olduğunda insan gözü açı farklarını ayırt edemez. Bunun yerine büyükten küçüğe sıralanmış **yatay çubuk grafik** kullanın.
- **Spagetti Çizgi Grafik:** Aynı grafikte 6–8 çizgi varsa hiçbiri okunmaz. Rakipleri/diğerlerini ince gri arka plan çizgisi yapın, yalnızca kendi serinizi kalın vurgu renginde çizin.
- **Doğrudan Etiketleme (Direct Labeling):** Gözün grafiğin sağındaki renk kutucuğuna (legend) gidip geri dönmesini engellemek için serinin adını doğrudan çizginin ucuna yazın.
