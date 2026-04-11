Tabii ki, aşağıda senin için tüm metni doğrudan `README.md` dosyasına yapıştırabileceğin şekilde, Markdown formatında hazırladım.

Bu metni kopyalayıp dosyanın içine yapıştırdığında, hem GitHub/GitLab üzerinde hem de VS Code önizlemesinde harika görünecektir.

---

```markdown
# Shop.co - E-Commerce Assessment (Wibesoft)

Bu proje, **Wibesoft Yazılım Frontend Developer** değerlendirme görevi kapsamında geliştirilmiş modern bir E-Ticaret web uygulamasıdır. 

Görev tanımında istenen tüm özellikler (listeleme, ürün detay, sepet, filtreleme vb.) ve teknoloji yığını (Next.js, Zustand, TanStack Query, OpenAPI Codegen vb.) kullanılarak, verilen Figma tasarımına piksel hassasiyetinde (%100) sadık kalınarak oluşturulmuştur.

---

## 🚀 Teknolojiler

- **Next.js (App Router)** - React Framework
- **TypeScript** - Tip güvenliği
- **Tailwind CSS** - Stil ve UI Geliştirme
- **TanStack Query (React Query v5)** - API istekleri, önbellekleme ve veri yönetimi
- **OpenAPI React Query Codegen** - Şema üzerinden API istemcisi ve Query hook'larının otomatik üretimi (`@7nohe/openapi-react-query-codegen`)
- **Zustand** - Global state ve Sepet yönetimi (Ekle, Sil, Güncelle)
- **Lucide React** - SVG İkon kütüphanesi

---

## 🛠️ Kurulum ve Başlatma (Adım Adım)

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları sırasıyla uygulayınız:

### 1. Bağımlılıkları Yükleyin
Terminalde proje dizinine giderek gerekli paketleri kurun:
```bash
npm install
```

### 2. Ortam Değişkenlerini Ayarlayın
Kök dizinde bulunan `.env.example` dosyasının adını `.env` olarak değiştirin veya içeriği şu şekilde olan yeni bir dosya oluşturun:
```env
NEXT_PUBLIC_API_URL=[https://fakestoreapiserver.reactbd.org/api](https://fakestoreapiserver.reactbd.org/api)
```

### 3. API Client ve Hook'larını Oluşturun (Önemli!)
Uygulamanın çalışması için OpenAPI şemasından React Query hook'larının üretilmesi gerekmektedir:
```bash
npm run generate:api
```
*(Bu işlem `openapi.json` dosyasını okuyarak `src/api/generated` klasörüne gerekli tüm tipleri ve hook'ları otomatik olarak üretecektir.)*

### 4. Uygulamayı Başlatın
```bash
npm run dev
```
Tarayıcınızdan `http://localhost:3000` adresine giderek uygulamayı görüntüleyebilirsiniz.

---

## 📁 Proje Klasör Yapısı

Proje, ölçeklenebilir ve temiz kod prensiplerine uygun olarak kurgulanmıştır:

* **/public**: Favicon, ana logolar ve statik dosyalar.
* **/assets/images/**: Tasarımda kullanılan yerel görseller (ödeme logoları, kategori görselleri vb.).
* **/src**:
    * **/api/generated**: OpenAPI Codegen tarafından otomatik oluşturulan API fetch servisleri.
    * **/app**: Next.js App Router yapısı (Sayfalar ve Rotalar).
        * **/category**: Ürün listeleme, arama ve detaylı filtreleme sayfası.
        * **/product/[id]**: Dinamik ürün detay sayfası ve yorumlar.
        * **/cart**: Sepet yönetimi ve sipariş özeti sayfası.
        * **/fonts**: Tasarıma sadık kalmak için eklenen yerel **Satoshi** font ailesi.
    * **useCartStore.ts**: Zustand ile geliştirilen global sepet mantığı.
    * **/components**: Tekrar edilebilir (reusable) UI bileşenleri (Header, Footer, ProductCard vb.).

---

## 💡 Varsayımlar ve Eklenen Bonus Özellikler

* **Dinamik Veri Entegrasyonu:** API'de eksik olan renk ve beden seçenekleri, tasarıma sadık kalmak adına frontend tarafında dinamik olarak simüle edilmiştir.
* **Esnek API Yapısı:** API'den dönen paginated (sayfalı) veriler için esnek bir fallback mekanizması kurulmuştur.
* **Gerçek Zamanlı Filtreleme:** Kategori sayfasında URL query bazlı arama ve Sidebar filtreleme özellikleri anlık çalışacak şekilde geliştirilmiştir.
* **Yerel Tipografi:** Premium hissi için **Satoshi** font ailesi (Regular, Bold, Black) projeye lokal olarak entegre edilmiştir.
* **Tam Responsive:** Mobil ve tablet cihazlar için Tailwind grid/flex yapıları ile kusursuz uyum sağlanmıştır.
```
