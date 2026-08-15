import { Router } from 'express'
import { CONFIG } from '../config.js'

const router = Router()

router.get('/projects', async (_req, res) => {
  try {
    const headers = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'marc-polan-portfolio',
      'X-GitHub-Api-Version': '2022-11-28',
    }
    if (CONFIG.GITHUB_TOKEN) headers.Authorization = `Bearer ${CONFIG.GITHUB_TOKEN}`

    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(CONFIG.GITHUB_USER)}/repos?sort=updated&per_page=100`,
      { headers },
    )
    if (!response.ok) throw new Error(`GitHub respondió ${response.status}`)

    const repos = await response.json()
    const data = repos
      .filter((repo) => !repo.fork)
      .map((repo) => ({
        id: String(repo.id),
        title: repo.name.replace(/_/g, ' '),
        category: getCategoryFromLanguage(repo.language),
        description: repo.description || 'Sin descripción especificada en GitHub.',
        tech: [repo.language, ...(repo.topics || [])].filter(Boolean),
        stars: repo.stargazers_count,
        repoUrl: repo.html_url,
        updatedAt: new Date(repo.updated_at).toLocaleDateString('es-ES'),
      }))

    res.json({ status: 200, count: data.length, data })
  } catch (error) {
    console.error('Error consultando la API de GitHub:', error.message)
    res.status(502).json({ status: 502, error: 'No se pudieron sincronizar los datos de GitHub' })
  }
})

function getCategoryFromLanguage(language) {
  if (!language) return 'web'
  const lang = language.toLowerCase()
  if (lang === 'python') return 'ai'
  if (lang === 'java') return 'java'
  return 'web'
}

export default router
