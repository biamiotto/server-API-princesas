import express from "express";
import princesas from "./src/data/princesas.js"

const app = express();
const serverPort = 3000;

app.get("/", (req, res) => {
    res.send("Bem-vindos(as) ao reino mágico das Princesas Disney! ✨👑")
});

app.get("/princesas", (req, res) => {
    res.json(princesas);
});

app.get("/princesas/:id", (req, res) => {
    let id = req.params.id;
    id = parseInt(id)
    const princesa = princesas.find(p => p.id === id);
    
    if(princesa) {
        res.status(200).json(princesa);
    } else {
        res.status(404).json({
        mensagem: "ID da princesa não encontrado!"
        })
    }
});

app.get("/princesas/nome/:nome", (req, res) => {
    let nome = req.params.nome.toLowerCase();

    const princesasEncontradas = princesas.filter(p => p.nome.
toLowerCase().includes(nome));

    if(princesasEncontradas.length > 0) {
        res.status(200).json(princesasEncontradas);
    } else {
        res.status(404).json({
            mensagem: "Nenhuma princesa encontrada com esse nome!"
        })
    }
}); 

app.get("/princesas/reino/:reino", (req, res) => {
    let reino = req.params.reino.toLocaleLowerCase();

    const princesasDoReino = princesas.filter((p) => p.reino.toLowerCase().includes(reino));
    
    if (princesasDoReino.length > 0) {
       res.status(200).json(princesasDoReino);
   } else {
        res.status(404).json({
            mensagem: "Nenhuma princesa encontrada nesse reino!"
        })
    }
});

app.get("/princesas/ativas/sim", (req, res) => {

   const resultados = princesas.filter((p) => p.ativa);
    
    if (resultados) {
       res.status(200).json(resultados);
   } else {
        res.status(404).json({
            mensagem: "Nenhuma princesa ativa encontrada!"
        })
    }
});

app.listen(serverPort, () => {
    console.log(`Servidor Funcionando na porta ${serverPort}!`)
});