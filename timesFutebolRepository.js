import { connection } from './connection.js';

export async function listarTimes() {
  const [registros] = await connection.query('SELECT * FROM times_futebol');
  return registros;
}

export async function inserirTime(time) {
  const comando = `
    INSERT INTO times_futebol (nome, cidade, estado, pais, ano_fundacao)
    VALUES (?, ?, ?, ?, ?)`;
  const [info] = await connection.query(comando, [
    time.nome, time.cidade, time.estado, time.pais, time.ano_fundacao
  ]);
  return info.insertId;
}