const knex = require('../database/index.js');

// Controlador Produto
module.exports = {
    async searchcadastroAllCod(req, res) {
        const result = await knex('cadastro').orderBy('cad_id');
        return res.status(200).send(result);
    },
    
    async searchcadastroAllNome(req, res) {
        const result = await knex('cadastro').orderBy('cad_nome');
        return res.status(200).send(result);
    },
async searchcadastroByemail(req, res) {
    try {
        const { nome } = req.params;
        if (!nome) {
            return res.status(400).send({ msg: 'Email é obrigatório para o filtro.' });
        }

        const result = await knex('cadastro')
            .where('cad_email', '=', nome)
            .orderBy('cad_email');

        if (result.length === 0) {
            return res.status(404).send({ msg: 'Email não encontrado.' });
        }

        return res.status(200).send(result);
    } catch (error) {
        return res.status(500).send({
            msg: 'Erro ao buscar cadastro por email.',
            error: error.message
        });
    }
},

    async searchcadastroByNome(req, res) {
        try {
            const { nome } = req.params;
            if (!nome) {
                return res.status(400).send({ msg: 'Nome é obrigatório para o filtro.' })
            }
 
            const result = await knex('cadastro')
                .where('cad_nome', 'like', `%${nome}%`)
                .orderBy('cad_nome');

            return res.status(200).send(result);
        }catch(error){
            return res.status(500).send({
                msg: 'Erro ao buscar produto por nome.',
                error: error.message
            });
        }
    },

    async createcadastro(req, res) {
        const { cad_nome, cad_telefone, cad_email, cad_cpf, cad_endereco, cad_quantidade_moedas, cad_sequencia_descarte, cad_data_nascimento, cad_foto_perfil } = req.body;

        if (!prod_nome) return res.status(400).send({ msg: 'Nome do produto é obrigatório.' });

        const dados = {
            cad_nome,
            cad_telefone,
            cad_email,
            cad_cpf,
            cad_endereco,
            cad_quantidade_moedas,
            cad_sequencia_descarte,
            cad_data_nascimento,
            cad_foto_perfil
            
        };

        await knex('cadastro').insert(dados);
        return res.status(201).send(dados);
    },

    async updatecadastro(req, res) {
        const { id } = req.params; 
        const { cad_nome, cad_telefone, cad_email, cad_cpf, cad_endereco, cad_quantidade_moedas, cad_sequencia_descarte, cad_data_nascimento, cad_foto_perfil } = req.body;

        const data = {
            cad_nome,
            cad_telefone,
            cad_email,
            cad_cpf,
            cad_endereco,
            cad_quantidade_moedas,
            cad_sequencia_descarte,
            cad_data_nascimento,
            cad_foto_perfil
        };

        await knex('cadastro').update(data).where({ cad_id: id });
        return res.status(200).send({ msg: 'Atualização efetuada com sucesso!' });
    }
};
