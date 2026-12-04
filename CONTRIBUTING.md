# Katkıda Bulunma Rehberi (`CONTRIBUTING.md`)

`sunum-ve-ikna-sanati` deposuna yeni rehberler, Önce/Sonra vaka incelemeleri, sektör şablonları veya itiraz senaryoları ekleyerek katkıda bulunabilirsiniz.

---

## Kalite ve İçerik Standartları

Katkınızın depodaki genel çizgiyle uyumlu olması için şu 5 kurala uyun:

1. **Soyut Tavsiye Yerine Somut Dönüşüm:** *"İyi konuşun"* veya *"Slaytları sadeleştirin"* demek yerine mutlaka **Önce (Zayıf) → Sonra (Güçlü)** örneği, tablo veya hazır cümle kalıbı ekleyin.
2. **Dosya ve Klasör İsimlendirme:** URL ve işletim sistemi uyumluluğu için klasör ve dosya adlarında yalnızca küçük harf ASCII karakterler ve tire (`-`) kullanın (ör. `ornek-vaka-calismasi.md`).
3. **Bağlantı ve Kod Çiti Bütünlüğü:** Eklediğiniz her dosyayı ilgili modülün `README.md` dizin tablosuna ve kök `README.md` rehberine ekleyin; tüm kod bloklarını kapatın.
4. **Görseller:** `assets/` klasörüne eklenen yeni diyagramlar yüksek kontrastlı, koyu arka planla (`#0F172A`) uyumlu olmalı; SVG dosyalarında `<script>` veya `<foreignObject>` kullanılmamalıdır.
5. **Etik İkna İlkesi:** Manipülatif veya yanıltıcı veri sunumu öneren teknikler kabul edilmez; tüm stratejiler şeffaflık ve **Logos / Ethos / Pathos** dengesi üzerine kurulmalıdır.

---

## Nasıl Katkı Sağlanır?

1. Depoyu fork edin ve yeni bir dal açın (`feat/yeni-sablon` veya `docs/vaka-ekleme`).
2. Değişikliklerinizi yapın ve yerel bağlantıların kırık olmadığını kontrol edin.
3. Kısa ve açıklayıcı bir Pull Request açın.
