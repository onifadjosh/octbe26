const jwt = require("jsonwebtoken");
const verifyAuth = async (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1]
    ? req.headers["authorization"]?.split(" ")[1]
    : req.headers["authorization"]?.split(" ")[0];
  try {
   const user=  await jwt.verify(token, process.env.JWT_SECRET, function (err, decoded) {
      if (err) {
        res.status(401).send({
          message: "User unauthorized!",
        });

        return;
      }

      req.user = decoded;
      console.log(decoded);
      next();
    });
  } catch (error) {
    console.log(error);

    res.status(401).send({
      message: "User unauthorized!",
    });
  }
};

// const makeRequest=async()=>{
//     try {
//         const response = await axios.post("", {

//         },
//     {{
//         headers:{
//             "authorization":"bearer eybhfghjklwertyuioiuytrewertyuioiuytdsdfghjkjhgfdfghjjhgfdfghjhgfdfgh"
//         }
//     }})
//     } catch (error) {

//     }
// }

module.exports=verifyAuth
