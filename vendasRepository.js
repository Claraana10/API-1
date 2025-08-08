import { connection } from './connection.js';

export async function listarVendas() {
  const [registros] = await connection.query('SELECT * FROM vendas');
  return registros;
}

export async function inserirVenda(venda) {
  const comando = `INSERT INTO vendas (data_venda, id_cliente, id_produto) VALUES (?, ?, ?)`;
  const [info] = await connection.query(comando, [
    venda.data_venda, venda.id_cliente, venda.id_produto
  ]);
  return info.insertId;
}
