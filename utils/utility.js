const fs = require("fs");
const path = require("path");
const log4js = require("log4js");
const dotenv = require('dotenv');


class Utility {
  


  // Method to process database query results
  executed = (obj) => {
  try {
    // PostgreSQL returns rows (not recordsets)
    const firstRow = obj.rows[0];
    // console.log("obj  ->>",obj)
 
    const o = {

      issuccessful: true,
       message: firstRow?.message || "Success"
      // issuccessful: String(firstRow?.o_message).toLowerCase() === 'true',
      // // message: firstRow?.message_result || "Success"
      // message: firstRow?.o_status  || "Success"
    };

      if (firstRow.message == 'False') {
      o.issuccessful = false;
    }

 
 
    return o;
  } catch (error) {
    console.log("⚠️ executed() error:", error);
    return {
      issuccessful: false,
      message: "An error occurred while executing the query"
    };
  }
};


executedPg = (obj) => {
  try {
    // PostgreSQL returns rows (not recordsets)
    const firstRow = obj.rows[0];
    // console.log("obj  ->>",obj)
 
    const o = {

      issuccessful: true,
       message: firstRow?.message || firstRow?.o_message || 'Success'
      // issuccessful: String(firstRow?.o_message).toLowerCase() === 'true',
      // // message: firstRow?.message_result || "Success"
      // message: firstRow?.o_status  || "Success"
    };

      if (firstRow.success == 'False') {
      o.issuccessful = false;
    }

    if(firstRow.o_status == 'False' || firstRow.o_status == false || firstRow.status == false){
      o.issuccessful = false;
    }

 
 
    return o;
  } catch (error) {
    console.log("⚠️ executed() error:", error);
    return {
      issuccessful: false,
      message: "An error occurred while executing the query"
    };
  }
};









  

  authenticateToken = async (req, res, next) => {
    try {
      // Extract token from Authorization header
      const authHeader = req.headers['authorization'];
      const token = authHeader && authHeader.split(' ')[1];

      // Return 401 if no token is present
      if (!token) {
       return this.response.init(res, false, "Unauthorized-access", {
          error: "Unauthorized-access",
          message: "Token is missing"
        }, 401);
      }
      // Verify the token asynchronously
      let user;
      try {
        user = await this.jwt.verify(token, this.secretAccessKey); // Token verification
      } catch (err) {
        return this.response.init(res, false, "Unauthorized-access", {
          error: "Unauthorized-access",
          message: "Invalid token"
        }, 401);
      }
      const email = user.email;

      // Ensure SQL connection is initialized
      if (!this.sql) {
        throw new Error("SQL connection is not initialized");
      }
      // Query to check session for the given token
      const checkSessionQuery = `SELECT * FROM dbo.UserSession WHERE EmailID = '${email}' AND Session_Token = '${token}'`;
      // Execute the query using async/await
      const sessionResult = await this.sql.query(checkSessionQuery);
      // Check if the session exists, if not, return 401
      if (sessionResult.rows.length === 0) {
        return this.response.init(res, false, "Unauthorized-access", {
          error: "Unauthorized-access",
          message: "Session expired or invalid"
        }, 401);
      }
      req.email = email;    // Assign the email from the token to the request object
      // Proceed to the next middleware if token and session are valid
      return next();

    } catch (err) {
      // Handle unexpected errors
      console.error("Authentication Error:", err);
      return this.response.init(res, false, "Internal server error", {
            error: "Internal server error",
          message: "An unexpected error occurred"
      }, 500);
    }
  };

}