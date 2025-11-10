const express = require ('express')
const app = express();
const PORT = 7272;
let data = {
    name : 'arnav'
    }
app.get('/', (req, res) => {
   
    res.send('home page')
})

app.get('/dashboard', (req,res) => {
    
    res.send('dashboard page ')
    

})
app.get('/api/data', (req,res) =>{
    res.send(data)
})
app.listen(PORT, () => {console.log(`Server has started on : ${PORT}`)})