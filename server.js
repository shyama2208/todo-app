const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
const path = require("path");

mongoose.connect("mongodb://127.0.0.1:27017/todoDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const Todo = require("./models/Todo");


app.get("/", (req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});

// Add Task
app.post("/add", async (req, res) => {

    const newTodo = new Todo({
        task: req.body.task
    });

    await newTodo.save();

    res.send("Task Added");
});


// Show Tasks
app.get("/tasks", async (req, res) => {

    const todos = await Todo.find();

    res.json(todos);
});


// Delete Task
app.delete("/delete/:id", async (req, res) => {

    await Todo.findByIdAndDelete(req.params.id);

    res.send("Task Deleted");
});


app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});