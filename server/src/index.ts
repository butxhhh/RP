
import express from 'express';
const app = express();
app.get('/', (_,res)=>res.send('Timmons City RP Server'));
app.listen(3000);
