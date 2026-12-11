const express = require('express');
const logger = require('./middlewares/logger');
const tasksRouter = require('./routes/tasks');

const app = express();

// 1. JSON body parser
app.use(express.json());

// 2. logger middleware
app.use(logger);

// 3. durum kontrol ucu
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'TaskFlow API çalışıyor',
    endpoints: '/api/tasks'
  });
});

// 4. gorev rotalari
app.use('/api/tasks', tasksRouter);

// 5. 404 - tanimsiz rota yakalayici
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `${req.method} ${req.originalUrl} endpoint'i bulunamadı`
  });
});

// 6. Merkezi hata yakalayıcı (4 parametreli)
app.use((err, req, res, next) => {
  console.error('Sunucu hatası:', err.message);
  res.status(500).json({
    success: false,
    message: 'Sunucu tarafında beklenmeyen bir hata oluştu'
  });
});

module.exports = app;