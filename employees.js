const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  let sql = 'SELECT e.*, d.name AS department_name FROM employees e LEFT JOIN departments d ON e.department_id = d.id';//employe and dept name
  db.query(sql, (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Server error' });
      return;
    }
    res.json(results);
  });
});
//add new employe
router.post('/', (req, res) => {
  let name = req.body.name;
  let email = req.body.email;
  let department_id = req.body.department_id;
  let salary = req.body.salary;
  let joining_date = req.body.joining_date;
  if (!name || !email) {
    res.status(400).json({ error: 'Name and email are required' });
    return;
  }
  let sql = 'INSERT INTO employees (name, email, department_id, salary, joining_date) VALUES (?, ?, ?, ?, ?)';
  let values = [name, email, department_id, salary, joining_date];
  db.query(sql, values, (err, result) => {
    if (err) {
      res.status(500).json({ error: 'Server error' });
      return;
    }
    res.status(201).json({ message: 'Employee created', id: result.insertId });
  });

});
//edit an exisiting emplyee
router.put('/:id', (req, res) => {
  let id = req.params.id;
  let name = req.body.name;
  let email = req.body.email;
  let department_id = req.body.department_id;
  let salary = req.body.salary;
  let joining_date = req.body.joining_date;
  //update 
  let sql = 'UPDATE employees SET name=?, email=?, department_id=?, salary=?, joining_date=? WHERE id=?';
  let values = [name, email, department_id, salary, joining_date, id];
  db.query(sql, values, (err) => {
    if (err) {
      res.status(500).json({ error: 'Server error' });
      return;
    }
    res.json({ message: 'Employee updated' });
  });
});
//delete an employee
router.delete('/:id', (req, res) => {
  let id = req.params.id;
  db.query('DELETE FROM employees WHERE id=?', [id], (err) => {
    if (err) {
      res.status(500).json({ error: 'Server error' });
      return;
    }
    res.json({ message: 'Employee deleted' });
  });
});
module.exports = router;