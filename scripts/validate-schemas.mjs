/**
 * Validates fixture JSON files against their JSON Schema (draft 2020-12).
 * Replaces the ajv-cli command which only supports up to draft 2019-09.
 */
import { createRequire } from 'module';
import { readFileSync, readdirSync } from 'fs';
import { resolve, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const rootDir = resolve(__dirname, '..');
const require = createRequire(import.meta.url);

// ajv v8 ships Ajv2020 for draft 2020-12 support
const Ajv2020 = require('ajv/dist/2020');
const addFormats = require('ajv-formats');

const ajv = new Ajv2020({ strict: false });
addFormats(ajv);

const schemaFile = resolve(rootDir, 'schemas', 'floor-plan-model.schema.json');
const schema = JSON.parse(readFileSync(schemaFile, 'utf8'));
const validate = ajv.compile(schema);

const fixtureDir = resolve(rootDir, 'fixtures', 'floor-plans');
const fixtures = readdirSync(fixtureDir).filter((f) => f.endsWith('.json'));

let allValid = true;

for (const f of fixtures) {
  const data = JSON.parse(readFileSync(join(fixtureDir, f), 'utf8'));
  if (validate(data)) {
    console.log(`✓  ${f}`);
  } else {
    console.error(`✗  ${f}`);
    for (const err of validate.errors ?? []) {
      console.error(`   ${err.instancePath || '(root)'}: ${err.message}`);
    }
    allValid = false;
  }
}

if (!allValid) {
  process.exit(1);
}
