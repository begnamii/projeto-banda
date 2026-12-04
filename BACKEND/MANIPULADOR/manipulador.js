//#region Imports
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomUUID} from 'node:crypto';

//#endregion

//#region Configurações
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const caminhoDados = path.join(__dirname, "..", "BD", "tabela_convites.json");

//#endregion

//#region Lógicas
//Lista todos
export async function listarTodos() {
    const conteudo = await fs.readFile(caminhoDados, 'utf-8');
    return JSON.parse(conteudo);
}

//Salvar todos
export async function salvarTodos(cadastros) {
    await fs.writeFile(caminhoDados, JSON.stringify(cadastros, null, 2), 'utf-8');
}

//Manipular os convites
export async function manipuladorConvite(dados) {
    const conteudo = await fs.readFile(caminhoDados, 'utf-8');
    const convites = JSON.parse(conteudo);
    console.log(dados);
    const convite = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone,
        nome_evento: dados.nome_evento,
        data: dados.data,
        hora: dados.hora,
        duracao: dados.duracao,
        local: dados.local,
        estimativa: dados.estimativa,
        tipo_ambiente: dados.tipo_ambiente
    };

    convites.push(convite);
    await fs.writeFile(caminhoDados, JSON.stringify(convites, null, 2), 'utf-8');
    return convite;
}
//#endregion