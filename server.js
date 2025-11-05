const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello MEAN Stack!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

export const enviornment = {
production: false,
apiUrl: 'http://localhost:3000',
};

