

//  What are JWT?
 
//  JWT stands for JSON Web Token. It is a compact, URL-safe token used for securely transmitting information between parties as a JSON object.

//  JWTs are commonly used for authentication and authorization in web applications.

//  A JWT consists of three parts: Header, Payload, and Signature.

//  The Header typically contains the type of token (JWT) and the signing algorithm.

//  The Payload contains the claims, which are statements about an entity (usually the user) and additional data.

//  The Signature is used to verify that the token has not been altered and is generated using the header, payload, and a secret key.

//  JWTs are often used to authenticate users by including them in HTTP headers, such as the Authorization header.


// Theory behind Access Tokens and Refresh Tokens

// Token :- It is a long string of characters which are having two types 

// 1) With Data 
// 2) Without Data

// There are two main types of tokens used in authentication systems: Access Tokens and Refresh Tokens.

// Access Tokens are short-lived tokens used to access protected resources. They usually contain user information and permissions.

// Refresh Tokens are long-lived tokens used to obtain new access tokens without requiring the user to re-authenticate. They are typically stored securely and used to maintain user sessions.

// As long as user has access token, we can assume user is a authenticated user and they can use our application.

// Access Tokens is usually for 1 Day or a few hours.

// Refresh Tokens can last for several days, weeks, or even months depending on the application's security requirements.

// This access token goes to the client and RefreshToken is saved in database as well.

// Copy of access token is never save in the database, Access Tokens are state-less and only valid for a short period of time.

// Client sends copy of access token to the server and once we check that token on the server then we respond client back with the requested data or action result.

// If the access token is expired, user gets logged out but there is an another mechanism that happened 

// When access token is expired, we send special response, This response can be 401 Unauthorized or timed out

// We design frontend just like that when it receives a 401 Unauthorized response, it can automatically request a new access token using the refresh token without requiring the user to log in again.

// The frontend then uses the new access token to retry the original request, ensuring a seamless user experience without forcing the user to log in again.

// This mechanism allows the application to maintain user sessions securely while minimizing the need for frequent logins, improving both security and user experience.


// Register :-

// During registration, the user provides necessary information such as username, email, full name, and password.

//  Validate the provided user information, such as checking if the email is in the correct format and if the password meets security requirements.

// Check if the email is already registered to prevent duplicate accounts.

// Hash the user's password before storing it in the database to ensure security.

// Saved new user record is not a direct process, we need to generate the access token, refresh token, also temporary token and then we have to send email to the user as well. 

// After verification, we send response back to the request indicating the success or failure of the registration process.



// Custom Validation :-

// Custom validation involves creating specific rules and checks for user input beyond the basic validation provided by the framework or library.

// There are three main steps involved in custom validation:

// 1) Middleware 
// 2) Validation
// 3) Routes

// Middleware exist so we can just calculate all these errors and pass it on so that somebody can actually get all the errors 

// Validation step involves defining the specific rules and checks for the user input, such as required fields, format constraints, and custom logic.

// Routes step involves integrating the middleware and validation logic into the application's routes, ensuring that incoming requests are properly validated before reaching the route handlers.


// Login :- 

// During login, the user provides their credentials, typically email and password.

// Validate the provided credentials to ensure they meet the required format and constraints.

// Check if the user exists in the database based on the provided email.

// Compare the provided password with the stored hashed password to authenticate the user.

// If authentication is successful, send the access token and refresh token in cookies to the client for maintaining the session.

// Express doesn't have cookies access directly by default, so we need to use middleware like `cookie-parser` to handle cookies in requests and responses.

// cookie-parser package is used to parse cookies attached to the client request object, making it easier to access and manipulate (write or read) cookies within Express routes and middleware.



// Auth Middleware :-

// Authentication middleware is used to protect routes that require the user to be logged in.

// It typically checks for the presence of an access token in the request cookies or headers.

// The middleware verifies the token's validity and extracts the user information from it.

// If the token is valid, the middleware allows the request to proceed to the route handler.

// If the token is missing or invalid, the middleware responds with an appropriate error, preventing unauthorized access.