import 'dotenv/config'

export const CONFIG = {
  GITHUB_USER: process.env.GITHUB_USER || 'polanmarc',
  GITHUB_TOKEN: process.env.GITHUB_TOKEN,
  PORT: Number(process.env.PORT || 3001),
}
