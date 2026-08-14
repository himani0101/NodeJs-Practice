const ChatRoom = require('./ChatRoom.js');
const chat = new ChatRoom();

chat.on('join', (user) => {
    console.log(`${user} has joined the chat room.`);
});
chat.on('message', (user, message) => {
    console.log(`${user} : ${message}`);
});
chat.on('leave', (user) => {
    console.log(`${user} has left the chat room.`);
});

chat.join('Alice');
chat.join('Bob');
 chat.sendMessage('Alice', 'Hey Bob, hello to everyone!');
chat.sendMessage('Bob', 'Hi, Alice! How are you?');

chat.leave('Alice');
chat.sendMessage('Alice', 'this message wont be sent'); 
chat.leave('Bob');