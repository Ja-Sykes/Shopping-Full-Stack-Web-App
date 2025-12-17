const express = require('express');
const path = require('path');
const app = express();

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Routes
const landingRoutes = require('./routes/landing');
const shopRoutes = require('./routes/index'); // shop page

app.use('/', landingRoutes);      // renders landing.ejs
app.use('/shop', shopRoutes);     // renders index.ejs at /shop

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
