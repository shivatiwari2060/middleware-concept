const cors = require("cors");

const configureCors = () => {
  return cors({
    // origin -> this will tell that which origins you want user can access your API
    origin: (origin, callback) => {
      const allowedOrigins = [
        "http://localhost:3000", // Local development domain
        "https://yourcustomdomain.com", // Production domain
      ];
      if (!origin || allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true); // giving permission to the req can be allowed
      } else {
        callback(new Error("Not allowed by CORS")); // if the origin is not allowed, throw an error
      }
    },
    methods: ["GET", "post", "PUT", "DELETE", "PATCH"], // allowed methods
    allowedHeaders: ["Content-Type", "Authorization", "Accept-Version"],
    exposedHeaders: ["X-Total-Count", "Content-Range"],
    credentials: true, // if you want to allow cookies to be sent with the request
    preflightContinue: false, // if you want to pass the preflight request to the next handler
    maxAge: 600, // how long the results of a preflight request can be cached
    optionsSuccessStatus: 204, // some legacy browsers (IE11, various SmartTVs) choke on 204
  });
};

module.exports = { configureCors };
