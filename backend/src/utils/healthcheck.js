fetch('http://127.0.0.1:5000/')
    .then(r => process.exit(r.ok ? 0 : 1))
    .catch(() => process.exit(1))