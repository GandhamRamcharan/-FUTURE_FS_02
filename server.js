const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'leads.json');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Helper: Read database file
function readLeadsFromFile() {
if (!fs.existsSync(DATA_FILE)) {
fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}
const data = fs.readFileSync(DATA_FILE, 'utf8');
return JSON.parse(data || '[]');
}

// Helper: Write database file
function writeLeadsToFile(leads) {
fs.writeFileSync(DATA_FILE, JSON.stringify(leads, null, 2));
}

// GET API: Fetch all leads
app.get('/api/leads', (req, res) => {
try {
const leads = readLeadsFromFile();
res.json(leads);
} catch (error) {
res.status(500).json({ error: 'Failed to read database' });
}
});

// POST API: Create a new lead record
app.post('/api/leads', (req, res) => {
try {
const leads = readLeadsFromFile();
const newLead = req.body;
leads.push(newLead);
writeLeadsToFile(leads);
res.status(201).json(newLead);
} catch (error) {
res.status(500).json({ error: 'Failed to save lead record' });
}
});

// PUT API: Update lead properties (Status or Notes)
app.put('/api/leads/:id', (req, res) => {
try {
let leads = readLeadsFromFile();
const leadId = parseInt(req.params.id);
const updatedData = req.body;

leads = leads.map(lead => {
if (lead.id === leadId) {
return { ...lead, ...updatedData };
}
return lead;
});

writeLeadsToFile(leads);
res.json({ success: true });
} catch (error) {
res.status(500).json({ error: 'Failed to update database record' });
}
});

// DELETE API: Purge specific lead record
app.delete('/api/leads/:id', (req, res) => {
try {
let leads = readLeadsFromFile();
const leadId = parseInt(req.params.id);
leads = leads.filter(lead => lead.id !== leadId);
writeLeadsToFile(leads);
res.json({ success: true });
} catch (error) {
res.status(500).json({ error: 'Failed to delete record' });
}
});

app.listen(PORT, () => {
console.log(`CRM Backend Server Running at http://localhost:${PORT}`);
});