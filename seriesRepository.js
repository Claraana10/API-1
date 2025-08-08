import { connection } from './connection.js';

export async function listarSeries() {
  const [registros] = await connection.query('SELECT * FROM series');
  return registros;
}

export async function inserirSerie(serie) {
  const comando = `
    INSERT INTO series (titulo, ano_lancamento, genero, temporadas, criador, avaliacao)
    VALUES (?, ?, ?, ?, ?, ?)`;
  const [info] = await connection.query(comando, [
    serie.titulo, serie.ano_lancamento, serie.genero,
    serie.temporadas, serie.criador, serie.avaliacao
  ]);
  return info.insertId;
}