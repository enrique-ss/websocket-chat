// Importa a biblioteca WebSocket para Node.js
const WebSocket = require('ws');

// Cria o servidor WebSocket na porta 8080
// Isso permite que clientes se conectem via ws://localhost:8080
const wss = new WebSocket.Server({ port: 8080 });

// Evento: quando um novo cliente se conecta ao servidor
wss.on('connection', ws => {
    // Evento: quando o servidor recebe uma mensagem desse cliente
    ws.on('message', msg => {
        // Percorre todos os clientes conectados
        wss.clients.forEach(c => {
            // Verifica se o cliente está conectado (estado OPEN)
            if (c.readyState === WebSocket.OPEN) {
                // Envia a mensagem para esse cliente (broadcast)
                c.send(msg.toString());
            }
        });
    });
});
