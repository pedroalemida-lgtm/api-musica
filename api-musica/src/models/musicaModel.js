
let musicas = [
    { id: 1, nome: 'Dark Thoughts Ride', autor: 'Pedrao', link: 'https://www.youtube.com/watch?v=6YEHu4ErEWc&list=PL3HHaEUegyKeQjAxmzunbMseV3WzZ3790&#39;'},
    { id: 2, nome: 'Goodbye Yesterdy', autor: 'samyz', link: 'https://www.youtube.com/watch?v=t2xjbuoRsSE&list=PL3HHaEUegyKeQjAxmzunbMseV3WzZ3790&index=2'},
    { id: 3, nome: 'Tennessee Whiskey', autor: 'neithan', link: 'https://www.youtube.com/watch?v=l6_w3887Rwo&list=PL3HHaEUegyKeQjAxmzunbMseV3WzZ3790&index=5'},
];


// Variável que controla o próximo ID disponível
let proximoId = 4;

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todos os produtos cadastrados
// RETORNO: Array de produtos
// ============================================================
function listarTodos() {
    return musicas;
}

// ============================================================
// FUNÇÃO: buscarPorId
// DESCRIÇÃO: Busca um produto específico pelo ID
// PARÂMETRO: id (número) - identificador do produto
// RETORNO: Objeto produto ou undefined se não encontrar
// ============================================================
function buscarPorId(id) {
    return musicas.find(m => m.id === id);
}


// funcao: buscarPorNome
function buscarPorNome(nome) {
    return musicas.filter(m =>
        m.nome.toLowerCase().includes(nome.toLowerCase())
    );
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Cria um novo produto no array
// PARÂMETRO: dados (objeto) - contém nome, preco, estoque, categoria
// RETORNO: O produto criado com o ID gerado
// ============================================================
function criar(dados) {
    const novaMusica = {
        id: proximoId++,
        nome: dados.nome,
        autor: dados.autor,
        link: dados.link
    };
   
    musicas.push(novaMusica);
    return novaMusica;
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza todos os dados de um produto existente
// PARÂMETROS:
// - id (número): identificador do produto
// - dados (objeto): novos dados do produto
// RETORNO: Produto atualizado ou null se não encontrar
// ============================================================
function atualizar(id, dados) {
     // Encontrar a posição do produto no array
    const indice = musicas.findIndex(m => m.id === id);
     // Se não encontrou, retornar null
    if (indice === -1) {
        return null;
    }
    // Atualizar o produto mantendo o ID original
    musicas[indice] = {
        id, // Mantém o ID original
        nome: dados.nome,
        autor: dados.autor,
        link: dados.link
    };
    // Retornar o produto atualizado
    return musicas[indice];
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um produto do array
// PARÂMETRO: id (número) - identificador do produto
// RETORNO: true se deletou, false se não encontrou
// ============================================================
function deletar(id) {
    // Encontrar a posição do produto
    const indice = musicas.findIndex(m => m.id === id);
    // Se não encontrou, retornar false
    if (indice === -1) {
        return false;
    }
        // Remover o produto do array
    // splice(posição, quantidade) remove elementos
    musicas.splice(indice, 1);
    return true;
}

// ============================================================
// EXPORTAR AS FUNÇÕES
// ============================================================
module.exports = {
    listarTodos,
    buscarPorId,
    buscarPorNome,
    criar,
    atualizar,
    deletar
};