const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '..', 'data', 'tasks.json');

// gorevleri okur
function readTasks() {
  try {
    if (!fs.existsSync(dataFilePath)) {
      return [];
    }
    const data = fs.readFileSync(dataFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Dosya okuma hatası:', err.message);
    throw err;
  }
}

// gorev listesini kaydeder
function writeTasks(tasks) {
  try {
    const dir = path.dirname(dataFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dataFilePath, JSON.stringify(tasks, null, 2), 'utf-8');
  } catch (err) {
    console.error('Dosya yazma hatası:', err.message);
    throw err;
  }
}

module.exports = { readTasks, writeTasks };