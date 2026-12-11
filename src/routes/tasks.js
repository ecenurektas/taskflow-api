const express = require('express');
const router = express.Router();
const { readTasks, writeTasks } = require('../utils/fileHelper');

// 1. tum gorevleri listele -> GET /api/tasks
router.get('/', (req, res, next) => {
  try {
    const tasks = readTasks();
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (err) {
    next(err);
  }
});

// 2. tek bir gorevin detayini getir -> GET /api/tasks/:id
router.get('/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: 'Geçersiz görev ID' });
    }

    const tasks = readTasks();
    const task = tasks.find((t) => t.id === id);

    if (!task) {
      return res.status(404).json({ success: false, message: `${id} ID'li görev bulunamadı` });
    }

    res.status(200).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
});

// 3. yeni gorev olustur -> POST /api/tasks
router.post('/', (req, res, next) => {
  try {
    const { title, description, project, assignee, priority, status } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ success: false, message: 'Görev başlığı (title) zorunludur' });
    }

    const tasks = readTasks();
    const newId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;

    const newTask = {
      id: newId,
      title: title.trim(),
      description: description ? description.trim() : '',
      project: project ? project.trim() : 'Genel',
      assignee: assignee ? assignee.trim() : 'Atanmadı',
      priority: priority || 'medium',
      status: status || 'todo',
      createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    writeTasks(tasks);

    res.status(201).json({
      success: true,
      message: 'Görev başarıyla oluşturuldu',
      data: newTask
    });
  } catch (err) {
    next(err);
  }
});

// 4. mevcut gorevi guncelle -> PUT /api/tasks/:id
router.put('/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: 'Geçersiz görev ID' });
    }

    const tasks = readTasks();
    const index = tasks.findIndex((t) => t.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: `${id} ID'li görev bulunamadı` });
    }

    const { title, description, project, assignee, priority, status } = req.body;
    const currentTask = tasks[index];

    tasks[index] = {
      ...currentTask,
      title: title !== undefined ? title.trim() : currentTask.title,
      description: description !== undefined ? description.trim() : currentTask.description,
      project: project !== undefined ? project.trim() : currentTask.project,
      assignee: assignee !== undefined ? assignee.trim() : currentTask.assignee,
      priority: priority !== undefined ? priority : currentTask.priority,
      status: status !== undefined ? status : currentTask.status
    };

    writeTasks(tasks);

    res.status(200).json({
      success: true,
      message: 'Görev başarıyla güncellendi',
      data: tasks[index]
    });
  } catch (err) {
    next(err);
  }
});

// 5. gorevi sil -> DELETE /api/tasks/:id
router.delete('/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, message: 'Geçersiz görev ID' });
    }

    const tasks = readTasks();
    const index = tasks.findIndex((t) => t.id === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: `${id} ID'li görev bulunamadı` });
    }

    const deletedTask = tasks.splice(index, 1)[0];
    writeTasks(tasks);

    res.status(200).json({
      success: true,
      message: 'Görev başarıyla silindi',
      data: deletedTask
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;