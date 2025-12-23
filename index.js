let express = require("express");
let app = express();
let dotenv = require("dotenv");
let twilio = require("twilio");

dotenv.config();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.render("home");
});

let account_sid = process.env.TWILIO_ACCOUNT_SID;
let auth_token = process.env.TWILIO_AUTH_TOKEN;
let phone = process.env.TWILIO_PHONE;

let client = new twilio(account_sid, auth_token);

app.post("/send-sms", async (req, res) => {
  console.log(req.body);
  let { userphone, message } = req.body;
  try {
    if (!userphone || !message) {
      alert("Please enter all Details");
    }
    let result = await client.messages.create({
      body: message,
      from: phone, // From a valid Twilio number
      to: userphone, // Text your number
    });
    console.log(result);

    if (result)
      res.status(200).json({
        sid: result.sid,
        message: "SMS send succsessfully",
      });
  } catch (err) {
    res.status(500).json({ message: "Failed to send SMS", error: err.message });
  }
});

let port = process.env.PORT;
app.listen(port, (err) => {
  console.log(`Server run successfully on port no. ${port}`);
});
