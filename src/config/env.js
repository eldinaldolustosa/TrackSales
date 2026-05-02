const dotenv = require('dotenv');

dotenv.config();

const env = {
  port: Number(process.env.PORT) || 3000,
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017',
  mongodbDatabase: process.env.MONGODB_DATABASE || 'TrackSalesDB',
  mongodbUser: process.env.MONGODB_USER || '',
  mongodbPassword: process.env.MONGODB_PASSWORD || '',
  mongodbAuthSource: process.env.MONGODB_AUTH_SOURCE || 'admin',
  jwtSecret: process.env.JWT_SECRET || 'change_this_secret',
  baseUrl: process.env.BASE_URL || 'http://localhost:3000'
};

module.exports = env;
