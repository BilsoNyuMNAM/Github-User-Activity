
const express = require('express')

const cors = require('cors')
const app = express()
const port = 3000

app.use(cors({ //i need to study here 
  origin: 'http://localhost:5173',
  credentials: true
}))
app.get('/username', (req,res)=>{
    const info= [] //[{}, {}, {}]
    const user = req.query.username
    fetch(`https://api.github.com/users/${user}/events`)
    .then(response=>response.json())  
    .then((result)=>{
        //filter out 
        //1.watch event 2. createEvent 3.Push event 4. Fork Event 5. and other events 
        //take out the url on which the event was made 
        result.forEach(element => {
            console.log("it reached here ")
            const extraction = {
                event: element.type,
                url: element.repo.url
            }
            info.push(extraction)

        });
        if(info.length == 0){
            info.push("false")
            res.send({
                result: info
            })
        }
        else{
            res.send({
            result: info

        })
        }
        
    })
})


app.listen(port)






