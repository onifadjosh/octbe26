const UserModel = require("../models/user.model");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const cloudinary = require("cloudinary").v2

// app.post("/register", )

cloudinary.config({
  api_key:process.env.CLOUD_KEY,
  cloud_name:process.env.CLOUD_NAME,
  api_secret:process.env.CLOUD_SECRET
})

let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.APP_MAIL,
    pass: process.env.MAIL_PASS,
  },
});
const welcomeEmailTemplate = (fullname) => `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Welcome to October Work</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f4f4f4;">
    <div style="display:none;font-size:0;line-height:0;max-height:0;overflow:hidden;">
      Your brand identity workspace is ready &mdash; there is a lot to discover inside.
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f4;">
      <tr>
        <td align="center" style="padding:32px 16px;">

          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border:1px solid #e4e4e4;">

            <!-- Header image -->
            <tr>
              <td style="padding:0;background-color:#0a0a0a;font-size:0;line-height:0;">
                <img src="https://bluebirdbranding.com/wp-content/uploads/2025/05/brand-identity-image.jpeg"
                     width="600" alt="Brand identity"
                     style="display:block;width:100%;max-width:600px;height:auto;border:0;outline:none;text-decoration:none;filter:grayscale(100%);-webkit-filter:grayscale(100%);" />
              </td>
            </tr>

            <!-- Masthead -->
            <tr>
              <td style="background-color:#0a0a0a;padding:36px 40px;">
                <p style="margin:0 0 20px 0;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#8c8c8c;">
                  October Work
                </p>
                <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:30px;line-height:1.25;font-weight:400;color:#ffffff;">
                  Welcome,<br />${fullname}.
                </h1>
              </td>
            </tr>

            <!-- Intro -->
            <tr>
              <td style="padding:36px 40px 8px 40px;">
                <p style="margin:0 0 18px 0;font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:1.65;color:#2b2b2b;">
                  Your account is live. October Work is where a brand identity comes together &mdash; logos, type, colour, and the rules that keep them consistent everywhere they appear.
                </p>
                <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:16px;line-height:1.65;color:#2b2b2b;">
                  There is a lot waiting for you inside.
                </p>
              </td>
            </tr>

            <!-- Divider -->
            <tr>
              <td style="padding:28px 40px 0 40px;">
                <div style="height:1px;background-color:#e4e4e4;line-height:1px;font-size:0;">&nbsp;</div>
              </td>
            </tr>

            <!-- Discover -->
            <tr>
              <td style="padding:28px 40px 0 40px;">
                <p style="margin:0 0 22px 0;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8c8c8c;">
                  Start exploring
                </p>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td width="32" valign="top" style="font-family:Georgia,'Times New Roman',serif;font-size:14px;color:#b0b0b0;padding-bottom:22px;">01</td>
                    <td valign="top" style="padding-bottom:22px;">
                      <p style="margin:0 0 4px 0;font-family:Helvetica,Arial,sans-serif;font-size:15px;font-weight:bold;color:#0a0a0a;">Build a brand</p>
                      <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.6;color:#5c5c5c;">Shape a complete identity from a single mark.</p>
                    </td>
                  </tr>
                  <tr>
                    <td width="32" valign="top" style="font-family:Georgia,'Times New Roman',serif;font-size:14px;color:#b0b0b0;padding-bottom:22px;">02</td>
                    <td valign="top" style="padding-bottom:22px;">
                      <p style="margin:0 0 4px 0;font-family:Helvetica,Arial,sans-serif;font-size:15px;font-weight:bold;color:#0a0a0a;">Type &amp; colour</p>
                      <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.6;color:#5c5c5c;">Pair typefaces and lock in a palette that holds up.</p>
                    </td>
                  </tr>
                  <tr>
                    <td width="32" valign="top" style="font-family:Georgia,'Times New Roman',serif;font-size:14px;color:#b0b0b0;padding-bottom:22px;">03</td>
                    <td valign="top" style="padding-bottom:22px;">
                      <p style="margin:0 0 4px 0;font-family:Helvetica,Arial,sans-serif;font-size:15px;font-weight:bold;color:#0a0a0a;">Asset library</p>
                      <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.6;color:#5c5c5c;">Every logo, mockup and export in one place.</p>
                    </td>
                  </tr>
                  <tr>
                    <td width="32" valign="top" style="font-family:Georgia,'Times New Roman',serif;font-size:14px;color:#b0b0b0;">04</td>
                    <td valign="top">
                      <p style="margin:0 0 4px 0;font-family:Helvetica,Arial,sans-serif;font-size:15px;font-weight:bold;color:#0a0a0a;">Share a guideline</p>
                      <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:14px;line-height:1.6;color:#5c5c5c;">Send your team a living brand sheet, always current.</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Call to action -->
            <tr>
              <td style="padding:34px 40px 40px 40px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="background-color:#0a0a0a;">
                      <a href="${process.env.APP_URL || "#"}"
                         style="display:inline-block;padding:15px 34px;font-family:Helvetica,Arial,sans-serif;font-size:13px;letter-spacing:1.5px;text-transform:uppercase;color:#ffffff;text-decoration:none;">
                        Open the app
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#fafafa;border-top:1px solid #e4e4e4;padding:26px 40px;">
                <p style="margin:0 0 6px 0;font-family:Helvetica,Arial,sans-serif;font-size:13px;line-height:1.6;color:#5c5c5c;">
                  Glad to have you here. Reply to this email any time &mdash; a real person reads it.
                </p>
                <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#a0a0a0;">
                  October Work
                </p>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>
  </body>
</html>
`;

const registerUser = async (req, res) => {
  const { firstname, lastname, email, password, photo } = req.body;
  try {
    const saltround = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(password, saltround);


    const image = await cloudinary.uploader.upload(photo, {
      resource_type:"image",
    })

    const user = await UserModel.create({
      firstname,
      lastname,
      email,
      password: hashedPassword,
      photo:{
        public_id:image.public_id,
        secure_url:image.secure_url
      }
    });

    const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "5h",
    });

    const fullname = `${firstname} ${lastname}`;

    let mailOptions = {
      from: process.env.APP_MAIL,
      // bcc: ["olarinde.uk@gmail.com", "bolumattew44@gmail.com", "aminahodun22@gmail.com", "faruqy124@gmail.com", "sikiruhmd@gmail.com", "petertoyins19@gmail.com", "kh9185197@gmail.com"],
      to:email,
      subject: `Welcome to October Work, ${firstname} \u2014 your brand starts here`,
      text: [
        `Welcome to October Work, ${fullname}.`,
        "",
        "Your account is live. October Work is where your brand identity comes together \u2014 logos, type, colour and the rules that hold them in place.",
        "",
        "There is a lot waiting for you inside:",
        "  \u2022 Build a brand \u2014 shape a full identity from a single mark",
        "  \u2022 Type & colour \u2014 pair typefaces and lock in your palette",
        "  \u2022 Asset library \u2014 keep every logo, mockup and export in one place",
        "  \u2022 Share a guideline \u2014 send your team a living brand sheet",
        "",
        "Sign in and start exploring. We think you'll find more than you came for.",
        "",
        "\u2014 The October Work team",
      ].join("\n"),
      html: welcomeEmailTemplate(fullname),
    };

    transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});
    res.status(201).send({
      message: "Account registered successfully",
      data: {
        firstname,
        lastname,
        email,
        password: user.password,
        token,
      },
    });
  } catch (error) {
    console.log(error);
    if (error.code == 11000) {
      res.status(400).send({
        message: "Account already exist",
      });
    } else {
      res.status(400).send({
        message: "Account creation failed",
      });
    }
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const isUser = await UserModel.findOne({ email }).select("+password");

    if (!isUser) {
      res.status(400).send({
        message: "Invalid credentials",
      });

      return;
    }

    const isMatch = await bcryptjs.compare(password, isUser.password);

    if (!isMatch) {
      res.status(400).send({
        message: "Invalid credentials",
      });

      return;
    }

    const token = await jwt.sign({ id: isUser._id }, process.env.JWT_SECRET, {
      algorithm: "HS256",
      expiresIn: "5h",
    });

    res.status(200).send({
      message: "Login successful",
      data: {
        email,
        firstname: isUser.firstname,
        lastname: isUser.lastname,
        token,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Cannot login user at this time",
    });
  }
};

// app.get("/getUsers", )

const fetchUsers = async (req, res) => {
  try {
    const users = await UserModel.find();

    res.status(200).send({
      message: "Users fetched sucessfully",
      data: users,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Cannot fetch users at this time",
    });
  }
};

const getUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await UserModel.findById(id);

    res.status(200).send({
      message: "user fetched successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Cannot fetch this user at this time",
    });
  }
};

module.exports = {
  registerUser,
  fetchUsers,
  loginUser,
  getUser,
};
