const express = require('express');

require("./db");

const ToDo = require("./models/ToDo");

const app = express();
const cors = require("cors");


const PORT = 3000;

app.use(cors());

app.use(express.json());


// O SINAL DE / SIGNIFICA O LOCALHOST
app.get('/', (req, res) => {
    res.status(200).send('Bem-vindo a API')
})

app.get('/tarefas', async (req, res) => {
    try {
        const tarefas = await ToDo.find();
        res.json(tarefas);

    } catch (error) {
        res.status(500).json({erro: "Erro ao buscar Tarefas"});

    }
});

app.get("/tarefas/:id", async (req, res) => {
    const {id} = req.params;
    try {
        const tarefa = await ToDo.findById(id);
        if (!tarefa){
            res.status(404).json({erro: "Tarefa não encontrada"});
        }
        res.json(tarefa);
    } catch (error) {
        res.status(500).json({erro: "Erro ao buscar Tarefa"});
    }

});

app.post('/tarefas', async (req, res) => {
    const { titulo, descricao} = req.body;
    if (!titulo && !descricao) {
        return res.status(400).json({erro: "Titulo e descrição não enviados"})
    }
    try{
    const novaTarefa = new ToDo ({ titulo, descricao });
    await novaTarefa.save();
    res.status(201).json(novaTarefa);
    } catch (error) {
        res.status(500).json({erro: "Erro ao criar Tarefa"})
    }
});

app.put("/tarefas/:id", async (req, res) => {
    const {id} = req.params;
    const {titulo, descricao} = req.body;
    if (!descricao && !titulo) {
        return res.status(400).json({ erro: "Descrição nao enviada"});
    }
    try {
        const tarefaAtualizada = await ToDo.findByIdAndUpdate(
            id,
            { titulo, descricao },
            { new: true}
        );
        if (!tarefaAtualizada) {
            return res.status(404).json({erro: "Tarefa não encontrada"});
        }
        res.json(tarefaAtualizada);
    } catch (error){
        res.status(500).json({erro: "Erro ao atualizar Tarefa"})       
    }    
});

app.delete("/tarefas/:id", async (req, res) => {
    const {id} = req.params;
    try {
        const tarefa = await ToDo.findByIdAndDelete(id);
        if (!tarefa) {
            return res.status(404).json({erro: "Tarefa não encontrada"});
        }
        res.status(204).send()
    } catch (error) {
        res.status(500).json({erro: "Erro ao excluir Tarefa"});
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})

//NPM RUN DEV APÓS INSTALAR O NODEMON(IGUAL LIVE SERVER)




