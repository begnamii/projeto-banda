//#region Imports
import express from "express";
import {fileURLToPath} from 'node:url';
import {manipuladorConvite} from "./manipulador/manipulador.js";

//#endregion

//#region Configurações do servidor
export const app = express();
app.use(express.json());

//#endregion

//#region Fazer os back ver o front
const pastaFront = fileURLToPath(new URL("../FRONTEND/", import.meta.url));

app.use(express.static(pastaFront));

app.use(express.urlencoded({extended: true}));

//#endregion

//#region Rota
//1 - Bem vindo
app.get("/", (req, res) => {
    res.redirect("/pages/index.html");
});

//2 - Post formulário de convite
app.post("/convites", async (req, res) => {
    try{
        const convite = await manipuladorConvite(req.body);
        res.status(201).json({mensagem: "Entrada de convite realizado com sucesso! ✉️"});
    }
    catch(error){
        //para o cliente
        res.status(400).json({erro: error.message});
        //para o dev
        console.log("erro", error)
    }
});
//#endregion

//#region Funções auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});

//#endregion