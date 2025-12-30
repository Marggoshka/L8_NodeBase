const fs = require('fs');
const path = require('path');

/* ===== СИНХРОННЫЕ ФУНКЦИИ ===== */

function writeFile(file, data) {
    fs.writeFileSync(file, data);
}

function readFile(file) {
    return fs.readFileSync(file, 'utf-8');
}

function updateFile(file, data) {
    fs.writeFileSync(file, data);
}

function clearFile(file) {
    fs.writeFileSync(file, '');
}

function deleteFile(file) {
    fs.unlinkSync(file);
}

function removeNoise(file) {
    let data = fs.readFileSync(file, 'utf-8');
    data = data.replace(/[0-9]/g, '').toLowerCase();
    fs.writeFileSync(file, data);
}

function copyFile(from, to) {
    fs.copyFileSync(from, to);
}

function createDir(dir) {
    fs.mkdirSync(dir, { recursive: true });
}

function deleteDir(dir) {
    fs.rmSync(dir, { recursive: true, force: true });
}

module.exports = {
    writeFile,
    readFile,
    updateFile,
    clearFile,
    deleteFile,
    removeNoise,
    copyFile,
    createDir,
    deleteDir
};
