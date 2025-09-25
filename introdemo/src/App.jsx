import { useState, useEffect } from 'react'
import axios from 'axios'
import DisplayNote from "./components/Display"
import Form from './components/Form'

const App = () => {

  //a state that gets initialized with the initial notes array passed in the props
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState("")
  const [showAll, setShowAll] = useState(true)


 useEffect(() => {
  console.log('effect')
  axios
    .get('http://localhost:3001/notes')
    .then(response => {
      console.log('promise fulfilled')
      setNotes(response.data)
    })
}, [])
  // App Function
  // const addNote = (event) => {
  //   event.preventDefault()

  //   const notesObject = {
  //     content: newNote,
  //     important: Math.random() < 0.5, //50% chance
  //     id: String(notes.length + 1)
  //   }

  //   setNotes(notes.concat(notesObject))
  //   setNewNote("")
  // }

  const addNote = (newNote) => {
    axios
    .post('http://localhost:3001/notes', newNote)
    .then(response => {
      console.log(response)
    })
    //re-render notes/update app component state
    setNotes([...notes, newNote]);
    //OR
    // setNotes(notes.concat(response.data))
  };
  

  
  return(
    <div>
        <h1>Notes</h1>
        <DisplayNote notes={notes} />
        <Form addNote={addNote} notes={notes} />
    </div>
  )
}

export default App

// I added this chapter to the material after the model answer for the next question exploded completely (due to props being of the wrong type), and I had to debug it using console.log

// I progress with small steps

// I will write lots of console.log statements to make sure I understand how the code behaves and to help pinpoint problems