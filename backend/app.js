// start your backend for the project with this file

const express = require("express");
const path = require("path");
const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend"))); 

const bookings = {
    room1: [],
    room2: [],
    room3: [],
    room4: [],
    room5: [],
};
 app.get("/api/bookings", function(req, res) {
    res.json(bookings);
});

app.post("/api/bookings", function(req, res) {
    const {fullName, email, room, date, startTime, endTime} = req.body;
    if (!fullName || !email || !Object.hasOwn(bookings, room) ||
        !date || !startTime || !endTime || startTime >= endTime) {
        return res.status(400).json({
            message: "Invalid reservation information. Please try again."
        });
    }

    const conflict = bookings[room].some(function(booking) {
        return booking.date === date &&
        startTime < booking.endTime &&
        endTime > booking.startTime;
    });
    if (conflict) {
        return res.status(409).json({
            message: "The selected time slot is already booked. Please choose a different time."
        });
    }

    bookings[room].push({date, startTime, endTime });
    res.status(201).json({
        message: "You reservation has been saved."
    });
});

app.listen(PORT, function() {
    console.log(`Server is running on http://localhost:${PORT}`);
});