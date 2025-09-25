import { useState, useEffect } from 'react'
import axios from 'axios'
import DisplayNote from "./components/Display"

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
    console.log('render', notes.length, 'notes')
    
  // App Function
  const addNote = (event) => {
    event.preventDefault()

    const notesObject = {
      content: newNote,
      important: Math.random() < 0.5, //50% chance
      id: String(notes.length + 1)
    }

    setNotes(notes.concat(notesObject))
    setNewNote("")
  }

  // This is because no default action occurs on an input change, unlike a form submission.
  const handleNoteChange = (event) => {
    // console.log(event.target.value)
    setNewNote(event.target.value)
  }

  
  return(
    <div>
        <h1>Notes</h1>
        <DisplayNote notes={notes} />
        <form onSubmit={addNote}>
          <input onChange={handleNoteChange} value={newNote} type="text" placeholder="enter notes"/>
          <button type="submit">Save</button>
        </form>
    </div>
  )
}

export default App

// I added this chapter to the material after the model answer for the next question exploded completely (due to props being of the wrong type), and I had to debug it using console.log

// I progress with small steps

// I will write lots of console.log statements to make sure I understand how the code behaves and to help pinpoint problems