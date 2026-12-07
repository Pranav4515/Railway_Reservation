
document.getElementById("bookingForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let date = document.getElementById("date").value;
    let trainClass = document.getElementById("class").value;

    if (from.toLowerCase() === to.toLowerCase()) {
        document.getElementById("result").style.color = "red";
        document.getElementById("result").innerHTML =
            "Source and destination cannot be the same!";
        return;
    }

    let ticketNumber = Math.floor(Math.random() * 90000) + 10000;

    document.getElementById("result").style.color = "green";

    document.getElementById("result").innerHTML =
        "Ticket Booked Successfully!<br><br>" +
        "Ticket Number: " + ticketNumber + "<br>" +
        "Passenger: " + name + "<br>" +
        "From: " + from + "<br>" +
        "To: " + to + "<br>" +
        "Date: " + date + "<br>" +
        "Class: " + trainClass;

});
