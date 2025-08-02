import './App.css'
function handleSubmit(event){
  event.preventDefault()
  console.log("HELLO WORLD")
  console.log(event)
}
function App() {
  return (
    <>
 <form onSubmit={handleSubmit}>
  <input placeholder='enter your name'></input>
<button type='submit'>Submit</button>
 </form>
    </>
  )
}

export default App
