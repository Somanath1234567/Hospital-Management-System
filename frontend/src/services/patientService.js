const API_URL = 'http://localhost:8080/api/patients'

async function handleResponse(response) {
  if (response.status === 204) return null

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`)
  }
  return data
}

export async function getPatients() {
  return handleResponse(await fetch(API_URL))
}

export async function createPatient(patient) {
  return handleResponse(await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patient),
  }))
}

export async function updatePatient(id, patient) {
  return handleResponse(await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patient),
  }))
}

export async function deletePatient(id) {
  return handleResponse(await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  }))
}
