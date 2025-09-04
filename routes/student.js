const express = require('express');
const StudentController = require('../controllers/StudentController');
const router = express.Router();
router.post('/add/student',(req, res)=>{
    StudentController.addStudent(req, res);
})
module.exports = router;