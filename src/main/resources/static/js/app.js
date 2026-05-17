// ---- Shared Utilities ----

function showToast(msg, duration = 3000) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.style.display = 'block';
  setTimeout(() => t.style.display = 'none', duration);
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function statusBadge(status) {
  const map = { Scheduled:'info', Completed:'success', Cancelled:'danger', Emergency:'danger', Active:'success', Discharged:'warning' };
  const cls = map[status] || 'info';
  return `<span class="badge badge-${cls}">${status}</span>`;
}

// ---- Dashboard ----
function loadDashboard() {
  api.getPatients().then(patients => {
    document.getElementById('total-patients').textContent = patients.length;
    const emergency = patients.filter(p => p.emergency).length;
    document.getElementById('total-emergency').textContent = emergency;
    const tbody = document.getElementById('patients-tbody');
    if (!tbody) return;
    tbody.innerHTML = patients.map(p => `
      <tr data-id="${p.id}">
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${p.age}</td>
        <td>${p.department || '-'}</td>
        <td>${p.emergency ? statusBadge('Emergency') : statusBadge('Active')}</td>
        <td class="actions">
          <button class="btn btn-sm btn-info" onclick="window.location='patients.html'">View</button>
        </td>
      </tr>`).join('');
  });
  api.getAppointments().then(appts => {
    document.getElementById('total-appointments').textContent = appts.length;
  });
}

function filterTable() {
  const q = document.getElementById('search-patients').value.toLowerCase();
  document.querySelectorAll('#patients-tbody tr').forEach(row => {
    row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
  });
}

function showReportModal() { openModal('report-modal'); }
function showEmergencyAlert() { openModal('emergency-modal'); }

function generateReport() {
  const type = document.getElementById('report-type').value;
  if (!type) { alert('Please select a report type'); return; }
  closeModal('report-modal');
  showToast(`✅ ${type.charAt(0).toUpperCase()+type.slice(1)} report generated!`);
}

function dispatchEmergency() {
  const type = document.querySelector('input[name="emergency-type"]:checked');
  if (!type) { alert('Please select emergency type'); return; }
  closeModal('emergency-modal');
  showToast(`🚨 Emergency team dispatched for: ${type.value}`);
}

function handleLogout() {
  if (confirm('Are you sure you want to logout?')) {
    showToast('Logged out successfully');
    setTimeout(() => window.location = 'login.html', 1000);
  }
}

// Close modal on outside click
window.addEventListener('click', e => {
  document.querySelectorAll('.modal.open').forEach(m => {
    if (e.target === m) m.classList.remove('open');
  });
});
