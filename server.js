const express = require('express');
const app = express();
const path = require('path');

app.use(express.static('public'));

// redirection vers index
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/pages/index.html'));
});

app.listen(3000, () => {
    console.log('Serveur lancé sur http://localhost:3000');
});