# TaskFlow API

Yazılım ekiplerinin görevlerini, projelerini ve sorumluluklarını takip edebilmesi için Node.js ve Express.js ile geliştirilmiş RESTful Görev ve Proje Yönetim Sistemi API'sidir.

## Kullanılan Teknolojiler
- **Node.js** (Çalışma ortamı, `fs` ve `path` dahili modülleri)
- **Express.js** (Web framework ve routing)
- **JSON** (Kalıcı yerel veri depolama)
- **Postman** (API testleri)

## Klasör Yapısı
```text
taskflow-api/
├── src/
│   ├── data/
│   │   └── tasks.json          # Kalıcı görev verileri
│   ├── middlewares/
│   │   └── logger.js           # İstek loglama middleware'i
│   ├── routes/
│   │   └── tasks.js            # Görev CRUD rotaları
│   ├── utils/
│   │   └── fileHelper.js       # JSON dosya okuma/yazma yardımcıları
│   ├── app.js                  # Express uygulama yapılandırması
│   └── server.js               # Sunucu başlatma dosyası
├── docs/
│   ├── proje-tanitim.md        # Proje tanıtım, veri modeli ve API dokümanı
│   └── screenshots/            # Postman test ekran görüntüleri
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Kurulum ve Çalıştırma

1. Repoyu bilgisayarınıza indirin:
   ```bash
   git clone <repo-linkiniz>
   cd taskflow-api
   ```

2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

3. *(İsteğe bağlı)* Farklı bir port kullanmak için `.env.example` dosyasını referans alarak `.env` oluşturun. Varsayılan port `3000`'dir.

4. Sunucuyu başlatın:
   ```bash
   # Normal çalıştırma
   npm start

   # Geliştirme modu (otomatik yeniden başlatma)
   npm run dev
   ```

5. Sunucu `http://localhost:3000` adresinde çalışacaktır.

## API Endpoint'leri

| Metot | Endpoint | Açıklama | Başarılı Kod |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/tasks` | Yeni görev oluşturur | `201 Created` |
| `GET` | `/api/tasks` | Tüm görevleri listeler | `200 OK` |
| `GET` | `/api/tasks/:id` | Belirli bir görevin detayını getirir | `200 OK` |
| `PUT` | `/api/tasks/:id` | Mevcut görevi günceller | `200 OK` |
| `DELETE` | `/api/tasks/:id` | Belirli bir görevi siler | `200 OK` |

## Örnek Yeni Görev İsteği (`POST /api/tasks`)
```json
{
  "title": "Hata yönetimi testlerini yaz",
  "description": "400 ve 404 dönen uç noktaları Postman üzerinde doğrula",
  "project": "TaskFlow API",
  "assignee": "Zeynep Aydın",
  "priority": "high",
  "status": "todo"
}
```

## Dokümantasyon ve Test Kanıtları
- Proje tanıtım dokümanı: [`docs/proje-tanitim.md`](docs/proje-tanitim.md)
- Postman ekran görüntüleri: `docs/screenshots/`