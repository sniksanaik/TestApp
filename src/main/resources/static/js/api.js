const API_BASE = 'http://localhost:8080/api';

const api = {
  getPatients: () => fetch(`${API_BASE}/patients`).then(r => r.json()),
  getPatient: (id) => fetch(`${API_BASE}/patients/${id}`).then(r => r.json()),
  createPatient: (data) => fetch(`${API_BASE}/patients`, {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
  }).then(r => r.json()),
  updatePatient: (id, data) => fetch(`${API_BASE}/patients/${id}`, {
    method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
  }).then(r => r.json()),
  deletePatient: (id) => fetch(`${API_BASE}/patients/${id}`, { method: 'DELETE' }),

  getAppointments: () => fetch(`${API_BASE}/appointments`).then(r => r.json()),
  createAppointment: (data) => fetch(`${API_BASE}/appointments`, {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
  }).then(r => r.json()),
  updateAppointment: (id, data) => fetch(`${API_BASE}/appointments/${id}`, {
    method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data)
  }).then(r => r.json()),
  deleteAppointment: (id) => fetch(`${API_BASE}/appointments/${id}`, { method: 'DELETE' }),
};
