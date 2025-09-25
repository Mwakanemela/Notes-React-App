const Note = ({index, note, toggleNoteImportance}) => {
  
  const label = note.important ? "Make note not important" : "Make important" 
  const buttonClick = ()=> {
      console.log("button clicked")
  }
  return (
    <li>
      {index} {note.content}
      <button onClick={toggleNoteImportance}>{label}</button>
    </li>
    
  )
}

export default Note