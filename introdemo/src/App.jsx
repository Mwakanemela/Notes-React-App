const Hello = (props) => {
  console.log(props)
  return (
    <div>
      <p>Hello {props.name}, you are {props.age} years old</p>
    </div>
  )
}
const App = () => {

  const now = new Date()
  const name = "Mwakanemela"
  const age = 23

  return(
    <div>
      <h1>Greetings</h1>
      <Hello name="Mwaka" age="2025"/>
      <Hello name={name} age={age}/>
    </div>
  )
}

export default App
