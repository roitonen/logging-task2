const {createLogger, transports, format} = require('winston');

const env = process.env.NODE_ENV;

let errorLog, combinedLog;

if (env === 'test') {
  errorLog = 'logs/test-error.log';
  combinedLog = 'logs/test-combined.log';
} else {
  errorLog = 'logs/error.log';
  combinedLog = 'logs/combined.log';
}


const transportsList = [
  new transports.File({filename: errorLog, level: 'error', options: {flags: 'w'}}),
  new transports.File({filename: combinedLog, options: {flags: 'w'}})
];

if (env !== 'test') {
  transportsList.unshift(new transports.Console());
}

const logger = createLogger({
  level: 'info',
  format: format.combine(
    format.timestamp(),
    format.json()
  ),
  transports: transportsList
});

module.exports = logger;