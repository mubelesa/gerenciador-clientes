const API_URL = 'https://crudcrud.com/api/6127ad69806e43ab959810b42fc562a3/clientes';

// Função para cadastrar cliente
function cadastrarCliente() {
    // Pegar os valores do formulário
    var nome = document.getElementById('clientName').value;
    var email = document.getElementById('clientEmail').value;
    
    // Verificar se os campos estão preenchidos
    if (nome == '' || email == '') {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    // Criar objeto com os dados do cliente
    var cliente = {
        nome: nome,
        email: email
    };
    
    // Enviar para a API
    fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(cliente)
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        alert('Cliente cadastrado com sucesso!');
        // Limpar o formulário
        document.getElementById('clientName').value = '';
        document.getElementById('clientEmail').value = '';
        // Atualizar a lista
        listarClientes();
    })
    .catch(function(error) {
        console.log('Erro:', error);
        alert('Erro ao cadastrar cliente!');
    });
}

// Função para listar clientes
function listarClientes() {
    fetch(API_URL)
    .then(function(response) {
        return response.json();
    })
    .then(function(clientes) {
        var lista = document.getElementById('clientsList');
        lista.innerHTML = '';
        
        if (clientes.length == 0) {
            lista.innerHTML = '<p>Nenhum cliente cadastrado.</p>';
            return;
        }
        
        for (var i = 0; i < clientes.length; i++) {
            var cliente = clientes[i];
            var div = document.createElement('div');
            div.className = 'client-item';
            
            div.innerHTML = `
                <div class="client-info">
                    <h3>${cliente.nome}</h3>
                    <p>${cliente.email}</p>
                </div>
                <div class="client-actions">
                    <button class="btn-danger" onclick="excluirCliente('${cliente._id}', '${cliente.nome}')">
                        Excluir
                    </button>
                </div>
            `;
            
            lista.appendChild(div);
        }
    })
    .catch(function(error) {
        console.log('Erro:', error);
        alert('Erro ao carregar clientes!');
    });
}

// Função para excluir cliente
function excluirCliente(id, nome) {
    if (confirm('Tem certeza que quer excluir ' + nome + '?')) {
        fetch(API_URL + '/' + id, {
            method: 'DELETE'
        })
        .then(function(response) {
            alert('Cliente excluído com sucesso!');
            listarClientes();
        })
        .catch(function(error) {
            console.log('Erro:', error);
            alert('Erro ao excluir cliente!');
        });
    }
}

// Quando a página carregar
window.onload = function() {
    // Carregar a lista de clientes
    listarClientes();
    
    // Adicionar evento ao formulário
    document.getElementById('clientForm').addEventListener('submit', function(e) {
        e.preventDefault();
        cadastrarCliente();
    });
    
    // Adicionar evento ao botão de atualizar
    document.getElementById('refreshBtn').addEventListener('click', function() {
        listarClientes();
    });
};
