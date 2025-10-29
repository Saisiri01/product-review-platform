// server.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.json()); // parse JSON bodies
// ---------- Configuration ----------
const PORT = process.env.PORT || 4001;
// For local MongoDB use: mongodb://127.0.0.1:27017/empdb
// Or set MONGODB_URI env var to your Atlas connection string.
const MONGODB_URI =
'mongodb+srv://<username>:<password>@cluster0.spk662y.mongodb.net/?appName
=Cluster0';
// ---------- Connect to MongoDB ----------
mongoose.connect(MONGODB_URI, {
useNewUrlParser: true,
useUnifiedTopology: true
})
.then(() => console.log(' Connected to MongoDB'))
.catch(err => {
console.error(' MongoDB connection error:', err.message);
process.exit(1);
});
// ---------- Define Schema & Model ----------
const empSchema = new mongoose.Schema({
id: { type: Number, required: true, unique: true },

name: { type: String, required: true },
department: String,
salary: Number
}, { collection: 'emp' }); // ensures collection name is 'emp'
const Employee = mongoose.model('Employee', empSchema);
// ---------- Endpoints ----------

// Create an employee
app.post('/insertEmployee', async (req, res) => {
try {
const { id, name, department, salary } = req.body;
if (typeof id === 'undefined' || !name) {
return res.status(400).json({ message: 'id and name are required' });
}
// Upfront check for existing id
const exists = await Employee.findOne({ id });
if (exists) {
return res.status(409).json({ message: `Employee with id ${id} already exists` });
}
const emp = new Employee({ id, name, department, salary });
await emp.save();
res.status(201).json({ message: 'Employee inserted successfully', data: emp });
} catch (err) {
console.error(err);
res.status(500).json({ message: err.message });
}
});

// Read an employee by id
app.get('/readEmployee/:id', async (req, res) => {
try {
const id = Number(req.params.id);
const emp = await Employee.findOne({ id });
if (!emp) return res.status(404).json({ message: 'Employee not found' });
res.json(emp);
} catch (err) {
console.error(err);
res.status(500).json({ message: err.message });
}
});

// Read all employees
app.get('/readEmployees', async (req, res) => {
try {
const employees = await Employee.find().sort({ id: 1 });
res.json(employees);
} catch (err) {
console.error(err);
res.status(500).json({ message: err.message });
}
});

// Update an employee by id
app.put('/updateEmployee/:id', async (req, res) => {
try {
const id = Number(req.params.id);

const updates = req.body;
const updated = await Employee.findOneAndUpdate({ id }, updates, { new: true,
runValidators: true });
if (!updated) return res.status(404).json({ message: 'Employee not found' });
res.json({ message: 'Employee updated successfully', data: updated });
} catch (err) {
console.error(err);
res.status(500).json({ message: err.message });
}
});

// Delete an employee by id
app.delete('/deleteEmployee/:id', async (req, res) => {
try {
const id = Number(req.params.id);
const deleted = await Employee.findOneAndDelete({ id });
if (!deleted) return res.status(404).json({ message: 'Employee not found' });
res.json({ message: 'Employee deleted successfully' });
} catch (err) {
console.error(err);
res.status(500).json({ message: err.message });
}
});

// Root
app.get('/', (req, res) => res.send('Employee API is running'));

// Start server

app.listen(PORT, () => {
console.log(` Server running at http://localhost:${PORT}`);
});