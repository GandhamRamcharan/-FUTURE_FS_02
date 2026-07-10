const API_URL = 'http://localhost:3000/api/leads';
const leadForm = document.getElementById('leadForm');
const leadsTableBody = document.getElementById('leadsTableBody');
const searchLeads = document.getElementById('searchLeads');
const totalCount = document.getElementById('totalCount');
const convertedCount = document.getElementById('convertedCount');

let leads = [];

async function initCRM() {
await fetchLeadsFromBackend();
leadForm.addEventListener('submit', handleNewLeadSubmission);
searchLeads.addEventListener('input', handleLiveSearchFiltering);
}

// Fetch Data from Server API
async function fetchLeadsFromBackend() {
try {
const response = await fetch(API_URL);
leads = await response.json();
renderLeadsGrid(leads);
} catch (error) {
console.error('Backend connection offline, using memory fallback');
renderLeadsGrid([]);
}
}

function renderLeadsGrid(leadsArrayToRender) {
let rowsHTML = '';
if (leadsArrayToRender.length > 0) {
leadsArrayToRender.forEach(lead => {
let statusClass = lead.status.toLowerCase();
rowsHTML += `
<tr>
<td style="font-weight: 600;">${escapeHTML(lead.name)}</td>
<td style="color: var(--text-gray);">${escapeHTML(lead.email)}</td>
<td><span style="font-size: 12px; background: #132233; padding: 4px 8px; border-radius: 4px;">${lead.source}</span></td>
<td>
<select class="status-select ${statusClass}" onchange="updateLeadStatusEngine(${lead.id}, this.value)">
<option value="New" ${lead.status === 'New' ? 'selected' : ''}>New</option>
<option value="Contacted" ${lead.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
<option value="Converted" ${lead.status === 'Converted' ? 'selected' : ''}>Converted</option>
</select>
</td>
<td>
<input type="text" class="notes-input" placeholder="Add follow-up notes..." value="${escapeHTML(lead.notes)}" onchange="updateLeadNotesEngine(${lead.id}, this.value)">
</td>
<td style="text-align: center;">
<button class="delete-lead-btn" onclick="purgeLeadRecord(${lead.id})"><i class="fas fa-trash-alt"></i></button>
</td>
</tr>
`;
});
} else {
rowsHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-gray); padding: 30px;">No client leads found in the dashboard database.</td></tr>`;
}
leadsTableBody.innerHTML = rowsHTML;
recalculateDashboardCounters();
}

async function handleNewLeadSubmission(e) {
e.preventDefault();
const nameInput = document.getElementById('leadName');
const emailInput = document.getElementById('leadEmail');
const sourceSelect = document.getElementById('leadSource');

const newLead = {
id: Date.now(),
name: nameInput.value.trim(),
email: emailInput.value.trim(),
source: sourceSelect.value,
status: 'New',
notes: ''
};

try {
const response = await fetch(API_URL, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(newLead)
});
if(response.ok) {
leads.push(newLead);
nameInput.value = '';
emailInput.value = '';
sourceSelect.selectedIndex = 0;
renderLeadsGrid(leads);
}
} catch (error) {
alert('Error communicating with CRM Server');
}
}

function handleLiveSearchFiltering() {
const searchString = searchLeads.value.toLowerCase().trim();
const filteredLeads = leads.filter(lead => lead.name.toLowerCase().includes(searchString));
renderLeadsGrid(filteredLeads);
}

window.updateLeadStatusEngine = async function(leadId, newStatusValue) {
try {
await fetch(`${API_URL}/${leadId}`, {
method: 'PUT',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ status: newStatusValue })
});
leads = leads.map(lead => {
if (lead.id === leadId) lead.status = newStatusValue;
return lead;
});
renderLeadsGrid(leads);
} catch (error) {
console.error('Update status failed');
}
};

window.updateLeadNotesEngine = async function(leadId, textNotesValue) {
try {
await fetch(`${API_URL}/${leadId}`, {
method: 'PUT',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ notes: textNotesValue })
});
leads = leads.map(lead => {
if (lead.id === leadId) lead.notes = textNotesValue;
return lead;
});
} catch (error) {
console.error('Update notes failed');
}
};

window.purgeLeadRecord = async function(leadId) {
if (confirm('Are you sure you want to delete this lead record?')) {
try {
const response = await fetch(`${API_URL}/${leadId}`, { method: 'DELETE' });
if(response.ok) {
leads = leads.filter(lead => lead.id !== leadId);
renderLeadsGrid(leads);
}
} catch (error) {
console.error('Delete failed');
}
}
};

function recalculateDashboardCounters() {
totalCount.textContent = leads.length;
const totalConvertedNum = leads.filter(lead => lead.status === 'Converted').length;
convertedCount.textContent = totalConvertedNum;
}

function escapeHTML(str) {
return str.replace(/[&<>'"]/g, tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag));
}

const menuItems = document.querySelectorAll('.menu-item');
const crmViews = document.querySelectorAll('.crm-view');

menuItems.forEach(item => {
item.addEventListener('click', (e) => {
e.preventDefault();
document.querySelector('.menu-item.active').classList.remove('active');
item.classList.add('active');
const targetViewId = item.getAttribute('data-target');
crmViews.forEach(view => {
if(view.id === targetViewId) {
view.classList.add('active');
} else {
view.classList.remove('active');
}
});
if(targetViewId === 'analytics-view') triggerLiveAnalyticsEngine();
});
});

function triggerLiveAnalyticsEngine() {
const total = leads.length;
const converted = leads.filter(l => l.status === 'Converted').length;
const ratio = total > 0 ? Math.round((converted / total) * 100) : 0;
document.getElementById('conversionPercentage').textContent = `${ratio}%`;
const portfolioNum = leads.filter(l => l.source === 'Portfolio Website').length;
const tutionNum = leads.filter(l => l.source === 'G.R Tution Centre Page').length;
const linkedinNum = leads.filter(l => l.source === 'LinkedIn Inbound').length;
document.getElementById('bar-portfolio').style.width = total > 0 ? `${Math.round((portfolioNum / total) * 100)}%` : '0%';
document.getElementById('bar-tution').style.width = total > 0 ? `${Math.round((tutionNum / total) * 100)}%` : '0%';
document.getElementById('bar-linkedin').style.width = total > 0 ? `${Math.round((linkedinNum / total) * 100)}%` : '0%';
}

window.WipeCRMDataEngine = function() {
alert('Wipe operation disabled for server database integrity. Use manual database tools.');
}

initCRM();