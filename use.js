const loadData = require('./loadData');
const sortStrings = require('./sortStrings');
const fsModule = require('./fs');

async function main() {
    const result = await loadData('https://jsonplaceholder.typicode.com/users');

    if (result.error) {
        console.error('Ошибка загрузки');
        return;
    }

    const users = result.data;

    const names = sortStrings(users.map(u => u.name));
    const emails = users.map(u => u.email);

    fsModule.createDir('users');
    fsModule.writeFile('users/names.txt', names.join('\n'));
    fsModule.writeFile('users/emails.txt', emails.join('\n'));

    console.log('Файлы users/names.txt и users/emails.txt созданы');
}

main();
