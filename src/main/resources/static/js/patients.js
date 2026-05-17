let allPatients = [];
let deleteTargetId = null;

document.getElementById('p-color').addEventListener('input', function() {
  document.getElementById('color-label').textContent = this.value;
});

function loadPatients() {
  api.getPatients().then(data => {
    allPatients = data;
    renderPatients(data);
  });
}

function renderPatients(patients) {
  const tbody = document.getElementById('patients-tbody');
  tbody.innerHTML = patients.map(p => `
    <tr id="row-${p.id}">
      <td><input type="checkbox" class="row-check" data-id="${p.id}" onchange="updateSelectedCount()"/></td>
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.age}</td>
      <td>${p.gender || '-'}</td>
      <td>${p.bloodGroup || '-'}</td>
      <td>${p.department || '-'}</td>
      <td>${p.insurance ? '✅' : '❌'}</td>
      <td>${p.emergency ? statusBadge('Emergency') : '-'}</td>
      <td class="actions">
        <button class="btn btn-sm btn-info" id="view-btn-${p.id}" onclick="viewPatient(${p.id})">View</button>
        <button class="btn btn-sm btn-warning" id="edit-btn-${p.id}" onclick="editPatient(${p.id})">Edit</button>
        <button class="btn btn-sm btn-danger" id="delete-btn-${p.id}" onclick="askDelete(${p.id}, '${p.name}')">Delete</button>
      </td>
    </tr>`).join('');
}

function filterPatients() {
  const q = document.getElementById('search-patients').value.toLowerCase();
  renderPatients(allPatients.filter(p =>
    p.name.toLowerCase().includes(q) ||
    (p.department || '').toLowerCase().includes(q) ||
    (p.bloodGroup || '').toLowerCase().includes(q)
  ));
}

function openAddPatient() {
  document.getElementById('patient-modal-title').textContent = 'Add Patient';
  document.getElementById('patient-form').reset();
  document.getElementById('p-id').value = '';
  openModal('patient-modal');
}

function editPatient(id) {
  const p = allPatients.find(x => x.id === id);
  if (!p) return;
  document.getElementById('patient-modal-title').textContent = 'Edit Patient';
  document.getElementById('p-id').value = p.id;
  document.getElementById('p-name').value = p.name;
  document.getElementById('p-age').value = p.age;
  document.getElementById('p-email').value = p.email || '';
  document.getElementById('p-phone').value = p.phone || '';
  document.getElementById('p-address').value = p.address || '';
  document.getElementById('p-admission').value = p.admissionDate || '';
  document.getElementById('p-blood').value = p.bloodGroup || '';
  document.getElementById('p-dept').value = p.department || '';
  document.getElementById('p-notes').value = p.notes || '';
  document.getElementById('p-insurance').checked = p.insurance;
  document.getElementById('p-emergency').checked = p.emergency;
  const genderRadio = document.querySelector(`input[name="gender"][value="${p.gender}"]`);
  if (genderRadio) genderRadio.checked = true;
  openModal('patient-modal');
}

function viewPatient(id) {
  const p = allPatients.find(x => x.id === id);
  if (!p) return;
  document.getElementById('view-patient-body').innerHTML = `
    <table class="data-table">
      <tr><th>Name</th><td>${p.name}</td></tr>
      <tr><th>Age</th><td>${p.age}</td></tr>
      <tr><th>Gender</th><td>${p.gender || '-'}</td></tr>
      <tr><th>Blood Group</th><td>${p.bloodGroup || '-'}</td></tr>
      <tr><th>Email</th><td>${p.email || '-'}</td></tr>
      <tr><th>Phone</th><td>${p.phone || '-'}</td></tr>
      <tr><th>Department</th><td>${p.department || '-'}</td></tr>
      <tr><th>Admission Date</th><td>${p.admissionDate || '-'}</td></tr>
      <tr><th>Insurance</th><td>${p.insurance ? 'Yes' : 'No'}</td></tr>
      <tr><th>Emergency</th><td>${p.emergency ? 'Yes' : 'No'}</td></tr>
      <tr><th>Address</th><td>${p.address || '-'}</td></tr>
      <tr><th>Notes</th><td>${p.notes || '-'}</td></tr>
    </table>`;
  openModal('view-patient-modal');
}

function submitPatient(e) {
  e.preventDefault();
  const id = document.getElementById('p-id').value;
  const gender = document.querySelector('input[name="gender"]:checked');
  const data = {
    name: document.getElementById('p-name').value,
    age: parseInt(document.getElementById('p-age').value),
    email: document.getElementById('p-email').value,
    phone: document.getElementById('p-phone').value,
    address: document.getElementById('p-address').value,
    admissionDate: document.getElementById('p-admission').value,
    bloodGroup: document.getElementById('p-blood').value,
    department: document.getElementById('p-dept').value,
    notes: document.getElementById('p-notes').value,
    insurance: document.getElementById('p-insurance').checked,
    emergency: document.getElementById('p-emergency').checked,
    gender: gender ? gender.value : ''
  };
  const action = id ? api.updatePatient(id, data) : api.createPatient(data);
  action.then(() => {
    closeModal('patient-modal');
    showToast(id ? '✅ Patient updated!' : '✅ Patient added!');
    loadPatients();
  });
}

function askDelete(id, name) {
  deleteTargetId = id;
  document.getElementById('delete-confirm-msg').textContent = `Delete patient "${name}"? This cannot be undone.`;
  openModal('delete-modal');
}

function confirmDelete() {
  if (!deleteTargetId) return;
  api.deletePatient(deleteTargetId).then(() => {
    closeModal('delete-modal');
    showToast('🗑️ Patient deleted');
    loadPatients();
    deleteTargetId = null;
  });
}

function toggleSelectAll(cb) {
  document.querySelectorAll('.row-check').forEach(c => c.checked = cb.checked);
  updateSelectedCount();
}

function updateSelectedCount() {
  const count = document.querySelectorAll('.row-check:checked').length;
  document.getElementById('selected-count').textContent = `${count} selected`;
}

function deleteSelected() {
  const ids = [...document.querySelectorAll('.row-check:checked')].map(c => c.dataset.id);
  if (!ids.length) { alert('No patients selected'); return; }
  if (!confirm(`Delete ${ids.length} patient(s)?`)) return;
  Promise.all(ids.map(id => api.deletePatient(id))).then(() => {
    showToast(`🗑️ ${ids.length} patient(s) deleted`);
    loadPatients();
  });
}

loadPatients();
