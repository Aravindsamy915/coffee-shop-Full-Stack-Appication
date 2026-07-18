// Catches errors thrown/passed via next(err) in any route and returns
// a consistent JSON shape instead of leaking a stack trace to the client.
function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return res.status(409).json({ message: `That ${field} is already in use.` });
  }

  res.status(err.statusCode || 500).json({
    message: err.message || 'Something went wrong on the server.',
  });
}

module.exports = errorHandler;
