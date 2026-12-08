import express,{json} from 'express';
import route from './Routes/userRoute.js'
import eventRouter from './Routes/eventHandling.js';

const app = express();
app.use(json())
app.use('/',route)
app.use('/events',eventRouter)

app.listen(8000,()=>{
    console.log("Listening to port 8000");
    
})