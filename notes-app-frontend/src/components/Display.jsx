import Note from "./Note";
import { useState } from "react";
import axios from "axios";

const DisplayNote = ({notes, updateNoteImportance, deleteNoteById}) => {

  const [showAll, setShowAll] = useState(true)
  // do not render anything if notes is still null
  if (!notes) { 
    return null 
  }
  const notesToShow = showAll
    ? notes
    : notes.filter(note => note.important)

  const toggleNoteImportance = (id) => {
    updateNoteImportance(id)
  }
  const deleteNote = (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this note?');
    if (!confirmed) return;
    deleteNoteById(id)
  }
    return(
      <div>
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? 'important' : 'all'}
        </button>

        <ul>
          {notesToShow.map((note, index) => 
            <Note 
             key={note.id} index={index} note={note} 
             toggleNoteImportance={() => toggleNoteImportance(note.id)}
             deleteNote={() => deleteNote(note.id)}
             />
          )}
        </ul>
      </div>
        
    )
}

export default DisplayNote