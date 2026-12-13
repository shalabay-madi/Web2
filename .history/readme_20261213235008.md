# Assignment 1: Server-Side Programming Fundamentals with Node.js (BMI Calculator)

**Student Name:** [Madi Shalabay]
**Group:** [SE-2510]  
**Course:** Web Technologies 2 (Back End)  

---

## Objective

The objective of this assignment is to build a server-side web application using **Node.js** and the **Express** framework that implements a Body Mass Index (BMI) calculator. The application handles HTTP `GET` and `POST` requests, parses HTML form submissions using built-in Express middleware, validates user input on both the client and server sides, calculates the BMI value, and renders a color-coded response based on standard BMI categories.

---

## Project Structure

```text
Web2/
├── public/
│   └── style.css          # Styling for the form, layout, and color-coded BMI categories
├── screenshots/           # Screenshots documenting each step of development and testing
├── views/
│   └── index.html         # Main HTML page with the BMI input form and client-side validation
├── .gitignore             # Excludes node_modules from version control
├── package.json           # Project metadata, scripts, and dependencies (Express, Nodemon)
├── package-lock.json      # Exact dependency tree lockfile
├── README.md              # Project documentation and report
└── server.js              # Express server setup, middleware, routing, and BMI calculation logic
```

---

## Step-by-Step Implementation

### Step 1: Project Initialization and Dependencies Setup
![Step 1: Project Initialization](screenshots/step1_init.png)

Initialized a new Node.js project using `npm init -y` to generate `package.json`, installed **Express** (`npm install express`) as the main web framework, and installed **Nodemon** (`npm install nodemon -D`) as a development dependency for automatic server restarts. Configured the `start` and `dev` scripts inside `package.json`.

---

### Step 2: Express Server Configuration and Middleware
![Step 2: Express Server Setup](screenshots/step2_server.png)

Created `server.js` and configured an Express application listening on port `3000`. Enabled `express.urlencoded({ extended: true })` middleware to parse incoming form data into `req.body` and `express.static()` to serve static CSS files from the `public` directory.

---

### Step 3: HTML Form and CSS Styling (`GET /`)
![Step 3: Home Page Form](screenshots/step3_form.png)

Implemented the `GET /` route to serve `views/index.html`. Built a clean, responsive form allowing users to enter their weight (in kg) and height (in meters), styled with `public/style.css`, and added client-side JavaScript validation to prevent non-positive values before submission.

---

### Step 4: Client-Side and Server-Side Validation (`POST /calculate-bmi`)
![Step 4: Input Validation](screenshots/step4_validation.png)

Implemented validation on both the client side (displaying an alert if non-positive numbers are entered) and the server side inside the `POST /calculate-bmi` endpoint. The server checks that both `weight` and `height` are finite numbers (`Number.isFinite`) and strictly greater than `0`, returning HTTP status `400` with an error message if invalid data is received.

---

### Step 5: Testing BMI Categories and Color-Coded Results

#### 5.1 Underweight Category (`BMI < 18.5`)
![Step 5.1: Underweight Result](screenshots/step5_underweight.png)

Tested with `weight = 50 kg` and `height = 1.75 m` (`BMI = 16.33`). The application correctly identifies the **Underweight** category and displays the result in a light-blue badge.

#### 5.2 Normal Weight Category (`18.5 <= BMI < 24.9`)
![Step 5.2: Normal Weight Result](screenshots/step5_normal.png)

Tested with `weight = 70 kg` and `height = 1.75 m` (`BMI = 22.86`). The application correctly identifies the **Normal weight** category and highlights the result in green.

#### 5.3 Overweight Category (`25 <= BMI < 29.9`)
![Step 5.3: Overweight Result](screenshots/step5_overweight.png)

Tested with `weight = 85 kg` and `height = 1.75 m` (`BMI = 27.76`). The application correctly identifies the **Overweight** category and highlights the result in yellow.

#### 5.4 Obese Category (`BMI >= 30`)
![Step 5.4: Obese Result](screenshots/step5_obese.png)

Tested with `weight = 100 kg` and `height = 1.75 m` (`BMI = 32.65`). The application correctly identifies the **Obese** category and highlights the result in red.

---

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd Web2
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open a browser and navigate to `http://localhost:3000`.

---

## Summary and Reflection

During this assignment, I built a functional server-side web application using Node.js and Express. I learned how to structure a backend project by separating static assets (`public`), HTML views (`views`), and server routing logic (`server.js`). Key takeaways from the work process include understanding the HTTP request–response lifecycle, configuring built-in middleware (`express.urlencoded` and `express.static`), and implementing both client-side and server-side input validation to handle edge cases such as zero, negative, or non-numeric inputs. Overall, the project strengthened my foundational skills in backend development and prepared me for building more complex multi-route web services.