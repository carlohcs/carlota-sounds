#!/usr/bin/env node
// Gets a 60-day INSTAGRAM_ACCESS_TOKEN through the "Instagram API with Instagram Login" OAuth flow,
// without the App Dashboard's "Generate token" (which requires a business portfolio).
//
//   npm run instagram:token            first time: log in and get a new token
//   npm run instagram:token -- --refresh   extend the current token for another 60 days
//
// Needs in .env (never committed):
//   INSTAGRAM_APP_ID       Instagram app ID (App Dashboard → Instagram → API setup with Instagram login)
//   INSTAGRAM_APP_SECRET   Instagram app secret (same screen)
//   INSTAGRAM_REDIRECT_URI optional, defaults to https://carlota-sounds.art/ — must be listed exactly as
//                          a valid OAuth redirect URI in the same screen
//
// The token is written to .env as INSTAGRAM_ACCESS_TOKEN and only its last characters are printed.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createInterface } from 'node:readline/promises'
import { stdin, stdout } from 'node:process'

const ENV_FILE = '.env'

function readEnv() {
  if (!existsSync(ENV_FILE)) return {}
  return Object.fromEntries(
    readFileSync(ENV_FILE, 'utf8')
      .split('\n')
      .map((line) => line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/))
      .filter(Boolean)
      .map(([, key, value]) => [key, value.replace(/^["']|["']$/g, '')]),
  )
}

function saveToken(token) {
  const lines = existsSync(ENV_FILE) ? readFileSync(ENV_FILE, 'utf8').split('\n') : []
  const index = lines.findIndex((line) => /^\s*INSTAGRAM_ACCESS_TOKEN\s*=/.test(line))
  const entry = `INSTAGRAM_ACCESS_TOKEN=${token}`
  if (index >= 0) lines[index] = entry
  else lines.push(entry)
  writeFileSync(ENV_FILE, lines.join('\n').replace(/\n*$/, '\n'))
}

const mask = (token) => `…${token.slice(-6)}`
const days = (seconds) => Math.round(seconds / 86400)

async function json(response, step) {
  const body = await response.json().catch(() => ({}))
  if (!response.ok || body.error || body.error_type) {
    const message = body.error?.message ?? body.error_message ?? JSON.stringify(body)
    throw new Error(`${step} failed (HTTP ${response.status}): ${message}`)
  }
  return body
}

async function check(token) {
  const url = new URL('https://graph.instagram.com/me')
  url.search = new URLSearchParams({ fields: 'username', access_token: token }).toString()
  const { username } = await json(await fetch(url), 'Checking the token')
  return username
}

async function refresh(env) {
  const current = env.INSTAGRAM_ACCESS_TOKEN
  if (!current) throw new Error('INSTAGRAM_ACCESS_TOKEN is not in .env yet. Run without --refresh first.')
  const url = new URL('https://graph.instagram.com/refresh_access_token')
  url.search = new URLSearchParams({ grant_type: 'ig_refresh_token', access_token: current }).toString()
  const { access_token, expires_in } = await json(await fetch(url), 'Refreshing the token')
  saveToken(access_token)
  console.log(
    `\nToken renewed for @${await check(access_token)}, valid for ${days(expires_in)} days (${mask(access_token)}).`,
  )
}

async function login(env) {
  const appId = env.INSTAGRAM_APP_ID
  const appSecret = env.INSTAGRAM_APP_SECRET
  const redirectUri = env.INSTAGRAM_REDIRECT_URI || 'https://carlota-sounds.art/'
  if (!appId || !appSecret) {
    throw new Error('Add INSTAGRAM_APP_ID and INSTAGRAM_APP_SECRET to .env first (see the top of this script).')
  }

  const authorize = new URL('https://www.instagram.com/oauth/authorize')
  authorize.search = new URLSearchParams({
    client_id: appId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'instagram_business_basic',
    enable_fb_login: 'false',
  }).toString()

  console.log('\n1. Open this link in the browser where @carlota.sounds is logged in and authorize the app:\n')
  console.log(`   ${authorize}\n`)
  console.log(`2. You will land on ${redirectUri}?code=… (the page itself does not matter).`)
  console.log('   Copy the FULL address from the address bar and paste it here.\n')

  const rl = createInterface({ input: stdin, output: stdout })
  const pasted = (await rl.question('Address (or just the code): ')).trim()
  rl.close()

  let code = pasted
  if (pasted.startsWith('http')) {
    const url = new URL(pasted)
    if (url.searchParams.get('error'))
      throw new Error(`Authorization refused: ${url.searchParams.get('error_description')}`)
    code = url.searchParams.get('code') ?? ''
  }
  code = code.replace(/#_?$/, '')
  if (!code) throw new Error('No code found in what was pasted.')

  // Short-lived token (1 hour)
  const form = new URLSearchParams({
    client_id: appId,
    client_secret: appSecret,
    grant_type: 'authorization_code',
    redirect_uri: redirectUri,
    code,
  })
  const short = await json(
    await fetch('https://api.instagram.com/oauth/access_token', { method: 'POST', body: form }),
    'Exchanging the code',
  )
  const shortToken = short.access_token ?? short.data?.[0]?.access_token
  if (!shortToken) throw new Error('The response did not include an access token.')

  // Long-lived token (60 days)
  const longUrl = new URL('https://graph.instagram.com/access_token')
  longUrl.search = new URLSearchParams({
    grant_type: 'ig_exchange_token',
    client_secret: appSecret,
    access_token: shortToken,
  }).toString()
  const { access_token, expires_in } = await json(await fetch(longUrl), 'Getting the 60-day token')

  saveToken(access_token)
  const username = await check(access_token)
  console.log(`\nDone: token for @${username}, valid for ${days(expires_in)} days (${mask(access_token)}).`)
  console.log('Saved to .env as INSTAGRAM_ACCESS_TOKEN.')
  console.log('Next: copy that value into Vercel → Project Settings → Environment Variables (Production and Preview).')
  console.log('Renew it within 60 days with: npm run instagram:token -- --refresh')
}

const env = readEnv()
try {
  await (process.argv.includes('--refresh') ? refresh(env) : login(env))
} catch (error) {
  console.error(`\nError: ${error.message}`)
  process.exit(1)
}
