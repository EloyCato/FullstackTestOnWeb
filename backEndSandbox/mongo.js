//You are most likely not using this file anymore, any changes overhere won't affect the backend
//If changes to this file are not affecting the backend behaviour go make the same changes on the /models/note.js
const mongoose = require('mongoose')

require('dotenv').config()

mongoose.set('strictQuery',false)

const url = process.env.MONGODB_URI

mongoose.connect(url, { family: 4 })
  .then(result => {
    console.log('connected to MongoDB')
  })
  .catch(error => {
    console.log('error connecting to MongoDB:', error.message)
  })

const noteSchema = new mongoose.Schema({
  content:String,
  important: Boolean
})

noteSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

module.exports = mongoose.model('Note', noteSchema)

const Note = mongoose.model('Note', noteSchema)

const note = new Note({
  content: 'In Warframe eximus units are very strong',
  important: false,
})

note.save().then(result => {
  console.log('note saved!')
  mongoose.connection.close()
})