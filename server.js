import express from 'express'
import { validate } from './middlewares/analyzer.middleware.js'
import { getUserData, getUserRepo } from './controllers/analyzer.controller.js'

const app = express()
const PORT = 3000


app.get('/github/:name', validate, getUserData)
app.get('/github/:name/repos', validate, getUserRepo)


app.listen(PORT, () => {
    console.log(`Server is running on:`, PORT);
})