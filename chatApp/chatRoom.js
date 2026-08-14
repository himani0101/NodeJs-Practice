const EventEmitter = require('events');
class chatRoom extends EventEmitter {
    constructor() {
        super();
        this.users = new Set();
    }

    join(user) {
        this.users.add(user);
        this.emit('join', user);
    }
    sendMessage(user, message) {
        if (this.users.has(user)) {
            this.emit('message', user, message );
        }else{
            console.log(`User ${user} is not in the chat room.`);
        }
    }
    leave(user) {
       if(this.users.has(user)) {
this.users.delete(user);
this.emit('leave', user);
        }else{
            console.log(`User ${user} is not in the chat room.`);
        }
    }
}
module.exports = chatRoom;
