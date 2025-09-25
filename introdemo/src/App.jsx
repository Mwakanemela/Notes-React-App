import { useState, useEffect } from 'react'
import axios from 'axios'
import DisplayNote from "./components/Display"
import Form from './components/Form'

const App = () => {

  //a state that gets initialized with the initial notes array passed in the props
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState("")
  const [showAll, setShowAll] = useState(true)

   // App Functions

   //get data from json-server
 useEffect(() => {
  axios
    .get('http://localhost:3001/notes')
    .then(response => {
      setNotes(response.data)
    })
  }, [])
 

  //add data to json-server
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
  
  
  const updateNoteImportance = (id) => {
    const url = `http://localhost:3001/notes/${id}`
    const note = notes.find(note => note.id === id)

    // we create a new object that is an exact copy of the old note, apart from the important property that has the value flipped
    const changedNote = {...note, important: !note.important}

    axios.put(url, changedNote)
    .then(response => {
      setNotes(notes.map(note => note.id === id ? response.data: note))
    })
  }
  
  return(
    <div>
        <h1>Notes</h1>
        <DisplayNote
          updateNoteImportance={updateNoteImportance} 
          notes={notes} 
        />
        <h2>Create new note</h2>
        <Form addNote={addNote} notes={notes} />
    </div>
  )
}

export default App

// I added this chapter to the material after the model answer for the next question exploded completely (due to props being of the wrong type), and I had to debug it using console.log

// I progress with small steps

// I will write lots of console.log statements to make sure I understand how the code behaves and to help pinpoint problems