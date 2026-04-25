require('dotenv').config()

const express = require("express")

const mongoose = require("mongoose")
const cors = require("cors")
const TodoModel = require("./Models/Todo")

const app = express();

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGODB_URI || "mongodb+srv://teste:teste@cluster0.kgptnkf.mongodb.net/?appName=Cluster0")

app.get('/get', (req, res) =>{
    TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.put('/update/:id', (req, res) =>{
    const {id} = req.params;
    const {task} = req.body;
    TodoModel.findByIdAndUpdate(id, {task: task})
    .then(result => res.json(result))
    .catch(err => res.json(err))
})

app.post('/add', (req, res) =>{
    const task = req.body.task;
    TodoModel.create({
        task: task
    }).then(result => res.json(result))
    .catch(err => res.json(err))
})

app.listen(3001, () =>{
    console.log("Server is running on port 3001")
})

