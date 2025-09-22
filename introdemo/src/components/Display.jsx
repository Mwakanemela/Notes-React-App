import Note from "./Note";
import { useState } from "react";
const DisplayNote = ({notes}) => {

  const [showAll, setShowAll] = useState(true)
  const notesToShow = showAll
    ? notes
    : notes.filter(note => note.important)
    return(
      <div>
        <button onClick={() => setShowAll(!showAll)}>
          show {showAll ? 'important' : 'all'}
        </button>

        <ul>
          {notesToShow.map((note, index) => 
            <Note key={note.id} index={index} note={note} />
          )}
        </ul>
      </div>
        
    )
}

export default DisplayNote