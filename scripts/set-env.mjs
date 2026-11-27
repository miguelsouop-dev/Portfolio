// Génère src/environments/environment.ts à partir du fichier .env (ou des
// variables d'environnement du système, utile en CI / hébergeur).
// Lancé automatiquement avant start / build / watch / test (voir package.json).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const envPath = resolve(root, '.env');
const outPath = resolve(root, 'src/environments/environment.ts');

/** Parse minimal d'un fichier .env (KEY=VALUE, # commentaires, guillemets). */
function parseEnv(content) {
  const vars = {};
  for (const raw of content.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (/^(['"]).*\1$/.test(value)) value = value.slice(1, -1);
    vars[key] = value;
  }
  return vars;
}

const fileVars = existsSync(envPath) ? parseEnv(readFileSync(envPath, 'utf8')) : {};
if (!existsSync(envPath)) {
  console.warn('[set-env] Aucun fichier .env trouvé : variables système utilisées, sinon valeurs vides.');
}
// Les variables système (hébergeur / CI) ont priorité sur le .env
const get = (key) => process.env[key] ?? fileVars[key] ?? '';

const content = `// FICHIER GÉNÉRÉ par scripts/set-env.mjs depuis .env : ne pas modifier, ne pas committer.
export const environment = {
  emailjs: {
    serviceId: ${JSON.stringify(get('EMAILJS_SERVICE_ID'))},
    templateId: ${JSON.stringify(get('EMAILJS_TEMPLATE_ID'))},
    autoReplyTemplateId: ${JSON.stringify(get('EMAILJS_AUTOREPLY_TEMPLATE_ID'))},
    publicKey: ${JSON.stringify(get('EMAILJS_PUBLIC_KEY'))},
  },
};
`;

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, content, 'utf8');
console.log('[set-env] src/environments/environment.ts généré.');
