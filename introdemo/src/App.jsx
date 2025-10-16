import { useState, useEffect } from 'react'
import axios from 'axios'
import DisplayNote from "./components/Display"
import Form from './components/Form'
import noteService from "./services/notes"
import Notification from "./components/Notification"
import Footer from './components/Footer'

const App = () => {

  //a state that gets initialized with the initial notes array passed in the props
  const [notes, setNotes] = useState([])
  const [errorMessage, setErrorMessage] = useState()
   // App Functions

   //get data from json-server
 useEffect(() => {
  noteService
    .getAll()
    .then(initalNotes => {
      setNotes(initalNotes)
    })
  }, [])
 

  //add data to json-server
  const addNote = (newNote) => {
    noteService
    .create(newNote)
    .then(returnedNote => {
      console.log(returnedNote)
      setNotes(notes.concat(returnedNote))
    })
    //re-render notes/update app component state
    // setNotes([...notes, newNote]);
    //OR
    // setNotes(notes.concat(response.data))
  };
  
  
  const updateNoteImportance = (id) => {
    const note = notes.find(note => note.id === id)
    console.log(id)
    // we create a new object that is an exact copy of the old note, apart from the important property that has the value flipped
    const changedNote = {...note, important: !note.important}

    noteService.update(id, changedNote)
    .then(returnedNote => {
      setNotes(notes.map(note => note.id === id ? returnedNote: note))
    })
    .catch(error => {
      // alert(`${note.content} not found`)
      setErrorMessage(
          `Note '${note.content}' was already removed from server`
        )
        setTimeout(() => {
          setErrorMessage(null)
        }, 5000)
      setNotes(notes.filter(n => n.id !== id))
    })
  }
  
  const deleteNoteById = (id) => {
    noteService.deleteNote(id)
    .then(responseData => {
      console.log("Note deleted")
      setNotes(notes.filter(n => n.id !== id))
    })
  }
  return(
    <div>
        <h1>Notes</h1>
        <Notification message={errorMessage} />
        <DisplayNote
          updateNoteImportance={updateNoteImportance} 
          notes={notes} 
          deleteNoteById={deleteNoteById}
        />
        <h2>Create new note</h2>
        <Form addNote={addNote} notes={notes} />
        <Footer />
    </div>
  )
}

export default App

// I added this chapter to the material after the model answer for the next question exploded completely (due to props being of the wrong type), and I had to debug it using console.log

// I progress with small steps

// I will write lots of console.log statements to make sure I understand how the code behaves and to help pinpoint problems