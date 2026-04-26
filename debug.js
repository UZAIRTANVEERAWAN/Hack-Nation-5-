import fs from 'fs';
import('./server.js').catch(e => {
    fs.writeFileSync('true_error.txt', e.stack);
});
