const knex = require('../database/index.js');

module.exports = {
    async searchLixeiraAllId(req, res) {
        const result = await knex('lixeira').orderBy('lix_id');
        return res.status(200).send(result);
    },

    async searchLixeiraAllLocal(req, res) {
        const result = await knex('lixeira').orderBy('lix_local');
        return res.status(200).send(result);
    },

    async searchLixeiraByLocal(req, res) {
        try {
            const { local } = req.params;
            if (!local) {
                return res.status(400).send({ msg: 'Local é obrigatório para o filtro.' });
            }

            const result = await knex('lixeira')
                .where('lix_local', 'like', `%${local}%`)
                .orderBy('lix_local');

            if (result.length === 0) {
                return res.status(404).send({ msg: 'Local não encontrado.' });
            }

            return res.status(200).send(result);
        } catch (error) {
            return res.status(500).send({
                msg: 'Erro ao buscar lixeira por local.',
                error: error.message
            });
        }
    },

    async createLixeira(req, res) {
        const { lix_local, lix_disponibilidade } = req.body;

        if (!lix_local) return res.status(400).send({ msg: 'Local da lixeira é obrigatório.' });

        const dados = {
            lix_local,
            lix_disponibilidade: lix_disponibilidade !== undefined ? lix_disponibilidade : true
        };

        await knex('lixeira').insert(dados);
        return res.status(201).send(dados);
    },

    async updateLixeira(req, res) {
        const { id } = req.params;
        const { lix_local, lix_disponibilidade } = req.body;

        const data = {
            lix_local,
            lix_disponibilidade
        };

        await knex('lixeira').update(data).where({ lix_id: id });
        return res.status(200).send({ msg: 'Atualização efetuada com sucesso!' });
    }
};
