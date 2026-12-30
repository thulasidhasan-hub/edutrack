function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON' });
  }
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(400).json({ message: 'Already exists' });
  }
  if (err.expose) {
    return res.status(err.status).json({ message: err.message });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong' });
}

module.exports = errorHandler;
