const knex = require('../database/index.js');

// Controlador Lixo Descartado
module.exports = {
    async searchLixoAllId(req, res) {
        const result = await knex('lixo_descartado').orderBy('lid_id');
        return res.status(200).send(result);
    },

    async searchLixoAllNome(req, res) {
        const result = await knex('lixo_descartado').orderBy('lid_nome');
        return res.status(200).send(result);
    },

    async searchLixoByCategoria(req, res) {
        try {
            const { categoria } = req.params;
            if (!categoria) {
                return res.status(400).send({ msg: 'Categoria é obrigatória para o filtro.' });
            }

            const result = await knex('lixo_descartado')
                .where('lid_categoria', 'like', `%${categoria}%`)
                .orderBy('lid_categoria');

            return res.status(200).send(result);
        } catch (error) {
            return res.status(500).send({
                msg: 'Erro ao buscar lixo por categoria.',
                error: error.message
            });
        }
    },
    
    async searchLixoByLixId(req, res) {
        try {
            const { lix_id } = req.params;
            if (!lix_id) {
                return res.status(400).send({ msg: 'lix_id é obrigatório para o filtro.' });
            }

            const result = await knex('lixo_descartado')
                .where('lix_id', '=', lix_id)
                .orderBy('lix_id');

            if (result.length === 0) {
                return res.status(404).send({ msg: 'Nenhum lixo descartado encontrado para este lix_id.' });
            }

            return res.status(200).send(result);
        } catch (error) {
            return res.status(500).send({
                msg: 'Erro ao buscar lixo descartado por lix_id.',
                error: error.message
            });
        }
    },

    async searchLixoByNome(req, res) {
        try {
            const { nome } = req.params;
            if (!nome) {
                return res.status(400).send({ msg: 'Nome é obrigatório para o filtro.' });
            }

            const result = await knex('lixo_descartado')
                .where('lid_nome', 'like', `%${nome}%`)
                .orderBy('lid_nome');

            return res.status(200).send(result);
        } catch (error) {
            return res.status(500).send({
                msg: 'Erro ao buscar lixo por nome.',
                error: error.message
            });
        }
    },

    async createLixo(req, res) {
        const { lid_nome, lid_quantidade_descartada, lid_valor_moedas, lid_categoria, lid_peso, lix_id, cad_id } = req.body;

        if (!lid_nome) return res.status(400).send({ msg: 'Nome do lixo é obrigatório.' });

        const dados = {
            lid_nome,
            lid_quantidade_descartada,
            lid_valor_moedas,
            lid_categoria,
            lid_peso,
            lix_id,
            cad_id
        };

        await knex('lixo_descartado').insert(dados);
        return res.status(201).send(dados);
    },

    async updateLixo(req, res) {
        const { id } = req.params;
        const { lid_nome, lid_quantidade_descartada, lid_valor_moedas, lid_categoria, lid_peso, lix_id, cad_id } = req.body;

        const data = {
            lid_nome,
            lid_quantidade_descartada,
            lid_valor_moedas,
            lid_categoria,
            lid_peso,
            lix_id,
            cad_id
        };

        await knex('lixo_descartado').update(data).where({ lid_id: id });
        return res.status(200).send({ msg: 'Atualização efetuada com sucesso!' });
    }
};