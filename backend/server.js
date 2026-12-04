//import express, cors and mongoose
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'

//import routes handling
import authRoutes from './routes/auth.js'

//initialize express. create the server app
const app =express()

//make the server use cors and express , middleware.
app.use(cors())
app.use(express.json())
//make the server use our routes
app.use('/api/auth', authRoutes)

//routes
app.get("/api/health", (req, res) => {
    res.json({ok: true})
})

//mongoose is a js library living inside express(our server) that lets js talk to
//  your mongodb. Explanation:

/* Your Express server (backend)  ──[Mongoose]──►  MongoDB service (database)
   running on port 5000                             running on port 27017 */

//connect mongoose and hadnle errors
try {
  await mongoose.connect('mongodb://127.0.0.1:27017/littlepaws'); //wait for mongoose to connect
  //starts listening for requests
  app.listen(5000, () => console.log('Server running on port 5000')) //backend runs on 5000
} 
catch (error) { //if not print error
  console.log(error.message)
}

/*
this are the same:

app.listen(5000, () => console.log('Server running on port 5000')) --- function written inline

app.listen(5000, runningServer)  --- function defined separately
function runningServer(){
    console.log('Server running on port 5000')
}

you cant call the function on the second parameter of listen, otherwise it will first print before listens start.
*/

