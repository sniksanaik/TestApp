// ---- Tabs ----
function switchTab(name) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  document.getElementById('tab-content-' + name).classList.add('active');
}

// ---- Practice Form ----
function submitPracticeForm(e) {
  e.preventDefault();
  const result = document.getElementById('form-result');
  const services = [...document.querySelectorAll('input[name="services"]:checked')].map(c => c.value);
  const priority = document.querySelector('input[name="priority"]:checked');
  result.style.display = 'block';
  result.innerHTML = `
    <strong>Form Submitted!</strong><br/>
    Text: ${document.getElementById('f-text').value}<br/>
    Email: ${document.getElementById('f-email').value}<br/>
    Date: ${document.getElementById('f-date').value}<br/>
    Priority: ${priority ? priority.value : 'none'}<br/>
    Services: ${services.join(', ') || 'none'}<br/>
    Department: ${document.getElementById('f-select').value}
  `;
}

let submitDisabled = false;
function toggleDisabled() {
  const btn = document.getElementById('submit-practice-form');
  submitDisabled = !submitDisabled;
  btn.disabled = submitDisabled;
  document.getElementById('disable-btn').textContent = submitDisabled ? 'Enable Submit' : 'Disable Submit';
}

// ---- Alerts ----
function handleConfirm() {
  const result = confirm('Do you want to discharge this patient?');
  showToast(result ? '✅ Patient discharged' : '❌ Discharge cancelled');
}

function handlePrompt() {
  const name = prompt('Enter patient name to search:', '');
  if (name) showToast(`🔍 Searching for: ${name}`);
}

// ---- Waits & Dynamic ----
function showDelayedElement() {
  const btn = document.getElementById('btn-show-delayed');
  btn.disabled = true;
  btn.textContent = 'Loading...';
  setTimeout(() => {
    document.getElementById('delayed-element').style.display = 'block';
    btn.disabled = false;
    btn.textContent = 'Load Patient Data (3s delay)';
  }, 3000);
}

function startProgress() {
  const bar = document.getElementById('progress-bar');
  const label = document.getElementById('progress-label');
  const btn = document.getElementById('btn-start-progress');
  btn.disabled = true;
  let val = 0;
  bar.style.width = '0%';
  const interval = setInterval(() => {
    val += 10;
    bar.style.width = val + '%';
    label.textContent = val + '%';
    if (val >= 100) {
      clearInterval(interval);
      btn.disabled = false;
      showToast('✅ Upload complete!');
    }
  }, 300);
}

function toggleSection() {
  const sec = document.getElementById('toggle-section');
  sec.style.display = sec.style.display === 'none' ? 'block' : 'none';
}

function simulateFetch() {
  const spinner = document.getElementById('spinner');
  const result = document.getElementById('fetch-result');
  const btn = document.getElementById('btn-fetch-data');
  result.style.display = 'none';
  spinner.style.display = 'block';
  btn.disabled = true;
  setTimeout(() => {
    spinner.style.display = 'none';
    result.style.display = 'block';
    btn.disabled = false;
  }, 2500);
}

let timerInterval = null;
function startTimer() {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  let seconds = 30;
  const display = document.getElementById('timer-display');
  document.getElementById('btn-start-timer').textContent = 'Restart Timer';
  timerInterval = setInterval(() => {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    display.textContent = `${m}:${s}`;
    if (seconds <= 0) {
      clearInterval(timerInterval);
      display.textContent = '00:00';
      showToast('⏰ Session expired!');
    }
    seconds--;
  }, 1000);
}

// ---- Accordion ----
function toggleAccordion(n) {
  const body = document.getElementById('acc-body-' + n);
  body.classList.toggle('open');
}

// ---- Drag & Drop ----
function handleDrop(e) {
  e.preventDefault();
  const data = e.dataTransfer.getData('text');
  document.getElementById('drop-text').textContent = `✅ Dropped: ${data}`;
  document.getElementById('drop-zone').classList.remove('dragover');
}

// ---- Sortable Table ----
const tableData = [
  [1,'Alice Johnson',34,'Cardiology','Active'],
  [2,'Bob Smith',52,'Neurology','Discharged'],
  [3,'Carol White',28,'Pediatrics','Active'],
  [4,'Dave Brown',67,'Oncology','Active'],
  [5,'Eve Davis',45,'Orthopedics','Scheduled'],
  [6,'Frank Miller',39,'Emergency','Active'],
  [7,'Grace Wilson',55,'Cardiology','Discharged'],
  [8,'Hank Moore',72,'Neurology','Active'],
  [9,'Iris Taylor',31,'Radiology','Scheduled'],
  [10,'Jack Anderson',48,'General','Active'],
  [11,'Karen Thomas',60,'Cardiology','Active'],
  [12,'Leo Jackson',25,'Pediatrics','Discharged'],
];
let filteredData = [...tableData];
let sortDir = 1;
let currentPage = 1;

function sortTable(col) {
  sortDir *= -1;
  filteredData.sort((a, b) => {
    if (a[col] < b[col]) return -1 * sortDir;
    if (a[col] > b[col]) return 1 * sortDir;
    return 0;
  });
  renderTablePage(1);
}

function filterTableData() {
  const q = document.getElementById('table-search').value.toLowerCase();
  filteredData = tableData.filter(r => r.some(c => String(c).toLowerCase().includes(q)));
  renderTablePage(1);
}

function renderTablePage(page) {
  currentPage = page;
  const perPage = parseInt(document.getElementById('table-rows-per-page').value);
  const start = (page - 1) * perPage;
  const pageData = filteredData.slice(start, start + perPage);
  document.getElementById('sortable-tbody').innerHTML = pageData.map(r => `
    <tr>
      <td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td>
      <td>${statusBadge(r[4])}</td>
      <td><button class="btn btn-sm btn-info" onclick="showToast('Viewing: ${r[1]}')">View</button></td>
    </tr>`).join('');
  const totalPages = Math.ceil(filteredData.length / perPage);
  const pag = document.getElementById('pagination');
  pag.innerHTML = '';
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.textContent = i;
    btn.className = 'btn btn-sm ' + (i === page ? 'btn-primary' : 'btn-secondary');
    btn.id = 'page-btn-' + i;
    btn.onclick = () => renderTablePage(i);
    pag.appendChild(btn);
  }
}

// ---- Nested Modal ----
function openNestedStep2() {
  const dept = document.getElementById('nested-dept').value;
  if (!dept) { alert('Please select a department'); return; }
  document.getElementById('nested-dept-confirm').textContent = dept;
  closeModal('nested-modal');
  openModal('nested-modal-2');
}

function finishNested() {
  if (!document.getElementById('nested-confirm-chk').checked) {
    alert('Please confirm the assignment');
    return;
  }
  closeModal('nested-modal-2');
  showToast('✅ Assignment confirmed!');
}

// Init table on load
renderTablePage(1);
