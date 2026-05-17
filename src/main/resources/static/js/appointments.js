let allAppointments = [];

function loadAppointments() {
  api.getAppointments().then(data => {
    allAppointments = data;
    renderAppointments(data);
  });
}

function renderAppointments(list) {
  document.getElementById('appointments-tbody').innerHTML = list.map(a => `
    <tr id="appt-row-${a.id}">
      <td>${a.id}</td>
      <td>${a.patientName}</td>
      <td>${a.doctorName || '-'}</td>
      <td>${a.department || '-'}</td>
      <td>${a.date || '-'}</td>
      <td>${a.time || '-'}</td>
      <td>${a.type || '-'}</td>
      <td>${statusBadge(a.status || 'Scheduled')}</td>
      <td class="actions">
        <button class="btn btn-sm btn-warning" id="edit-appt-${a.id}" onclick="editAppointment(${a.id})">Edit</button>
        <button class="btn btn-sm btn-danger" id="delete-appt-${a.id}" onclick="deleteAppointment(${a.id})">Delete</button>
      </td>
    </tr>`).join('');
}

function filterAppointments() {
  const dept = document.getElementById('filter-dept').value;
  const status = document.getElementById('filter-status').value;
  const date = document.getElementById('filter-date').value;
  const q = document.getElementById('search-appointments').value.toLowerCase();
  renderAppointments(allAppointments.filter(a =>
    (!dept || a.department === dept) &&
    (!status || a.status === status) &&
    (!date || a.date === date) &&
    (!q || a.patientName.toLowerCase().includes(q) || (a.doctorName||'').toLowerCase().includes(q))
  ));
}

function clearFilters() {
  document.getElementById('filter-dept').value = '';
  document.getElementById('filter-status').value = '';
  document.getElementById('filter-date').value = '';
  document.getElementById('search-appointments').value = '';
  renderAppointments(allAppointments);
}

function openAddAppointment() {
  document.getElementById('appt-modal-title').textContent = 'New Appointment';
  document.getElementById('appointment-form').reset();
  document.getElementById('a-id').value = '';
  openModal('appointment-modal');
}

function editAppointment(id) {
  const a = allAppointments.find(x => x.id === id);
  if (!a) return;
  document.getElementById('appt-modal-title').textContent = 'Edit Appointment';
  document.getElementById('a-id').value = a.id;
  document.getElementById('a-patient').value = a.patientName;
  document.getElementById('a-doctor').value = a.doctorName || '';
  document.getElementById('a-dept').value = a.department || '';
  document.getElementById('a-status').value = a.status || 'Scheduled';
  document.getElementById('a-date').value = a.date || '';
  document.getElementById('a-time').value = a.time || '';
  document.getElementById('a-notes').value = a.notes || '';
  const typeRadio = document.querySelector(`input[name="appt-type"][value="${a.type}"]`);
  if (typeRadio) typeRadio.checked = true;
  openModal('appointment-modal');
}

function submitAppointment(e) {
  e.preventDefault();
  const id = document.getElementById('a-id').value;
  const typeRadio = document.querySelector('input[name="appt-type"]:checked');
  const data = {
    patientName: document.getElementById('a-patient').value,
    doctorName: document.getElementById('a-doctor').value,
    department: document.getElementById('a-dept').value,
    status: document.getElementById('a-status').value,
    date: document.getElementById('a-date').value,
    time: document.getElementById('a-time').value,
    notes: document.getElementById('a-notes').value,
    type: typeRadio ? typeRadio.value : 'Consultation'
  };
  const action = id ? api.updateAppointment(id, data) : api.createAppointment(data);
  action.then(() => {
    closeModal('appointment-modal');
    showToast(id ? '✅ Appointment updated!' : '✅ Appointment booked!');
    loadAppointments();
  });
}

function deleteAppointment(id) {
  if (!confirm('Delete this appointment?')) return;
  api.deleteAppointment(id).then(() => {
    showToast('🗑️ Appointment deleted');
    loadAppointments();
  });
}

loadAppointments();
