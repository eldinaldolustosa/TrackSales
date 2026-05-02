const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const errorMiddleware = require('./middlewares/error.middleware');
const { setupSwagger } = require('./config/swagger');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', routes);
setupSwagger(app);

app.use(errorMiddleware);

module.exports = app;
