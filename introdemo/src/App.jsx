import Note from "./components/Note"
const App = (props) => {

  const {notes} = props

  return(
    <div>
        <h1>Notes</h1>
        <ul>
          {notes.map((note, index) => 
            // <li key={index}> {note.content}</li>
            <Note key={note.id} index={index} note={note} />
          )}
        </ul>
    </div>
  )
}

export default App

// I added this chapter to the material after the model answer for the next question exploded completely (due to props being of the wrong type), and I had to debug it using console.log

// I progress with small steps

// I will write lots of console.log statements to make sure I understand how the code behaves and to help pinpoint problems