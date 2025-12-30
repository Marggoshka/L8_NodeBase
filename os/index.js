const os = require('os');

function showOSInfo() {
    console.log('Платформа:', os.platform());
    console.log('Свободная память (GB):', (os.freemem() / 1024 / 1024 / 1024).toFixed(2));
    console.log('Домашняя папка:', os.homedir());
    console.log('Имя ПК:', os.hostname());
    console.log('Сеть:', os.networkInterfaces());
}

function checkMemory() {
    const freeGb = os.freemem() / 1024 / 1024 / 1024;
    console.log(freeGb > 4 ? 'Памяти больше 4GB' : 'Памяти меньше 4GB');
}

function showIfAdmin() {
    if (process.env.MODE === 'admin') {
        showOSInfo();
    } else {
        console.log('Доступ запрещён (не admin)');
    }
}

module.exports = {
    showOSInfo,
    checkMemory,
    showIfAdmin
};
