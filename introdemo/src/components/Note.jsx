const Note = ({index, note, toggleNoteImportance}) => {
  
  const label = note.important ? "Make note not important" : "Make important" 
 console.log(note.id)
  return (
    <li>
      {index} {note.content}
      <button onClick={toggleNoteImportance}>{label}</button>
    </li>
    
  )
}

export default Note