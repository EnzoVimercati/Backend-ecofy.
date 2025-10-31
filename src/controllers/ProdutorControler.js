const knex = require('../database/index.js');

// Controlador Produto
module.exports = {
    async searchprodutoAllCod(req, res) {
        const result = await knex('produto').orderBy('prod_id');
        return res.status(200).send(result);
    },

    async searchprodutoAllNome(req, res) {
        const result = await knex('produto').orderBy('prod_nome');
        return res.status(200).send(result);
    },

    async searchprodutoByNome(req, res) {
        try {
            const { nome } = req.params;
            if (!nome) {
                return res.status(400).send({ msg: 'Nome é obrigatório para o filtro.' })
            }
 
            const result = await knex('produto')
                .where('prod_nome', 'like', `%${nome}%`)
                .orderBy('prod_nome');

            return res.status(200).send(result);
        }catch(error){
            return res.status(500).send({
                msg: 'Erro ao buscar produto por nome.',
                error: error.message
            });
        }
    },

    async createproduto(req, res) {
        const { prod_nome, prod_quantidade_estoque, prod_preco, prod_categoria, prod_foto } = req.body;

        if (!prod_nome) return res.status(400).send({ msg: 'Nome do produto é obrigatório.' });

        const dados = {
            prod_nome,
            prod_quantidade_estoque,
            prod_preco,
            prod_categoria,
            prod_foto
        };

        await knex('produto').insert(dados);
        return res.status(201).send(dados);
    },

    async updateproduto(req, res) {
        const { id } = req.params; 
        const { prod_nome, prod_quantidade_estoque, prod_preco, prod_categoria, prod_foto } = req.body;

        const data = {
            prod_nome,
            prod_quantidade_estoque,
            prod_preco,
            prod_categoria,
            prod_foto
        };

        await knex('produto').update(data).where({ prod_id: id });
        return res.status(200).send({ msg: 'Atualização efetuada com sucesso!' });
    }
};
