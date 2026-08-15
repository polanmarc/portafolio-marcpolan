import { CONFIG } from '../config.js'

/** Obtiene proyectos públicos procesados por nuestra API de GitHub. */
export async function fetchLiveProjects() {
  const response = await fetch(`${CONFIG.API_BASE_URL}/github/projects`)
  if (!response.ok) throw new Error('Error al conectar con la API de GitHub')

  const payload = await response.json()
  return payload.data
}
