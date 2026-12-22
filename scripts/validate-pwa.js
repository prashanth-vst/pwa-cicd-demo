import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'

const dist = path.resolve('dist')
const errors = []

function checkFile(relativePath) {
  const fullPath = path.join(dist, relativePath)

  if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
    console.log(`PASS: ${relativePath}`)
  } else {
    errors.push(`Missing file: ${relativePath}`)
    console.error(`FAIL: ${relativePath}`)
  }
}

console.log('========== RELEASETRACK PWA VALIDATION ==========')

checkFile('index.html')
checkFile('manifest.webmanifest')
checkFile('sw.js')
checkFile('registerSW.js')
checkFile('release.json')

let manifest

try {
  manifest = JSON.parse(
    fs.readFileSync(path.join(dist, 'manifest.webmanifest'), 'utf8'),
  )
  console.log('PASS: Manifest contains valid JSON')
} catch {
  errors.push('Manifest is missing or invalid JSON')
  console.error('FAIL: Manifest JSON')
}

if (manifest) {
  const requiredFields = {
    name: 'ReleaseTrack - PWA CI/CD Demo',
    short_name: 'ReleaseTrack',
    display: 'standalone',
    start_url: '/',
    scope: '/',
  }

  for (const [field, expected] of Object.entries(requiredFields)) {
    if (manifest[field] === expected) {
      console.log(`PASS: Manifest ${field} = ${expected}`)
    } else {
      errors.push(`Invalid manifest field: ${field}`)
      console.error(`FAIL: Manifest ${field}`)
    }
  }

  for (const size of ['192x192', '512x512']) {
    const icon = manifest.icons?.find(
      (item) => item.sizes === size,
    )

    if (!icon?.src) {
      errors.push(`Manifest icon missing: ${size}`)
      console.error(`FAIL: Manifest icon ${size}`)
      continue
    }

    const iconPath = path.resolve(
      dist,
      icon.src.replace(/^\/+/, ''),
    )

    if (
      !iconPath.startsWith(`${dist}${path.sep}`) ||
      !fs.existsSync(iconPath) ||
      !fs.statSync(iconPath).isFile()
    ) {
      errors.push(`Icon file missing: ${icon.src}`)
      console.error(`FAIL: Icon file ${icon.src}`)
    } else {
      console.log(`PASS: Icon ${size} exists (${icon.src})`)
    }
  }
}

if (errors.length > 0) {
  console.error(`\nPWA VALIDATION FAILED: ${errors.length} issue(s)`)
  process.exit(1)
}

console.log('\nPWA VALIDATION SUCCESSFUL')
