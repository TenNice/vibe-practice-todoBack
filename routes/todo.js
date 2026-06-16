const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// GET /api/todos - 전체 할 일 조회 (최신순)
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: '서버 오류', error: err.message });
  }
});

// POST /api/todos - 할 일 추가
router.post('/', async (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ message: '할 일 내용을 입력해주세요.' });
  }

  try {
    const todo = await Todo.create({ text: text.trim() });
    res.status(201).json(todo);
  } catch (err) {
    res.status(400).json({ message: '생성 실패', error: err.message });
  }
});

// DELETE /api/todos/completed - 완료 항목 전체 삭제 (/:id 보다 먼저 선언)
router.delete('/completed', async (req, res) => {
  try {
    const result = await Todo.deleteMany({ completed: true });
    res.json({ deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ message: '서버 오류', error: err.message });
  }
});

// PATCH /api/todos/:id - 할 일 수정 (텍스트 변경 또는 완료 토글)
router.patch('/:id', async (req, res) => {
  const { text, completed } = req.body;

  if (text !== undefined && !text.trim()) {
    return res.status(400).json({ message: '할 일 내용을 입력해주세요.' });
  }

  try {
    const update = {};
    if (text !== undefined) update.text = text.trim();
    if (completed !== undefined) update.completed = completed;

    const todo = await Todo.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });

    if (!todo) return res.status(404).json({ message: '할 일을 찾을 수 없습니다.' });
    res.json(todo);
  } catch (err) {
    res.status(400).json({ message: '수정 실패', error: err.message });
  }
});

// DELETE /api/todos/:id - 할 일 단건 삭제
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ message: '할 일을 찾을 수 없습니다.' });
    res.json({ message: '삭제 완료', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: '서버 오류', error: err.message });
  }
});

module.exports = router;
