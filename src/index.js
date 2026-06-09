import express from 'express'

const app = express();

const PORT = 3000

app.get('/home', (req, res) => {
    // req - req contains all the details about the incoming requests. http req headers, req payload, url, req body  
    // res - res contains what the response should look like, response code, response body, response body 
    console.log("New request received")
    res.send("Hello world")
})

app.listen(PORT, () => {
    // this callback will be executed when the server is running an listening for requests on port 3000
    console.log(`Server is running port ${3000}`)
})