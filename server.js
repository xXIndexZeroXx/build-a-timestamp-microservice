import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// do not change code above this line

// numbers are unix ms; other input uses Date().
function parseDate(input) {
  if (input === undefined) {
    return new Date();
  }
  if (/^\d+$/.test(input)) {
    return new Date(Number(input));
  }
  return new Date(input);
}

function timestampHandler(req, res) {
  const date = parseDate(req.params.date);

  if (Number.isNaN(date.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  res.json({ unix: date.getTime(), utc: date.toUTCString() });
}

// express 5 lacks optional params; reuse one handler.
app.get("/api", timestampHandler);
app.get("/api/:date", timestampHandler);

// do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
