const express = require('express');
const { 
  createPassenger, 
  getAllPassengers, 
  getPassengerById,
  updatePassenger,
  deletePassenger
 } = require("../controllers/passengers.controller");
 const protect = require('../middleware/authMiddleware');
const router = express.Router();


router.post('/create-ticket', protect, createPassenger);
router.get('/get-all-passenger', protect, getAllPassengers);
router.get('/get-passengerbyId/:id', protect, getPassengerById);
router.put('/update-passenger/:id', protect, updatePassenger);
router.delete('/delete-passenger/:id', protect, deletePassenger);

module.exports = router;