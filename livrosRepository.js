import { connection } from './connection.js';

export async function listarLivros() {
  const [registros] = await connection.query('SELECT * FROM livros');
  return registros;
}

export async function inserirLivro(livro) {
  const comando = `
    INSERT INTO livros (titulo, autor, ano_publicacao, genero, editora, preco)
    VALUES (?, ?, ?, ?, ?, ?)`;
  const [info] = await connection.query(comando, [
    livro.titulo, livro.autor, livro.ano_publicacao, livro.genero,
    livro.editora, livro.preco
  ]);
  return info.insertId;
}