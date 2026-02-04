const fs = require('fs');
const pdf = require('pdf-parse');

console.log('Type of pdf:', typeof pdf);
console.log('pdf export keys:', Object.keys(pdf));

if (typeof pdf !== 'function') {
    console.log('pdf is not a function, it seems to be an object.');
}
