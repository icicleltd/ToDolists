const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB Atlas
mongoose.connect(const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://myuser:Icicle889470@cluster0.m8oaxyu.mongodb.net/toDObd?retryWrites=true&w=majority', 
{ useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));


// Task schema
const taskSchema = new mongoose.Schema({
    name: String,
    date: { type: Date, default: Date.now }
});

const Task = mongoose.model('Task', taskSchema, 'tasks'); // 'tasks' is your collection name

// Routes
app.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

app.post('/tasks', async (req, res) => {
    const task = new Task({ name: req.body.name });
    await task.save();
    res.json(task);
});

app.delete('/tasks/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted' });
});

app.listen(5000, () => console.log('Server running on port 5000'));
