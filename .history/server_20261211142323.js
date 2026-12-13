const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware для парсинга данных HTML-формы (req.body)
app.use(express.urlencoded({ extended: true }));

// Middleware для раздачи статических файлов (CSS) из папки public
app.use(express.static(path.join(__dirname, 'public')));

// GET / — отдаем главную страницу с формой
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// POST /calculate-bmi — принимаем данные, валидируем и считаем BMI
app.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  // Серверная валидация: конечные числа и строго больше 0
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return res.status(400).send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Invalid Input</title>
        <link rel="stylesheet" href="/style.css" />
      </head>
      <body>
        <div class="container">
          <h1>Error</h1>
          <div class="result-box obese">
            Invalid input! Weight and height must be positive numbers greater than 0.
          </div>
          <a href="/" class="back-btn">Try Again</a>
        </div>
      </body>
      </html>
    `);
  }

  // Расчет BMI = weight (kg) / height^2 (m)
  const bmi = weight / (height * height);
  const bmiFormatted = bmi.toFixed(2);

  let category = '';
  let cssClass = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    cssClass = 'underweight';
  } else if (bmi < 25) {
    category = 'Normal weight';
    cssClass = 'normal';
  } else if (bmi < 30) {
    category = 'Overweight';
    cssClass = 'overweight';
  } else {
    category = 'Obese';
    cssClass = 'obese';
  }

  // Возвращаем HTML-страницу с результатом
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>BMI Result</title>
      <link rel="stylesheet" href="/style.css" />
    </head>
    <body>
      <div class="container">
        <h1>Your BMI Result</h1>
        <div class="result-box ${cssClass}">
          <p><strong>BMI:</strong> ${bmiFormatted}</p>
          <p><strong>Category:</strong> ${category}</p>
        </div>
        <a href="/" class="back-btn">Calculate Again</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});