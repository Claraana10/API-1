import { connection } from './connection.js';

export async function listarTrabalhos() {
  const [registros] = await connection.query('SELECT * FROM trabalhos_motos');
  return registros;
}

export async function inserirTrabalho(trabalho) {
  const comando = `
    INSERT INTO trabalhos_motos (placa_moto, modelo, descricao_trabalho, data_entrada, data_saida, status, valor)
    VALUES (?, ?, ?, ?, ?, ?, ?)`;
  const [info] = await connection.query(comando, [
    trabalho.placa_moto, trabalho.modelo, trabalho.descricao_trabalho,
    trabalho.data_entrada, trabalho.data_saida, trabalho.status, trabalho.valor
  ]);
  return info.insertId;
}