const API = 'http://localhost:3000/api';
let allEmployees = [];
async function loadDepartments() {
  let response = await fetch(API + '/departments');
  let departments = await response.json();
  let dropdown = document.getElementById('department');
  let options = '';
  for (let i = 0; i < departments.length; i++) {
    options += '<option value="' + departments[i].id + '">' + departments[i].name + '</option>';
  }
  dropdown.innerHTML = options;
}
async function loadEmployees() {
  let response = await fetch(API + '/employees');
  allEmployees = await response.json();
  showTable(allEmployees);
}
function showTable(list) {
  let tbody = document.getElementById('emp-table');
  let emptyMsg = document.getElementById('empty-msg');
  if (list.length === 0) {
    tbody.innerHTML = '';
    emptyMsg.style.display = 'block';
    return;
  }
  emptyMsg.style.display = 'none';
  let rows = '';
  for (let i = 0; i < list.length; i++) {
    let emp = list[i];
    rows += '<tr>';
    rows += '<td>' + emp.name + '</td>';
    rows += '<td>' + emp.email + '</td>';
    rows += '<td>' + emp.department_name + '</td>';
    rows += '<td>' + emp.salary + '</td>';
    rows += '<td><button class="edit-btn" onclick="editEmployee(' + emp.id + ')">Edit</button>';
    rows += '<button class="del-btn" onclick="deleteEmployee(' + emp.id + ')">Delete</button></td>';
    rows += '</tr>';
  }
  tbody.innerHTML = rows;
}
function filterTable() {
  let searchText = document.getElementById('search').value.toLowerCase();
  let filtered = [];
  for (let i = 0; i < allEmployees.length; i++) {
    if (allEmployees[i].name.toLowerCase().includes(searchText)) {
      filtered.push(allEmployees[i]);
    }
  }
  showTable(filtered);
}
async function saveEmployee() {
  let id = document.getElementById('edit-id').value;
  let name = document.getElementById('name').value;
  let email = document.getElementById('email').value;

  if (name === '' || email === '') {
    alert('Please fill Name and Email!');
    return;
  }
  let employeeData = {
    name: name,
    email: email,
    department_id: document.getElementById('department').value,
    salary: document.getElementById('salary').value,
    joining_date: document.getElementById('joining_date').value
  };
  if (id !== '') {
    await fetch(API + '/employees/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employeeData)
    });
  } else {
    await fetch(API + '/employees', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employeeData)
    });
  }
  clearForm();
  loadEmployees();
}
async function deleteEmployee(id) {
  if (confirm('Are you sure?')) {
    await fetch(API + '/employees/' + id, { method: 'DELETE' });
    loadEmployees();
  }
}
function editEmployee(id) {
  for (let i = 0; i < allEmployees.length; i++) {
    if (allEmployees[i].id === id) {
      let emp = allEmployees[i];
      document.getElementById('edit-id').value = emp.id;
      document.getElementById('name').value = emp.name;
      document.getElementById('email').value = emp.email;
      document.getElementById('department').value = emp.department_id;
      document.getElementById('salary').value = emp.salary;
      document.getElementById('joining_date').value = emp.joining_date;
      document.getElementById('form-title').textContent = 'Edit Employee';
    }
  }
}
function clearForm() {
  document.getElementById('edit-id').value = '';
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('salary').value = '';
  document.getElementById('joining_date').value = '';
  document.getElementById('form-title').textContent = 'Add Employee';
}
function resetForm() {
  clearForm();
}
loadDepartments();
loadEmployees();