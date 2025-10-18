const Note = ({index, note, toggleNoteImportance, deleteNote}) => {
  
  const label = note.important ? "Make note not important" : "Make important" 
  return (
    <li className='note'>
      {index} {note.content}
      <button onClick={toggleNoteImportance}>{label}</button>
      <button onClick={deleteNote}>Delete</button>
    </li>
    
  )
}

export default Note