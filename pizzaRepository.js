import { connection } from './connection.js';

export async function listarPizza() {
  const [registros] = await connection.query('SELECT * FROM pizza');
  return registros;
}

export async function inserirPizza(pizza) {
  const comando = `
    INSERT INTO pizza (sabor,tamanho,preco)
    VALUES (?, ?, ?)`;
  const [info] = await connection.query(comando, [
    pizza.sabor,pizza.tamanho,pizza.preco
  ]);
  return info.insertId;
}