import Note from "./Note";
import { useState } from "react";
import axios from "axios";

const DisplayNote = ({notes, updateNoteImportance}) => {

  const [showAll, setShowAll] = useState(true)
  const notesToShow = showAll
    ? notes
    : notes.filter(note => note.important)

  const toggleNoteImportance = (id) => {
    updateNoteImportance(id)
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
             />
          )}
        </ul>
      </div>
        
    )
}

export default DisplayNote