const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    day: { type: String, required: true },
    task: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
