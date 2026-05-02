const mongoose = require('mongoose');
const env = require('./env');

const buildMongoUri = () => {
  if (!env.mongodbUser || !env.mongodbPassword) {
    return env.mongodbUri;
  }

  const parsedUri = new URL(env.mongodbUri);
  parsedUri.username = encodeURIComponent(env.mongodbUser);
  parsedUri.password = encodeURIComponent(env.mongodbPassword);

  return parsedUri.toString();
};

const connectDatabase = async () => {
  const mongoUri = buildMongoUri();

  await mongoose.connect(mongoUri, {
    dbName: env.mongodbDatabase,
    authSource: env.mongodbAuthSource
  });

  // Creates the target database/collection if they do not exist yet.
  await mongoose.connection.createCollection('users').catch((error) => {
    if (error.codeName !== 'NamespaceExists') {
      throw error;
    }
  });

  console.log(`MongoDB connected successfully (database: ${env.mongodbDatabase})`);
};

module.exports = { connectDatabase };
