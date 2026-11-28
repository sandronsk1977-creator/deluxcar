import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = resolve(root, 'logo-deluxcar.png')
const targetDir = resolve(root, 'public')
const target = resolve(targetDir, 'logo-deluxcar.png')

if (!existsSync(source)) {
  console.warn('[sync-assets] logo-deluxcar.png não encontrado na raiz; mantendo o arquivo atual em public/.')
  process.exit(0)
}

mkdirSync(targetDir, { recursive: true })
copyFileSync(source, target)
console.log('[sync-assets] logo sincronizada para public/logo-deluxcar.png')
