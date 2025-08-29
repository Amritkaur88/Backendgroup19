    const express = require('express');
    const app = express();
    const port = 4000; // You can choose any available port

    // Define a route for GET requests to the root URL (/)
    app.get('/', (req, res) => {
      res.send('Hello World!');
    });

    // Start the server and listen on the specified port
    app.listen(port, () => {
      console.log(`Express Hello World app listening at http://localhost:${port}`);
    });