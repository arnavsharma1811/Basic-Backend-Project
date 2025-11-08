const express = require ('express')
const app = express();
const PORT = 7272;

app.listen(PORT, () => {console.log(`Server has started on : ${PORT}`)})