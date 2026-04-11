# 🛒 Shop.co - E-Commerce Web Uygulaması

Bu proje, **Wibesoft Yazılım Frontend Developer** değerlendirme görevi kapsamında geliştirilmiş modern bir E-Ticaret web uygulamasıdır. 
Verilen Figma tasarımına piksel hassasiyetinde sadık kalınarak, istenen tüm modern web teknolojileriyle (Next.js, Zustand, TanStack Query vb.) ve en iyi kodlama pratikleriyle geliştirilmiştir.

---

## 🚀 Kullanılan Teknolojiler ve Kullanım Amaçları

Proje gereksinimlerinde belirtilen temel teknolojiler ve bunların projede hangi amaçla/nerede kullanıldığı aşağıda detaylandırılmıştır:

*   **React / Next.js (App Router):** Web uygulamasının temel altyapısı olarak kullanıldı. App Router'ın sunduğu modern sayfa yönlendirmesi (routing), Layout mimarisi ve SSR avantajlarından faydalanıldı.
*   **TypeScript:** Tüm projede (bileşen prop'ları, API yanıt modelleri, Zustand state'leri) tip güvenliği (type safety) sağlamak, geliştirici deneyimini artırmak ve olası hataları henüz kod yazım aşamasında engellemek için kullanıldı.
*   **TanStack Query (React Query v5):** API üzerinden ürünlerin listelenmesi, kategorilerin çekilmesi gibi asenkron veri işlemlerinde kullanıldı. Verilerin verimli bir şekilde önbelleklenmesi (cache yönetimi) ve yüklenme/hata (loading/error) durumlarının frontend'de kolayca yönetilebilmesi sağlandı.
*   **OpenAPI React Query Codegen:** API client ve fetch mantığını manuel olarak yazmak yerine, projedeki OpenAPI şeması kullanılarak `@7nohe/openapi-react-query-codegen` kütüphanesi yardımıyla otomatik üretildi. (*Bu yolla üretilen servisler `src/api/generated` altında konumlandırıldı.*)
*   **Zustand:** Uygulama genelinde sepet (Cart) yönetimini sağlamak amacıyla global state manager olarak kullanıldı. Ürün ekleme, silme, adet güncelleme ve toplam tutar hesaplama işlemleri merkezi bir store üzerinden (`useCartStore.ts`) yürütüldü.
*   **Tailwind CSS:** İstenen Figma tasarımına piksel hassasiyetinde (%100) sadık kalmak için UI geliştirme ve stil yönetiminde kullanıldı. Mobil uyumluluk (responsive design) ve grid/flex layout düzenleri utility class'lar ile hızlıca inşa edildi.
*   **Routing:** Sayfalar arası geçişlerde (`/`, `/category`, `/product/[id]`, `/cart`) Next.js'in yerleşik App Router yapısı (`next/navigation`) kullanıldı.
*   **Ekstra Kullanılan Kütüphaneler:** Projede ikon yönetimi için **Lucide React** (veya benzeri güncel ikon setleri), yardımcı UI araçları ve gereksinimleri karşılamak adına modern React ekosistemi kullanıldı.
*   **Environment Variables (.env):** API temel URL'i (`NEXT_PUBLIC_API_URL`) gibi ortama bağlı dinamik konfigürasyonlar, güvenlik ve esneklik amacıyla `.env` dosyasında tutuldu.

---

## 📁 Proje Klasör Yapısı ve Açıklamaları

Proje mimarisi, ölçeklenebilirlik ve temiz kod (clean code) prensipleri göz önünde bulundurularak aşağıdaki gibi kurgulanmıştır:

```text
📦 wibesoft-case
┣ 📂 public/              # Favicon, ana logolar ve statik dosyalar.
┣ 📂 assets/
┃ ┗ 📂 images/            # Tasarımda kullanılan yerel görseller (ödeme logoları, banner'lar vb.).
┣ 📂 src/
┃ ┣ 📂 api/
┃ ┃ ┗ 📂 generated/       # OpenAPI Codegen tarafından otomatik oluşturulan API fetch servisleri ve hook'lar.
┃ ┣ 📂 app/               # Next.js App Router yapısı (Sayfalar ve Rotalar).
┃ ┃ ┣ 📂 category/        # Kategori bazlı ürün listeleme, arama ve detaylı filtreleme sayfası.
┃ ┃ ┣ 📂 product/
┃ ┃ ┃ ┗ 📂 [id]/          # Dinamik ürün detay sayfası ve ürün yorumları.
┃ ┃ ┣ 📂 cart/            # Sepet yönetimi ve sipariş özeti sayfası.
┃ ┃ ┣ 📂 fonts/           # Tasarıma sadık kalmak için eklenen yerel Satoshi font ailesi.
┃ ┃ ┣ layout.tsx          # Navbar ve Footer gibi global bileşenleri içeren ana layout.
┃ ┃ ┗ page.tsx            # Uygulamanın anasayfası (Home).
┃ ┣ 📂 components/        # Tekrar edilebilir (reusable) UI bileşenleri.
┃ ┃ ┣ 📂 ui/              # Butonlar, inputlar, modallar gibi temel atomik UI elementleri.
┃ ┃ ┣ Header.tsx          # Üst navigasyon ve arama çubuğu bileşeni.
┃ ┃ ┣ Footer.tsx          # Sayfa alt bilgi alanı.
┃ ┃ ┗ ProductCard.tsx     # Listelemelerde kullanılan ortak ürün kartı bileşeni.
┃ ┣ 📂 store/
┃ ┃ ┗ useCartStore.ts     # Zustand ile geliştirilen global sepet mantığı.
┃ ┗ 📂 utils/             # Fiyat formatlama ve ortak yardımcı fonksiyonlar.
┣ .env.example            # Örnek ortam değişkenleri yapılandırma dosyası.
┣ openapi.json            # API endpoint tanımlarını içeren Swagger/OpenAPI şeması.
┣ tailwind.config.ts      # Tailwind renk, font ve breakpoint konfigürasyonları.
┗ README.md               # Proje dökümantasyonu (Şu an okuduğunuz dosya).
```

---

## 🛠️ Kurulum ve Başlatma (Adım Adım)

Projeyi yerel geliştirme ortamınızda çalıştırmak için aşağıdaki adımları sırasıyla uygulayınız:

### 1. Projeyi Klonlayın ve Bağımlılıkları Yükleyin
Terminalde proje dizinine giderek gerekli paketleri yükleyin:
```bash
npm install
# veya
yarn install
```

### 2. Ortam Değişkenlerini Ayarlayın
Kök dizinde bulunan `.env.example` dosyasının adını `.env` olarak değiştirin veya içeriği şu şekilde olan yeni bir dosya oluşturun:
```env
NEXT_PUBLIC_API_URL=https://fakestoreapiserver.reactbd.org/api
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

##  Varsayımlar ve Eklenen Bonus Özellikler

* **Dinamik Veri Entegrasyonu:** API'de eksik olan renk ve beden seçenekleri, tasarıma sadık kalmak adına frontend tarafında dinamik olarak simüle edilmiştir.
* **Esnek API Yapısı:** API'den dönen paginated (sayfalı) veriler için esnek bir fallback mekanizması kurulmuştur.
* **Gerçek Zamanlı Filtreleme:** Kategori sayfasında URL query bazlı arama ve Sidebar filtreleme özellikleri anlık çalışacak şekilde geliştirilmiştir.
* **Kullanıcı Deneyimi (UX) İyileştirmeleri:**
  * Sepet sayfasındaki ürünlere tıklandığında doğrudan ilgili **ürün detay sayfasına (`/product/[id]`) yönlendirme** özelliği eklendi.
  * Sayfa geçişlerinde ve veri yüklenirken kullanıcıyı bilgilendiren iskelet ekranlar (Skeleton loading) uygulandı.
* **Yerel Tipografi:** Premium hissi için **Satoshi** font ailesi (Regular, Bold, Black) projeye lokal olarak entegre edilmiştir.
* **Tam Responsive:** Mobil ve tablet cihazlar için Tailwind grid/flex yapıları ile kusursuz uyum sağlanmıştır.
```
