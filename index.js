require('dotenv').config();

console.log('Имя:', process.env.NAME);
console.log('Фамилия:', process.env.SURNAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер:', process.env.NUMBER);
console.log('Режим:', process.env.MODE);
const osModule = require('./os');

osModule.showOSInfo();
osModule.checkMemory();
osModule.showIfAdmin();
const fsModule = require('./fs');

fsModule.createDir('test');
fsModule.writeFile('test/file.txt', 'Hello 123 WORLD');
console.log(fsModule.readFile('test/file.txt'));
fsModule.removeNoise('test/file.txt');
console.log(fsModule.readFile('test/file.txt'));
console.log('Текущий режим:', process.env.MODE);