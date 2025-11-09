const API = 'https://campaign-tracker-1-kejx.onrender.com/api/campaigns';

// Fetch all campaigns
async function fetchCampaigns() {
  try {
    const res = await fetch(API);
    if (!res.ok) throw new Error('Network error');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch campaigns:', error);
    return [];
  }
}

// Render campaigns
function renderTable(campaigns) {
  const tbody = document.querySelector('#campaign-table tbody');
  tbody.innerHTML = '';

  if (campaigns.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#777;">No campaigns yet</td></tr>`;
    return;
  }

  campaigns.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${c.name}</td>
      <td>${c.start_date ? new Date(c.start_date).toLocaleDateString() : 'N/A'}</td>
      <td>${c.end_date ? new Date(c.end_date).toLocaleDateString() : 'N/A'}</td>
      <td>
        <select data-id="${c.id}" class="status-dropdown ${
          c.status === 'Active' ? 'status-active' :
          c.status === 'Paused' ? 'status-paused' :
          'status-completed'
        }">
          <option value="Active" ${c.status === 'Active' ? 'selected' : ''}>Active</option>
          <option value="Paused" ${c.status === 'Paused' ? 'selected' : ''}>Paused</option>
          <option value="Completed" ${c.status === 'Completed' ? 'selected' : ''}>Completed</option>
        </select>
      </td>
      <td><button data-id="${c.id}" class="delete-btn">Delete</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function renderSummary(campaigns) {
  const summary = document.getElementById('summary');
  const total = campaigns.length;
  const active = campaigns.filter(c => c.status === 'Active').length;
  summary.textContent = `Total Campaigns: ${total} | Active: ${active}`;
}

async function loadAndRender() {
  const campaigns = await fetchCampaigns();
  renderTable(campaigns);
  renderSummary(campaigns);
}

const modal = document.getElementById('modal');
const openBtn = document.getElementById('openModalBtn');
const closeBtn = document.getElementById('closeModal');
const mainContent = document.getElementById('main-content');

openBtn.addEventListener('click', () => {
  modal.style.display = 'block';
  mainContent.style.filter = 'blur(5px)';
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
  mainContent.style.filter = 'none';
});

window.addEventListener('click', e => {
  if (e.target === modal) {
    modal.style.display = 'none';
    mainContent.style.filter = 'none';
  }
});

// Add Campaign
document.getElementById('campaign-form').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target;
  const body = {
    name: form.name.value,
    start_date: form.startDate.value,
    end_date: form.endDate.value,
    status: form.status.value
  };
  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  form.reset();
  modal.style.display = 'none';
  mainContent.style.filter = 'none';
  loadAndRender();
});

// Update status
document.querySelector('#campaign-table').addEventListener('change', async e => {
  if (e.target.classList.contains('status-dropdown')) {
    const id = e.target.dataset.id;
    const newStatus = e.target.value;
    await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    loadAndRender();
  }
});

// Delete
document.querySelector('#campaign-table').addEventListener('click', async e => {
  if (e.target.classList.contains('delete-btn')) {
    const id = e.target.dataset.id;
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    loadAndRender();
  }
});

loadAndRender();
