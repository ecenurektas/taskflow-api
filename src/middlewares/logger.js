const fs = require('fs');
const path = require('path');

const logsDir = path.join(__dirname, '..', '..', 'logs');
const logFilePath = path.join(logsDir, 'requests.log');

// gelen her istegi konsola ve logs/requests.log dosyasina kaydeder
function logger(req, res, next) {
  const start = Date.now();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const logLine = `[${timestamp}] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`;

    console.log(logLine);

    try {
      if (!fs.existsSync(logsDir)) {
        fs.mkdirSync(logsDir, { recursive: true });
      }
      fs.appendFileSync(logFilePath, logLine + '\n', 'utf-8');
    } catch (err) {
      console.error('Log dosyasına yazma hatası:', err.message);
    }
  });

  next();
}

module.exports = logger;