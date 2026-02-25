## Description

This project implements a tally counter REST API using Express.js. The counter state is held in memory and can be read, increased by one, or reset to zero via HTTP endpoints. All events are logged using Winston to the console and two log files.

---

## Technology Stack

- **Runtime:** Node.js
- **Framework:** Express 4.18.2
- **Logging:** Winston 3.11.0
- **Testing:** Mocha, Chai, Supertest

---

## Project Structure

```
.
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── LICENSE
├── rest.http                # Manual API testing
├── logs/                    # Log files (generated at runtime, not in git)
│   ├── error.log            # Error level messages only (npm start)
│   ├── combined.log         # All log levels (npm start)
│   ├── test-error.log       # Error level messages only (npm test)
│   └── test-combined.log    # All log levels (npm test)
├── src/
│   ├── logger.js            # Winston logger configuration
│   ├── main.js              # Express server entry point
│   ├── routes.js            # API route definitions
│   └── counter.js           # Counter logic (read, increase, reset)
└── test/
    ├── logger.test.js       # Unit tests for logger
    ├── counter.test.js      # Unit tests for counter module
    └── routes.test.js       # Integration tests for API endpoints
```

---

## How to Run

### 1. Clone the repository

```
git clone https://github.com/roitonen/logging-task2.git
cd logging-task2
```

### 2. Install dependencies

```
npm install
```

### 3. Start the server

```
npm start
```

Server starts at http://localhost:3000

### 4. Run tests

```
npm test
```

---

## API Documentation

Base URL: `http://localhost:3000`

### GET /counter-read

Returns the current counter value.

**Response:**

```json
{ "count": 0 }
```

### GET /counter-increase

Increases the counter by one and returns the new value.

**Response:**

```json
{ "count": 1 }
```

### GET /counter-reset

Resets the counter to zero.

**Response:**

```json
{ "count": 0 }
```

---

## Manual API Testing

The project includes a `rest.http` file for manual testing with the REST Client extension in VS Code:

```http
### Read counter
GET http://localhost:3000/counter-read

### Increase counter
GET http://localhost:3000/counter-increase

### Reset counter
GET http://localhost:3000/counter-reset
```

---

## Logging

Log format follows the defined syntax:

```
[MAIN] Starting
[MAIN] Stopping
[ENDPOINT] GET '/counter-read'
[COUNTER] read 0
[COUNTER] increase 1
[COUNTER] zeroed 0
```

**Console output (npm start):**

```json
{"level":"info","message":"[MAIN] Starting","timestamp":"..."}
{"level":"info","message":"[ENDPOINT] GET '/counter-read'","timestamp":"..."}
{"level":"info","message":"[COUNTER] read 0","timestamp":"..."}
{"level":"info","message":"[ENDPOINT] GET '/counter-increase'","timestamp":"..."}
{"level":"info","message":"[COUNTER] increase 1","timestamp":"..."}
{"level":"info","message":"[ENDPOINT] GET '/counter-reset'","timestamp":"..."}
{"level":"info","message":"[COUNTER] zeroed 0","timestamp":"..."}
```

**logs/error.log** — error level messages only:

```json
{"level":"error","message":"...","timestamp":"..."}
```

**logs/combined.log** — all log levels:

```json
{"level":"info","message":"[MAIN] Starting","timestamp":"..."}
{"level":"info","message":"[ENDPOINT] GET '/counter-read'","timestamp":"..."}
{"level":"info","message":"[COUNTER] read 0","timestamp":"..."}
```

Log destinations:

- **Console** — enabled during normal server operation
- **logs/error.log** — error level messages only (npm start)
- **logs/combined.log** — all log levels (npm start)
- **logs/test-error.log** — error level messages only (npm test)
- **logs/test-combined.log** — all log levels (npm test)

---

## Tests

The project includes 22 tests across three test files:

**logger.test.js** — verifies logger configuration and file writing:

- Logger instance and methods exist
- Correct log level and transport count
- Messages written to correct log files

**counter.test.js** — unit tests for counter logic:

- Counter starts at 0
- Increases by 1 each time
- Returns correct value after multiple increases
- Reset returns 0

**routes.test.js** — integration tests for API endpoints:

- GET /counter-read returns correct count
- GET /counter-increase increases counter correctly
- GET /counter-reset resets to 0
- Full workflow sequence works correctly

### Test Results

```
Logger configuration
  ✔ should create logger instance
  ✔ should have info method
  ✔ should have warn method
  ✔ should have error method
  ✔ should have correct log level
  ✔ should have correct number of transports

Logger file writing
  ✔ should create error.log file
  ✔ should create combined.log file
  ✔ should write error to error.log
  ✔ should write all levels to combined.log
  ✔ should NOT write info to error.log

Counter unit tests
  ✔ should start at 0
  ✔ should increase by 1
  ✔ should increase multiple times
  ✔ should return new value after increase
  ✔ should return 0 after reset
  ✔ should read without modifying count

Counter API integration tests
  GET /counter-read
    ✔ should return current count of 0
  GET /counter-increase
    ✔ should increase counter by 1
    ✔ should increase counter multiple times
  GET /counter-reset
    ✔ should reset counter to 0
  Combined operations
    ✔ should work correctly in sequence

22 passing (XXXms)
```

---

## License

This project is licensed under the MIT License — see the LICENSE file for details.
