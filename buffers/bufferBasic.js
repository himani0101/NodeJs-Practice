const { Buffer } = require('buffer');

// const buf = Buffer.alloc(4);
// console.log(buf); // <Buffer 00 00 00 00>

const buf = Buffer.from('Hello, World!');
console.log(buf);
console.log(buf.toString()); // Output: Hello, World!

const bufTwo = Buffer.allocUnsafe(4);
console.log(bufTwo); // Output: <Buffer 00 00 00 00> (uninitialized memory, may contain random data)
