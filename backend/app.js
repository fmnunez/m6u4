const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
app.use(cors());
app.use(express.json());
const apiRouter = require('./routes/api');
app.use('/api', apiRouter);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
 console.log(`Servidor M6U4 corriendo en puerto ${PORT}`);
});
