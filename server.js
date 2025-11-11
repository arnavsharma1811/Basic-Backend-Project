const express = require ('express')
const app = express();
const PORT = 7272;
let data = ['arnav']

//Middleware
    app.use(express.json())


app.get('/', (req, res) => {
   
    res.send(`
        <body  style = "background:black; 
        color: green;" >
        <p> <h1>DATA:</h1> ${JSON.stringify(data)}</p>
        </body>
        `)
})

app.get('/dashboard', (req,res) => {
    
    res.send('dashboard page ')
    

})
app.get('/api/data', (req,res) =>{
    res.send(data)
})
app.post('/api/data', (req, res)=>{
const newEntry = req.body
console.log(newEntry)
data.push(newEntry.name)
res.sendStatus(201)
})


app.delete('/api/data', (req, res)=>{
    data.pop()
    console.log('We deleted the element off the end of the array ')
    res.sendStatus(203)
})
app.listen(PORT, () => {console.log(`Server has started on : ${PORT}`)})