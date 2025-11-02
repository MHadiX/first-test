const express = require('express')
const path = require('path')
const argon2 = require('argon2')

const app = express()
const port = process.env.PORT || 3000
const USER = 'admin'
const PASS = 'potato sticks 123'

app.use(express.urlencoded({ extended: false }))
app.use(express.json())
app.use(express.static(path.join(__dirname)))

let HASH
;(async () => {
  HASH = await argon2.hash(PASS, { type: argon2.argon2id })
  app.listen(port)
})()

app.post('/login', async (req, res) => {
  const { username, password } = req.body || {}
  const valid = username === USER && HASH && await argon2.verify(HASH, password)
  if (valid) return res.redirect('/img/')
  return res.redirect('/login?error=1')
})
