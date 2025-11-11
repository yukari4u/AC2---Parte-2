const { professores } = require('./../data/professoresData');

const encontrarProfessor = (id) => {
    const index = professores.findIndex(p => p.id === id);
    return {
        professor: professores[index],
        index: index
    };
};

exports.listarTodosProfessores = (req, res) => {
    res.status(200).json(professores);
};

exports.buscarProfessorPorID = (req, res) => {
    const { id } = req.params;
    
    const { professor } = encontrarProfessor(id);

    if (professor) {
        res.status(200).json(professor);
    } else {
        res.status(404).json({ mensagem: "Id não existente" });
    }
};

exports.listarTurmasProfessor = (req, res) => {
    const { id } = req.params;
    const { professor } = encontrarProfessor(id);

    if (professor) {
        res.status(200).json(professor.turmas);
    } else {
        res.status(404).json({ mensagem: "Id não existente" });
    }
};

exports.atualizarProfessor = (req, res) => {
    const { id } = req.params;
    const { nome, idade, departamento } = req.body; 

    const { professor, index } = encontrarProfessor(id);

    if (index !== -1) {
        professores[index] = {
            ...professor,
            nome: nome || professor.nome,
            idade: idade || professor.idade,
            departamento: departamento || professor.departamento
        };
        res.status(200).json(professores[index]);
    } else {
        res.status(404).json({ mensagem: "Id não existente" });
    }
};

exports.adicionarTurmaProfessor = (req, res) => {
    const { id } = req.params;
    const novaTurma = req.body; 

    const { professor, index } = encontrarProfessor(id);

    if (index !== -1) {
        professores[index].turmas.push(novaTurma);
        res.status(201).json(professores[index]);
    } else {
        res.status(404).json({ mensagem: "Id não existente" });
    }
};

exports.listarProfessoresPorDepartamento = (req, res) => {
    const { departamento } = req.params;
    
    const professoresDoDepartamento = professores.filter(p => 
        p.departamento.toLowerCase() === departamento.toLowerCase()
    );

    res.status(200).json(professoresDoDepartamento);
};

exports.removerProfessor = (req, res) => {
    const { id } = req.params;
    
    const { index } = encontrarProfessor(id);

    if (index !== -1) {
        professores.splice(index, 1);
        res.status(200).json({ mensagem: `Professor com ID ${id} removido com sucesso.` });
    } else {
        res.status(404).json({ mensagem: "Id não existente" });
    }
};