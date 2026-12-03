# Foto Eylül: SEO araştırması ve anahtar kelime haritası

Tarih: 3 Aralık 2026

## Önemli not: arama hacimleri

Bu çalışmada gerçek aylık arama sayıları **yok**. Bu sayılar yalnızca Google Ads Anahtar Kelime Planlayıcı ve Google Search Console'dan alınabilir. Aşağıdaki kelimeler hizmetlere, rakip sitelerin başlıklarına ve Türkçe arama alışkanlıklarına göre seçildi. Search Console verisi birikince (2–4 hafta) sayfa başlıkları gerçek sorgulara göre güncellenmeli.

## Anahtar kelime haritası (her kelime grubu için bir sayfa)

| Sayfa | Ana kelime | Destek kelimeler |
|---|---|---|
| `index.html` | uşak fotoğrafçı | uşak fotoğraf stüdyosu, foto eylül |
| `usak-vesikalik-biyometrik-fotograf.html` | uşak vesikalık fotoğraf | uşak biyometrik fotoğraf, pasaport/vize/ehliyet fotoğrafı uşak |
| `usak-dugun-nisan-fotografcisi.html` | uşak düğün fotoğrafçısı | uşak nişan fotoğrafçısı, uşak dış çekim, kına/söz çekimi |
| `usak-davetiye.html` | uşak davetiye | düğün/nişan/kına/sünnet davetiyesi uşak, fotoğraflı davetiye, dijital davetiye |
| `mezuniyet-rehberi.html` | uşak mezuniyet fotoğrafçısı | mezuniyet çekimi uşak, kep atma |
| `usak-aile-bebek-portre.html` | uşak aile fotoğrafı | uşak bebek fotoğrafçısı, stüdyo portre |
| `usak-fotograf-baski.html` | uşak fotoğraf baskı | telefondan fotoğraf baskı, kanvas tablo, fotoğraf çoğaltma |
| `usak-dogum-gunu-sunnet-fotografcisi.html` | uşak sünnet fotoğrafçısı | doğum günü çekimi, asker uğurlama |
| `usak-kurumsal-urun-fotografi.html` | uşak ürün fotoğrafçısı | kurumsal portre, katalog, e-ticaret görseli |
| `kaset-aktarim-rehberi.html` | uşak kaset aktarma | VHS flash belleğe aktarma |

Blog yazıları, bilgi arayan sorguları hedefler ve hizmet sayfalarına bağlantı verir:

| Yazı | Hedef sorgular |
|---|---|
| `blog-biyometrik-fotograf-olculeri.html` | biyometrik fotoğraf ölçüleri, pasaport fotoğrafı kaç cm, schengen vize fotoğrafı ölçüsü |
| `blog-davetiye-rehberi.html` | düğün davetiyesi ne zaman dağıtılır, davetiye sözleri, kına/sünnet davetiyesi metni |
| `blog-dis-cekim-hazirlik-rehberi.html` | dış çekimde ne giyilir, dış çekim saati, nişan dış çekim hazırlık |

## Rakip görünümü (Uşak)

Düğün fotoğrafçısı aramalarında rehber siteler (dugun.com, endavet.com, armut.com) ve Uşak'taki stüdyolar görünüyor: Tülay Ayan, Ebru Fotoğrafçılık, Foto Vizyon, Düğün Galası, Foto Genç, Stüdyo Yıldız, Can Palas (Banaz), Stüdyo Elif ve Visual Studio. Bu stüdyoların çoğunun güçlü bir kendi sitesi yok, profilleri rehber sitelerde duruyor. Hizmet başına ayrı sayfası olan bir yerel site bu yüzden avantajlı.

Vesikalık ve davetiye aramalarında Uşak'a özel güçlü bir sayfa bulunamadı. Sonuçlarda ulusal ve online servisler (PhotoAiD, passport-photo.online, Canva) çıkıyor. Bu iki alan "Uşak" kelimesiyle sıralamaya en açık fırsatlar.

## Teknik düzeltmeler

- `index.html` dosyasında `<!doctype html>`, `<html lang="tr">`, `<head>` ve `<body>` eksikti; eklendi.
- Hizmetler tek sayfa içinde JavaScript ile açılıp kapanıyordu ve Google bunları tek URL olarak görüyordu. Her hizmete ayrı, taranabilir bir sayfa açıldı.
- Hizmet kartlarındaki "Detaylar" yalnızca JavaScript ile çalışıyordu. Bunlar gerçek `<a href>` bağlantılarına çevrildi. Menü bağlantılarına da `href` eklendi.
- Ana sayfa H1'ine "Uşak Fotoğrafçı · Fotoğraf Stüdyosu" ifadesi eklendi.
- İşletmenin yapılandırılmış verisine `@id` verildi. Her hizmet sayfası `Service` verisiyle bu işletmeye bağlandı. Sayfalara `BreadcrumbList` ve `FAQPage` verisi eklendi.
- Footer'a tüm hizmetlere giden bağlantılar eklendi. Her sayfaya NAP bilgisi (ad, adres, telefon) ve çalışma saatleri konuldu.
- `sitemap.xml` 17 sayfayla güncellendi.

## Senin yapman gerekenler (en büyük etki bunlarda)

1. **Google İşletme Profili.** "Uşak fotoğrafçı" aramasında haritadaki ilk 3 işletme, sitelerin de üstünde çıkar.
   - Ana kategori: Fotoğrafçı. Ek kategoriler: Fotoğraf stüdyosu, Düğün fotoğrafçısı, Vesikalık fotoğraf hizmeti, Davetiye/baskı (uygunsa).
   - Hizmetler bölümüne bu sitedeki hizmetleri ekle ve web sitesi olarak `https://fotoeylulusak.com/` adresini yaz.
   - Haftada en az bir fotoğraf ya da gönderi paylaş.
   - Müşterilerden **yazılı** yorum iste. Yorumlarda "vesikalık", "düğün" gibi kelimelerin geçmesi yerel sıralamaya yardım eder.
2. **Google Search Console.** `fotoeylulusak.com` için alan adı mülkünü doğrula, sonra **Site haritaları** bölümüne `sitemap.xml` ekle. 2–4 hafta sonra **Performans → Sorgular** listesini dışa aktar; başlıklar o veriye göre ayarlanacak.
3. **Anahtar Kelime Planlayıcı.** Konumu Uşak seçip yukarıdaki ana kelimelerin aylık aralıklarına bak.
4. **Tutarlılık.** Adres ve telefonun Google, Facebook, Instagram ve rehber sitelerde (dugun.com vb.) birebir aynı yazılması gerekiyor.

## Kaynaklar

- Rakipler: [dugun.com Uşak düğün fotoğrafçıları](https://dugun.com/dugun-fotografcilari/usak/tulay-ayan-fotograf-studyosu), [endavet.com Uşak](https://endavet.com/usak/dugun-fotografcisi/studyo-yildiz-usak-merkez)
- Biyometrik ölçüler: [NVİ biyometrik fotoğraf özellikleri](https://www.nvi.gov.tr/istanbul/biyometrik-fotograf-nasil-olmalidir) (50×60 mm, beyaz desensiz fon), [Çek Dışişleri: vize fotoğrafı](https://mzv.gov.cz/jnp/en/information_for_aliens/supporting_documents_overview/photo.html), [Allianz: biyometrik kurallar 2026](https://www.allianz.com.tr/tr_TR/seninle-guzel/pasaport-ehliyet-ve-kimlik-icin-biyometrik-fotograf-olculeri.html)
- Davetiye takvimi ve trendler: [The Knot](https://www.theknot.com/content/when-to-send-wedding-invitations), [Zola](https://www.zola.com/expert-advice/when-should-you-send-out-your-wedding-invitations-1), [Mynet: dijital davetiye eğilimi](https://finans.mynet.com/haber/detay/ekonomi/dugun-hazirliginda-tercihler-degisti-dijital-donusum-sektoru-etkiledi/563540.md/)
- Uşak dış çekim: [Ulubey Kanyonu (NTV)](https://www.ntv.com.tr/sanat/ulubey-kanyonunda-milli-park-hazirligi,6VKsxU358EufK0FQZa2JJA), [GoTürkiye Uşak](https://goturkiye.com/usak/see)

Resmi devlet sayfaları (nvi.gov.tr, travel.state.gov) bu çalışmanın yapıldığı ortamdan açılamadı. Ölçüler, birden fazla kaynakta tutarlı çıkan değerlerden alındı ve sayfalarda "kurumdan teyit edin" notu var.
