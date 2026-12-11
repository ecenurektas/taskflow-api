# TaskFlow — Proje Tanıtım ve Tasarım Dokümanı

## 1. Projenin Amacı
TaskFlow, Node.js ve Express.js kullanılarak REST API mimarisiyle geliştirilmiş bir **Görev ve Proje Yönetim Sistemi** backend uygulamasıdır. Projenin amacı; temel sunucu kurulumu, modüler routing yapısı, CRUD operasyonları, middleware kullanımı ve JSON tabanlı kalıcı veri yönetimini çalışan bir servis üzerinde uygulamaktır.

## 2. Sistem Senaryosu
Bir yazılım şirketi, ekip içindeki görevleri, bu görevlerin bağlı olduğu projeleri ve çalışan sorumluluklarını merkezi bir sistem üzerinden takip etmek istemektedir. TaskFlow API, frontend veya mobil istemcilerin bağlanabileceği şu temel işlemleri sağlar:
- Yeni görev oluşturma ve ilgili çalışana/projeye atama
- Tüm görevleri listeleme
- Belirli bir görevin detay bilgilerini görüntüleme
- Görev bilgilerini (durum, öncelik, açıklama vb.) güncelleme
- Tamamlanan veya iptal edilen görevleri sistemden silme

## 3. Mimari ve Teknik Tasarım
Proje, sorumlulukların ayrılması (*Separation of Concerns*) prensibine uygun olarak katmanlandırılmıştır:
- **`src/server.js`:** Uygulamayı belirlenen port (`process.env.PORT || 3000`) üzerinde başlatır.
- **`src/app.js`:** Express örneğini oluşturur; `express.json()`, `logger`, `/api/tasks` rotaları, `404 Not Found` yakalayıcısı ve 4 parametreli merkezi hata yakalayıcısını sırayla bağlar.
- **`src/routes/tasks.js`:** `express.Router()` ile tüm CRUD endpoint'lerini yönetir. Geçersiz ID girişlerinde `400`, bulunamayan kayıtlarda `404` durum kodu döndürür.
- **`src/middlewares/logger.js`:** Gelen her HTTP isteğinin zaman damgasını, metodunu, hedef URL'ini, HTTP durum kodunu ve yanıt süresini (ms) hem konsola yazdırır hem de `logs/requests.log` dosyasına ekler.
- **`src/utils/fileHelper.js`:** Node.js'in yerleşik `fs` ve `path` modülleriyle `src/data/tasks.json` dosyasına işletim sisteminden bağımsız, UTF-8 destekli okuma ve yazma işlemlerini yürütür. Sunucu yeniden başlatıldığında veriler korunur.

## 4. Veri Modeli Tasarımı (`Task`)

| Alan | Veri Tipi | Zorunlu | Varsayılan | Açıklama |
| :--- | :--- | :---: | :--- | :--- |
| `id` | Number | Otomatik | Artan tamsayı | Görevin benzersiz kimliği |
| `title` | String | Evet | - | Görev başlığı |
| `description` | String | Hayır | `""` | Görev açıklaması |
| `project` | String | Hayır | `"Genel"` | Görevin bağlı olduğu proje adı |
| `assignee` | String | Hayır | `"Atanmadı"` | Sorumlu çalışan adı |
| `priority` | String | Hayır | `"medium"` | Öncelik düzeyi (`low`, `medium`, `high`) |
| `status` | String | Hayır | `"todo"` | Görev durumu (`todo`, `in-progress`, `completed`) |
| `createdAt` | String (ISO 8601) | Otomatik | Oluşturma anı | Kayıt zaman damgası |

### Örnek JSON Kaydı
```json
{
  "id": 1,
  "title": "Giriş ekranı API bağlantısı",
  "description": "Kullanıcı giriş formu için backend endpoint entegrasyonunu tamamla",
  "project": "Web Panel",
  "assignee": "Ahmet Yılmaz",
  "priority": "high",
  "status": "in-progress",
  "createdAt": "2026-12-11T08:00:00.000Z"
}
```

## 5. API Tasarım Özeti

| Metot | Endpoint | Gövde (Body) | Başarılı Yanıt | Olası Hatalar |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/tasks` | JSON (`title` zorunlu) | `201 Created` — Oluşturulan görev | `400 Bad Request` |
| `GET` | `/api/tasks` | - | `200 OK` — Tüm görev listesi ve sayısı | `500 Internal Server Error` |
| `GET` | `/api/tasks/:id` | - | `200 OK` — İlgili görev detayı | `400`, `404 Not Found` |
| `PUT` | `/api/tasks/:id` | JSON (güncellenecek alanlar) | `200 OK` — Güncellenmiş görev | `400`, `404 Not Found` |
| `DELETE` | `/api/tasks/:id` | - | `200 OK` — Silinen görev bilgisi | `400`, `404 Not Found` |

## 6. Test Süreci
Tüm CRUD uçları Postman ile test edilmiş ve ekran görüntüleri `docs/screenshots/` klasörüne eklenmiştir.