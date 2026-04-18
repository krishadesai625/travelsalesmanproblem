const express = require('express');
const bodyParser = require('body-parser');
const tspRoutes = require('./routes/tspRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static('public'));

app.use('/api/tsp', tspRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});