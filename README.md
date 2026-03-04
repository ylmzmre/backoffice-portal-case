# 🚀 Backoffice Shift Management Portal

Bu proje, yüksek performanslı ve erişilebilir bir vardiya yönetim paneli sunar.

## 🛠️ Kurulum

1. `npm install`
2. `npx json-server --watch db.json --port 3001` (Backend)
3. `npm run dev` (Frontend)
4. `npx vitest` (UnitTest)

## 📂 Mimari Yapı

Proje **Feature-Based** mimari kullanır:

- **`features/shifts/`**: Tüm vardiya mantığı kapsüllenmiştir.Her özellik (shifts gibi) kendi API'sini, testini, tipini
  ve bileşenini kendi klasöründe taşır.
- **`hooks/`**: TanStack Query ile optimistic UI ve cache yönetimi sağlanır.Bileşenler (UI) sadece "görüntü"den sorumludur.
  Tüm zeka (useShifts, useDashboardLogic) özel hook'lardadır.
- **`components/`**: performanslı (Virtualization) bileşenler.1000 personelli bir veri seti olduğu senaryoda bunların
  hepsini DOM'a basmak sayfayı kaydırırken takılmalara yol açacağı için Virtual Scrolling optimizasyonunu entegre ettik.
- Mevcut case küçük ölçekli olduğu için "Props + Custom Hook" yapısı kullanılmıştır. Shifts, users ve updateShift gibi verileri Dashboard -> Modal -> ShiftForm
  gibi katmanlar arasında sürekli elden ele (props) taşıyoruz. Ancak sayfalar artar ve ihtiyaç duyulur ise bunları Context kullanarakta ShiftForm veya bir başka sayfaya bu veriyi direkt Context'ten çektirebiliriz.

## ⚡ Özellikler

- **Cache:** TanStack Query ile akıllı veri yönetimi.
- **Test:** Vitest ve React Testing Library ile %100 kapsama hedefi.
- **Build & Performans:** Brotli sıkıştırma ve manuel chunk ayarları ile optimize edilmiş paket boyutu. Uygulama,
  Route-based Splitting stratejisiyle yapılandırılmıştır.Vite yapılandırmasında (vite.config.ts) Manual Chunks stratejisi kullanılmıştır. Gereksiz Re-render’ların Önlenmesi için React'in rendering döngüsü optimize edilmiştir

## Proje Yapı Şeması

        src/
        ├── features/
        │   ├── auth/
        │   └── shifts/                           # Vardiya Özelliği (Feature-Based)
        │   │   ├── services/                     # Veri Kaynağı Katmanı
        │   │   │   └── shiftService.ts
        │   │   ├── config/                       # Global Yapılandırma
        │   │   │   └── rules.ts
        │   │   ├── schemas/                      # Veri Doğrulama (Validation)
        │   │   │   └── shiftSchema.ts
        │   │   ├── utils/
        │   │   │   ├── collision.ts.             # Vardiya Çakışma Denetimi
        │   │   │   └── processShift.ts.          # Veri Dönüştürme (Adapter)
        │   │   ├── components/                   # Sunum Katmanı (UI)
        │   │   │   ├── ShiftForm/
        │   │   │   │   ├── index.tsx
        │   │   │   │   ├── ActionButtons.tsx
        │   │   │   │   ├── TimeInputs.tsx
        │   │   │   │   └── UserSelector.tsx
        │   │   │   ├── ShiftHistory/
        │   │   │   │   ├── index.tsx
        │   │   │   │   └── ShiftLogs.ts.
        │   │   │   ├── ShiftStats/
        │   │   │   │   ├── index.tsx
        │   │   │   │   ├── AdminStatsTable.tsx
        │   │   │   │   ├── AdminStatsTable.test.tsx.  <-- (Bileşen Testi)
        │   │   │   │   ├── StaffStatsCards.tsx
        │   │   │   │   └── StatCard.tsx
        │   │   │   ├── ShiftCalendar.tsx
        │   │   │   └── ShiftModal.tsx
        │   │   ├── hooks/ # İş Mantığı & State Katmanı
        │   │   │   ├── useShifts.ts    # Veri çekme (Fetching), silme (Mutation) ve önbellek (Cache) yönetimini yapar.
        │   │   │   ├── useShiftValidation.ts   # Form girişlerini shiftSchema üzerinden denetler ve anlık hata mesajları üretir.
        │   │   │   ├──useShifts.test.tsx.       <-- (Hook Testi)
        │   │   │   └── useDashboardLogic.ts    # İstatistiksel hesaplamalar (toplam saat, personel sayısı vb.) mantığını yürütür.
        │   │   └── types/                      # Tip Tanımlamaları
        │   │       └── index.ts
        │   ├── components/ # Ortak UI Bileşenleri
        │   │   ├── layaout/
        │   │   │   └── Header.tsx/
        │   │   └── ui/
        │   │       ├── LoadingSpinner.tsx
        │   │       └── Modal.tsx
        │   ├── pages/
        │   │   └── Dashboard.tsx
        │   ├── test/ # Global Test Kurulumu (setup.ts)
        │   │   └── setup.tsx
        └── App.tsx

## Business Kuralları Varsayımları

- Header kısmından geçici olarak test edilmesi kolay olması için kullanıcı değişikliği dropdown ile gerçekleştiriliyor.
- Örnek Senaryoda Çalışanlar takvimde müsait alanlara vardiya talebi girebilirler.
- Yöneticinin onayladığı vardiya diğer çalışanların ekranında girilemez hale gelir.
- Yönetici gelen vardiya taleplerini onaylayabilir ya da rededebilir.
- Yönetici gelen vardiya taleplerinin zamanlamasını güncelleyebilir.
- Yönetici takvimde boş kalan alanları kişilere vardiya olarak atayabilir.
- Çalışanlar kesişen saat dilimlerinde vardiya giremez.
- Aynı zaman dilimine ya da saat bazlı çakışmalar olan vardiya taleplerinde yönetici isterse birini onaylar diğer kesişen vardiyalar otomatik iptal edilir.
- Ya da aynı senaryoda yönetici istekte bulunan çalışanların vardiyalarını uygun şekilde ayarlayarak onaylayabilir.
- Haftalık 45 saatin üzerinde vardiya talabinde bulunmak istediğinde onaylamayıp uyarı veriyoruz.
- Günlük 12 saatin üzerindeki vardiya taleplerini ihlal olarak yöneticiye bildirmekteyiz.
- Aynı alandan çalışanlarda kişisel analizlerini takip edebilir.
- Yönetici bu alandan genel çalışanların analizlerini inceleyebilir.
- Vardiya kayıtları alanı yönetici için genel vardiya durum kontrolü çalışanlar içinse kişisel vardiya durum kontrolü alanıdır.
