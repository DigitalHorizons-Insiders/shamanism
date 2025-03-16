// import winston from "winston";
// import { createLogger, format } from "winston";
// import DailyRotateFile from "winston-daily-rotate-file";

// // Create Winston Logger
// export const logger = createLogger({
//   level: "info",
//   format: format.combine(
//     format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
//     format.printf(
//       ({ timestamp, level, message }) =>
//         `${timestamp} [${level.toUpperCase()}]: ${message}`
//     )
//   ),
//   transports: [
//     new DailyRotateFile({
//       filename: "logs/access-%DATE%.log",
//       datePattern: "YYYY-ww",
//       maxSize: "20m",
//       maxFiles: "4w",
//     }),
//     new winston.transports.Console({
//       format: winston.format.combine(
//         winston.format.colorize(),
//         winston.format.simple()
//       ),
//     }),
//   ],
// });

// // Middleware to log incoming requests and responses
// export const loggerMiddleware = (req, res, next) => {
//   const start = Date.now();
//   console.log(`Incoming ${req.method} request to: ${req.url} from ${req.ip}`);

//   // Log application lifecycle events
//   res.on("finish", () => {
//     const duration = Date.now() - start;
//     const statusCode = res.statusCode;
//     console.log(
//       `Completed ${req.method} request to ${req.url} with status ${statusCode} in ${duration}ms`
//     );

//     // Log responses
//     if (statusCode >= 400) {
//       logger.warn(
//         `Warning: ${req.method} request to ${req.url} resulted in error with status ${statusCode}`
//       );
//     } else if (statusCode >= 500) {
//       console.error(
//         `Error: ${req.method} request to ${req.url} resulted in internal server error with status ${statusCode}`
//       );
//     } else {
//       console.log(`Response status for ${req.url}: ${statusCode}`);
//     }
//   });

//   next();
// };

// // Middleware for logging database activity
// export const dbLogger = (action, details) => {
//   console.log(`Database Action: ${action} - ${details}`);
// };

// // Middleware for authentication and authorization logs
// export const authLogger = (action, user, details) => {
//   console.log(
//     `Authentication/Authorization: ${action} by user ${user} - ${details}`
//   );
// };

// // Middleware for error logging (including auth-related errors)
// export const errorLoggerMiddleware = (err, req, res, next) => {
//   console.error(
//     `Error in ${req.method} request to ${req.url}: ${err.message}\nStack Trace: ${err.stack}`
//   );
//   res.status(500).send("An unexpected error occurred.");
// };

// // Logging application lifecycle events (server start, shutdown, etc.)
// export const appLifecycleLogger = (event) => {
//   console.log(`Application Lifecycle Event: ${event}`);
// };

// export default loggerMiddleware;
