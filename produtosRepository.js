import { connection } from './connection.js';

export async function listarProdutos() {
  const [registros] = await connection.query('SELECT * FROM produtos');
  return registros;
}

export async function inserirProduto(produto) {
  const comando = `INSERT INTO produtos (nome_produto, preco) VALUES (?, ?)`;
  const [info] = await connection.query(comando, [produto.nome_produto, produto.preco]);
  return info.insertId;
}
