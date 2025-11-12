// index.js
// where your node app starts

var express = require('express');
var cors = require('cors');
var app = express();

// enable CORS (so that your API is remotely testable by FCC) 
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve static files
app.use(express.static('public'));

// Root route
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// Test route
app.get("/api/hello", function (req, res) {
  res.json({ greeting: 'hello API' });
});

// ✅ Timestamp API route
app.get("/api/:date?", (req, res) => {
  let dateParam = req.params.date;
  let date;

  // No parameter = current time
  if (!dateParam) {
    date = new Date();
  }
  // If param is a number (Unix timestamp)
  else if (!isNaN(dateParam)) {
    date = new Date(parseInt(dateParam));
  }
  // Else treat as date string
  else {
    date = new Date(dateParam);
  }

  // Invalid date handling
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // Valid date response
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Listen on port
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
