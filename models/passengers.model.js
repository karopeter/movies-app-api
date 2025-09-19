const mongoose = require('mongoose');

const passengersSchema = new mongoose.Schema({
   trip:{
    type: String,
    required: [true, "Please provide your trip"],
    enum: ['One-Way', 'Round-Trip', 'Multi-City']
   },
   designation: {
     type: String,
     required: [true, 'Please provide your designation'],  
   },
   arrival: {
     type: String,
     required: [true, 'Please provide your designation']
   },
   departureDate: {
     type: Date,
     required: [true, 'Please provide your departure Date'],
     default: Date.now
   },
   returnDate: {
    type: Date, 
    required: [true, 'Please provide your return Date'],
    default: Date.now
   },
   passengers: {
     type: String,
     required: [true, 'Please provide your passengerName'],
     enum: ["Adult", "Children", "Infants"],
   },
   passengerNumber: {
    type: Number,
    required: [true, 'Please provide your passenger number']
   },
   ticketType: {
     type: String,
     required: [true, 'Please provide your ticket type'],
     enum: ['Economy', 'Business', 'First']
   }
});

const Passengers = mongoose.model('Passengers', passengersSchema);

module.exports = Passengers;