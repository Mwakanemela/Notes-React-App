import { useState } from "react"

const Form = ({addNote, notes}) => {
    const [newNote, setNewNote] = useState('')

    const addNewNote = (event) => {
        event.preventDefault()

        if(newNote !== "") {
            const newNoteOject = {
                content: newNote,
                important: Math.random() < 0.5, //50% chance
                // id: String(notes.length + 1)
            }
            
            const noteExists = notes.some(note => note.content === newNote);
    
            if (noteExists) {
                alert(`${newNote} already exists`);
            } else {
                addNote(newNoteOject)
                setNewNote("")
            }
            
        }else {
            alert("Every note deserves content")
        }
        
    }

    // This is because no default action occurs on an input change, unlike a form submission.
    const handleNoteChange = (event) => {
        // console.log(event.target.value)
        setNewNote(event.target.value)
    }
    return(
        <form onSubmit={addNewNote}>
          <input onChange={handleNoteChange} value={newNote} type="text" placeholder="enter notes"/>
          <button type="submit">Save</button>
        </form>
    )
}

export default Form