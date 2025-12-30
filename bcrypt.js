const bcrypt = require('bcrypt');

const passwords = Array.from({ length: 13 }, (_, i) => `password${i + 1}`);

async function hashPasswords() {
    for (const pass of passwords) {
        const start = Date.now();
        await bcrypt.hash(pass, 10);
        const time = Date.now() - start;
        console.log(`${pass} → ${time} ms`);
    }

    console.log(
        '\nКомментарий:\nВремя разное, потому что bcrypt использует соль и нагружает CPU. ' +
        'Чем больше итераций, тем дольше хеширование.'
    );
}

hashPasswords();
