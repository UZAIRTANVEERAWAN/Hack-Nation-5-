import fs from 'fs';
import { exec } from 'child_process';
exec('npx prisma generate', (err, stdout, stderr) => {
    fs.writeFileSync('prisma_err.txt', stdout + '\n' + stderr);
});
