// Some tests parse dates without timezone, Carbone considers them in Europe/Paris
// and they rely on the system timezone being Europe/Paris as well.
process.env.TZ = 'Europe/Paris';

module.exports = {};
