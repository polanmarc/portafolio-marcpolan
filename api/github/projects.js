const GITHUB_USER = process.env.GITHUB_USER || 'polanmarc'

export default {
  async fetch(request) {
    if (request.method !== 'GET') {
      return Response.json(
        {
          status: 405,
          error: 'Método no permitido',
        },
        {
          status: 405,
          headers: {
            Allow: 'GET',
          },
        },
      )
    }

    try {
      const headers = {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'marc-polan-portfolio',
        'X-GitHub-Api-Version': '2022-11-28',
      }

      if (process.env.GITHUB_TOKEN) {
        headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
      }

      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(GITHUB_USER)}/repos?sort=updated&per_page=100`,
        { headers },
      )

      if (!response.ok) {
        throw new Error(`GitHub respondió con el estado ${response.status}`)
      }

      const repositories = await response.json()

      const projects = repositories
        .filter((repository) => !repository.fork)
        .map((repository) => ({
          id: String(repository.id),
          title: repository.name.replace(/_/g, ' '),
          category: getCategoryFromLanguage(repository.language),
          description:
            repository.description ||
            'Sin descripción especificada en GitHub.',
          tech: [repository.language, ...(repository.topics || [])].filter(
            Boolean,
          ),
          stars: repository.stargazers_count,
          repoUrl: repository.html_url,
          updatedAt: new Date(repository.updated_at).toLocaleDateString(
            'es-ES',
          ),
        }))

      return Response.json(
        {
          status: 200,
          count: projects.length,
          data: projects,
        },
        {
          status: 200,
          headers: {
            'Cache-Control':
              'public, s-maxage=600, stale-while-revalidate=3600',
          },
        },
      )
    } catch (error) {
      console.error('Error consultando GitHub:', error)

      return Response.json(
        {
          status: 502,
          error: 'No se pudieron sincronizar los datos de GitHub',
        },
        {
          status: 502,
        },
      )
    }
  },
}

function getCategoryFromLanguage(language) {
  if (!language) return 'web'

  const normalizedLanguage = language.toLowerCase()

  if (normalizedLanguage === 'python') return 'ai'
  if (normalizedLanguage === 'java') return 'java'

  return 'web'
}