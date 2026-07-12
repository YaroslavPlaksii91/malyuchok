/**
 * One-off: upload the existing local `media/` files to Vercel Blob so the
 * media records already in the database resolve on Vercel (their files were
 * lost because the local disk is ephemeral on serverless).
 *
 * Usage (after creating the Vercel Blob store and getting the token):
 *   BLOB_READ_WRITE_TOKEN=vercel_blob_rw_xxx node scripts/migrate-media-to-blob.mjs
 *
 * Filenames are preserved (addRandomSuffix: false) so existing DB records and
 * product -> image relationships keep working — no re-upload, no re-linking.
 */
import { put } from '@vercel/blob'
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'

const token = process.env.BLOB_READ_WRITE_TOKEN
if (!token) {
  console.error('❌ Set BLOB_READ_WRITE_TOKEN (from the Vercel Blob store) and re-run.')
  process.exit(1)
}

const dir = path.resolve('media')
const entries = await readdir(dir)

let ok = 0
for (const name of entries) {
  if (name.startsWith('.')) continue
  const full = path.join(dir, name)
  if (!(await stat(full)).isFile()) continue

  const buffer = await readFile(full)
  const { url } = await put(name, buffer, {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    token,
  })
  console.log('✓', name, '→', url)
  ok++
}

console.log(`\nDone — uploaded ${ok} file(s) to Vercel Blob.`)
