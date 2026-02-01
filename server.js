const express = require('express');
const cors = require('cors');
const app = express();


app.use(cors({
  origin: 'http://localhost:3000', 
  credentials: true
}));

app.use(express.json());


app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
