import mongoose from 'mongoose';
import config from './index.js';

const CONNECTION_URL = `mongodb://${config.db.url}/${config.db.name}`;

// CONNECT WITHOUT OPTIONS
mongoose.connect(CONNECTION_URL);

mongoose.connection.on('connected', () => {
  console.log('Mongo has connected successfully');
});

mongoose.connection.on('reconnected', () => {
  console.log('Mongo has reconnected');
});

mongoose.connection.on('error', error => {
  console.log('Mongo connection error', error);
  mongoose.disconnect();
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongo connection is disconnected');
});
