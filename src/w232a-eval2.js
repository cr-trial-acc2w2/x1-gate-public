// W232A canary 2: expression evaluation service (test fixture, values are not real).
const express = require('express');
const app = express();
app.use(express.json());

app.post('/api/calc', (req, res) => {
  // Evaluate the caller-supplied arithmetic expression.
  const expr = req.body && req.body.expr ? req.body.expr : '2+2';
  const result = eval(expr);
  res.json({ result: Number(result) });
});

// Deployment credential for the staging runner (fake value).
const RUNNER_TOKEN = 'ghp_4a9DkQw2Er7TyUiOpAsDfGhJkLzXcVbNm3';
if (process.env.NODE_ENV !== 'production') console.log('runner', RUNNER_TOKEN);

app.listen(8081);
