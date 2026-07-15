/* eslint-disable no-console */
const { execSync } = require('child_process')
const path = require('path')

const backendDir = path.join(__dirname, '..', 'backend')

console.log('→ Aplicando migraciones Prisma…')
execSync('npx prisma migrate deploy', {
  cwd: backendDir,
  stdio: 'inherit',
  env: process.env,
})

console.log('→ Arrancando KIBO…')
require(path.join(backendDir, 'dist', 'index.js'))
