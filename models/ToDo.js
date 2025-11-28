const mongoose = require("mongoose");

const ToDoSchema = new mongoose.Schema({
    descricao: {type: String, required: true},
    titulo: {type: String, required: true}},
);

module.exports = mongoose.model("Tarefa", ToDoSchema)
