const log = {
  info: (msg, data) => {
    const timestamp = new Date().toISOString();
    if (data) console.log(`[${timestamp}] INFO: ${msg}`, data);
    else console.log(`[${timestamp}] INFO: ${msg}`);
  },
  error: (msg, data) => {
    const timestamp = new Date().toISOString();
    if (data) console.error(`[${timestamp}] ERROR: ${msg}`, data);
    else console.error(`[${timestamp}] ERROR: ${msg}`);
  },
};

module.exports = log;
