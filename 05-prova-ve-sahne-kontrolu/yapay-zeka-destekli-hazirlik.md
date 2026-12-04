# Yapay Zekâ Destekli Sunum Hazırlık Promptları

Büyük dil modellerini (LLM) sunumu sıfırdan uydurtmak için değil, **kendi fikrinizi keskinleştirmek, gereksiz kelimeleri budamak ve acımasız bir jüri simülasyonu yapmak** için kullanın.

---

## 1. Kanca (Hook) Üretici Prompt
```text
Rol: Kıdemli sunum koçu ve retorik editörü.
Projem / Konum: [Kısa açıklama]
Hedef Kitlem: [Örn: Yatırımcı / Teknik Jüri / C-Level Yönetici]
Mevcut Açılışım: "[Şu anki giriş cümlen]"

Görev: İlk 15 saniyede dikkati toplayacak 5 farklı açılış kancası üret:
1) Şaşırtıcı maliyet/istatistik 2) Karşı-sezgi iddia 3) Mikro kriz senaryosu 4) "Ya şöyle olsaydı?" sorusu 5) Keskin doğrudan soru.
Kurallar: "Merhaba bugün size..." kalıbını yasakla. Her kanca en fazla 2 cümle olsun ve somut etki içersin.
```

## 2. Teleprompter Slayt Temizleyici Prompt
```text
Rol: Görsel sadeleştirme ve slayt tasarım uzmanı.
Görev: Aşağıdaki kalabalık slayt metnini "1 Slayt = 1 Ana Fikir" kuralına göre dönüştür.
Çıktı formatı:
- Mesaj Başlığı (Konu etiketi değil, sonuç cümlesi — maks 10 kelime)
- Ekranda Kalacak Görsel / En Fazla 3 Kısa Madde (madde başı maks 6 kelime)
- Konuşmacı Notu (Ekrandan çıkarılıp sözlü söylenecek akıcı 2-3 cümle)

Slayt Metni:
"[Kalabalık slayt metnini buraya yapıştır]"
```

## 3. Acımasız Jüri (Kırmızı Takım) Simülatörü Prompt
```text
Rol: Projelere kolay kolay ikna olmayan, teknik derinliğe ve iş ekonomisine takıntılı bir [Jüri / Yatırımcı / CTO].
Proje Özeti / Sunum Akışı:
"[Projeni ve temel metriklerini buraya yapıştır]"

Görev:
1) Bu sunumdaki en zayıf 3 varsayımı veya kanıtsız iddiayı acımasızca eleştir.
2) Sunum sonunda soracağın en zor 5 soruyu yaz.
3) Her soru için "Kabul Et -> Çerçevele -> Kanıtla -> Doğrula" (K-Ç-K-D) formülüyle 2-3 cümlelik güçlü cevap taslağı öner.
```

## 4. BLUF Yönetici Özeti Dönüştürücü Prompt
```text
Rol: Yönetim danışmanı (Minto Piramit İlkesi ve BLUF uzmanı).
Görev: Aşağıdaki uzun teknik/operasyonel raporu üst yönetimin 45 saniyede karar alabileceği şekilde yeniden sırala:
1) Tavsiye ve İstenen Karar (En başta, tek paragraf)
2) 3 Ana Gerekçe (Sayısal etkiyle)
3) En Kritik 2 Risk ve Azaltma Planı
4) Net Tarih ve Sorumlu (CTA)

Metin:
"[Raporu veya uzun notları buraya yapıştır]"
```
