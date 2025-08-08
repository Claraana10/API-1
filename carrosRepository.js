import { connection } from './connection.js';

export async function listarCarros() {
  const [registros] = await connection.query('SELECT * FROM Carros1');
  return registros;
}

export async function inserirCarro(carro) {
  const comando = `
    INSERT INTO Carros1 (Valor, Placa, modelo, ano_fabricacao, cor, ar_condicionado)
    VALUES (?, ?, ?, ?, ?, ?)`;
  const [info] = await connection.query(comando, [
    carro.Valor, carro.Placa, carro.modelo, carro.ano_fabricacao,
    carro.cor, carro.ar_condicionado
  ]);
  return info.insertId;
}



