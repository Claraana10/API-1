// app.js
import express from 'express';
const app = express();
app.use(express.json());

import { listarTimes, inserirTime } from './timesFutebolRepository.js';
import { listarTrabalhos, inserirTrabalho } from './trabalhosMotosRepository.js';
import { listarPizza, inserirPizza } from './pizzaRepository.js';
import { listarSeries, inserirSerie } from './seriesRepository.js';
import { listarFilmes, inserirFilme } from './filmesRepository.js';
import { listarLivros, inserirLivro } from './livrosRepository.js';
import { listarCarros, inserirCarro } from './carrosRepository.js';
import { listarClientes, inserirCliente } from './clientesRepository.js';
import { listarProdutos, inserirProduto } from './produtosRepository.js';
import { listarVendas, inserirVenda } from './vendasRepository.js';

app.use(express.json());

app.get('/times', async (req, res) => res.send(await listarTimes()));
app.post('/times', async (req, res) => res.send({ id: await inserirTime(req.body) }));

app.get('/trabalhos', async (req, res) => res.send(await listarTrabalhos()));
app.post('/trabalhos', async (req, res) => res.send({ id: await inserirTrabalho(req.body) }));

app.get('/pizza', async (req, res) => res.send(await listarPizza()));
app.post('/pizza', async (req, res) => res.send({ id: await inserirPizza(req.body) }));

app.get('/series', async (req, res) => res.send(await listarSeries()));
app.post('/series', async (req, res) => res.send({ id: await inserirSerie(req.body) }));

app.get('/filmes', async (req, res) => res.send(await listarFilmes()));
app.post('/filmes', async (req, res) => res.send({ id: await inserirFilme(req.body) }));

app.get('/livros', async (req, res) => res.send(await listarLivros()));
app.post('/livros', async (req, res) => res.send({ id: await inserirLivro(req.body) }));

app.get('/carros', async (req, res) => res.send(await listarCarros()));
app.post('/carros', async (req, res) => res.send({ id: await inserirCarro(req.body) }));

app.get('/clientes', async (req, res) => res.send(await listarClientes()));
app.post('/clientes', async (req, res) => res.send({ id: await inserirCliente(req.body) }));

app.get('/produtos', async (req, res) => res.send(await listarProdutos()));
app.post('/produtos', async (req, res) => res.send({ id: await inserirProduto(req.body) }));

app.get('/vendas', async (req, res) => res.send(await listarVendas()));
app.post('/vendas', async (req, res) => res.send({ id: await inserirVenda(req.body) }));



app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});