const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, '할 일 내용을 입력해주세요.'],
      trim: true,
      maxlength: [100, '할 일은 100자 이내로 입력해주세요.'],
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Todo', todoSchema);
