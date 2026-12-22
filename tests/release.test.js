import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const releasePath = new URL('../public/release.json', import.meta.url)

const release = JSON.parse(
  await readFile(releasePath, 'utf8'),
)

test('release metadata contains the correct application name', () => {
  assert.equal(release.application, 'ReleaseTrack')
})

test('release version follows semantic versioning', () => {
  assert.match(release.version, /^\d+\.\d+\.\d+$/)
})

test('release number is a positive integer', () => {
  assert.ok(Number.isInteger(release.releaseNumber))
  assert.ok(release.releaseNumber > 0)
})

test('deployment environment is defined', () => {
  assert.ok(release.environment.length > 0)
})

test('application health status is defined', () => {
  assert.ok(['Healthy', 'Degraded', 'Unhealthy'].includes(release.status))
})

test('deployment timestamp is valid', () => {
  assert.ok(Number.isFinite(Date.parse(release.deploymentTime)))
})

test('release notes contain at least one entry', () => {
  assert.ok(Array.isArray(release.releaseNotes))
  assert.ok(release.releaseNotes.length > 0)
})
