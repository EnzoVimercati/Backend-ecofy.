const express = require('express');
const raizControllers = require('./controllers/raizControllers');
const produtorControler = require('./controllers/ProdutorControler');
const cadastroControler = require('./controllers/CadastroControler');
const lixodescartadoControler = require('./controllers/LixodescartadoController');
const lixeiraController = require('./controllers/LixeiraControllers');


const routes = express.Router();
// Rotas produto
// Rotas lixeira
routes.get('/lixeiraid', lixeiraController.searchLixeiraAllId);

routes.get('/produtoid', produtorControler.searchprodutoAllCod);
routes.get('/produtonome', produtorControler.searchprodutoAllNome);
routes.get('/produto/:nome', produtorControler.searchprodutoByNome);
// Criar produto
routes.post('/produto', produtorControler.createproduto);
// Atualizar produto
routes.put('/produto/:id', produtorControler.updateproduto);

// Rotas cadastro
routes.get('/cadastroid', cadastroControler.searchcadastroAllCod);
routes.get('/cadastronome', cadastroControler.searchcadastroAllNome);
routes.get('/cadastro/:nome', cadastroControler.searchcadastroByNome);
routes.get('/cadastroemail/:nome', cadastroControler.searchcadastroByemail);
//Criar cadastro
routes.post('/cadastro', cadastroControler.createcadastro)
//Atualizar cadastro
routes.put('/cadastro/:id', cadastroControler.updatecadastro)

// Rotas lixo descartado
routes.get('/lixoid', lixodescartadoControler.searchLixoAllId);
routes.get('/lixonome', lixodescartadoControler.searchLixoAllNome);
routes.get('/lixo/categoria/:categoria', lixodescartadoControler.searchLixoByCategoria);
routes.get('/lixo/nome/:nome', lixodescartadoControler.searchLixoByNome);
routes.get('/lixo/lixid/:lix_id', lixodescartadoControler.searchLixoByLixId);
//Criar lixo descartado
routes.post('/lixopost', lixodescartadoControler.createLixo)
//Atualizar lixo descartado
routes.put('/lixoput/:id', lixodescartadoControler.updateLixo)


// Rota Raiz
routes.get('/', raizControllers.raiz);
module.exports = routes;