const { mongoose } = require('./db');
const { Schema } = mongoose;
const taskSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: {
      type: String,
      enum: ['todo', 'in-progress', 'done'],
      default: 'todo'
    },
    owner: { type: String }
  },
  { timestamps: true }
);
const Task = mongoose.model('Task', taskSchema);
module.exports = Task;