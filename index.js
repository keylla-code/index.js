const express = require('express'); //Importa o express
const app = express(); // Inicializa o servidor
const porta = 3000; // Instalando o valor da porta 3000

app.get('/', (req, res) => {
    res.json({nome: "Keylla"})
})

app.get('/turma', (req, res) => {
    res.json({
        sala: "3 ano B - desenvolvimento de sistemas",
        escola: "E.E Marlene Leite da Silva",
        periodo: "Técnico (PEI)",
        totalAlunos: 24
    })
    
})

app.get('/lanche/:dia', (req, res) => {
    const diaSemana = req.paramas.dia.toLowerCase();

    if(diaSemana === "segunda") {
        res.json({
            parto: "Macarronada"
        })  
    } else if(diaSemana === "sexta") {
        res.json({
            prato: "Pizza"
        })
    } else {
        res.json({
            prato: "Arroz com Ovo"
        })
    }
})

// Liga o servidor 
app.listen(porta, () => {
    console.log("Servidor iniciando na porta: " + porta);
})