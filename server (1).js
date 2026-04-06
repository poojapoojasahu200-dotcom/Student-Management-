const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());



// Data base se connect
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
const studentSchema = new mongoose.Schema({
    name: String,
    roll: Number,
    course: String,
    branch: String
});

const Student = mongoose.model("Student", studentSchema);



// Student ko Add
app.post("/add", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.send("Added");
});

app.get("/students", async (req, res) => {
    const branch = req.query.branch;

    if (branch && branch !== "All") {
        const data = await Student.find({ branch: branch });
        res.json(data);
    } else {
        const data = await Student.find();
        res.json(data);
    }
});



function filterBranch(branch) {
    let url = "http://localhost:3000/students";

    if (branch !== "All") {
        url += `?branch=${branch}`;
    }

    fetch(url)
    .then(res => res.json())
    .then(data => display(data));
}

// Student ko Delete
app.delete("/delete/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

// Student ko Update
app.put("/update/:id", async (req, res) => {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated");
});

app.listen(3000, () => console.log("Server running on port 3000"));