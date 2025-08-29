const express = require('express');
const mongoose = require('mongoose');
const Task = require('./Task'); // Your Task model

const app = express(); // <-- app must be declared BEFORE using it

app.use(express.json());
app.use(express.static(__dirname)); // Serve your index.html

// Connect to MongoDB
mongoose.connect(
  'mongodb+srv://myuser:Icicle889470@cluster0.m8oaxyu.mongodb.net/toDObd?retryWrites=true&w=majority'
)
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

// Routes
app.get('/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

app.post('/tasks', async (req, res) => {
  const newTask = new Task({ day: req.body.day, task: req.body.task });
  await newTask.save();
  res.status(201).json(newTask);
});

app.delete('/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.status(200).json({ message: 'Task deleted' });
});

// Start server
app.listen(8000, () => console.log('Server running on port 8000'));
