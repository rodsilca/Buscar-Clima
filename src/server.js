import express from 'express'
import axios from 'axios'
import dotenv from 'dotenv'
import path,{ dirname } from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
const app = express();
const PORT = 3333;
const apiKey = process.env.API_KEY;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.use(express.urlencoded({ extended: true}));

app.get("/", (request, response) =>{
    response.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get("/clima", async(request, response) =>{
    const cidade = request.query.cidade;
    const key = apiKey;
    const url = `http://api.weatherapi.com/v1/current.json?key=${key}&q=${cidade}&lang=pt`;

    try{
        const responseApi = await axios.get(url);
        const data = responseApi.data;

        console.log(data);
        
        response.status(200).json(data);
    }catch(error){
        response.status(500).json({error: "Erro ao buscar o climaa"});
    }
});

app.listen(PORT, ()=>{
    console.log("Server has started on port: "+ PORT);
});