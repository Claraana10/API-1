import { connection } from './connection.js';

export async function listarFilmes() {
  const [registros] = await connection.query('SELECT * FROM filmes');
  return registros;
}

export async function inserirFilme(filme) {
  const comando = `
    INSERT INTO filmes (titulo, ano_lancamento, genero, duracao_minutos, diretor, avaliacao)
    VALUES (?, ?, ?, ?, ?, ?)`;
  const [info] = await connection.query(comando, [
    filme.titulo, filme.ano_lancamento, filme.genero,
    filme.duracao_minutos, filme.diretor, filme.avaliacao
  ]);
  return info.insertId;
}