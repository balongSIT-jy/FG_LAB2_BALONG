import './App.css'

function App() {
  const name: string ="Jyra Lhe B. Balong"
  const course: string ="BSIT"
  const enrollment:boolean= true
  const subjects = ["PROGIT2","NETCOM1","DBMWEB1", "APTECH1"]


  return (
    <>
    <h1>{name}</h1>
    <p>{course}</p>
    <p>{enrollment ? "Student is enrolled" : "Student is not enrolled"}</p>
    <ul>
      {subjects.map((subject, index) => (
        <li key={index}>{subject}</li>
      ))}
    </ul>
    </>
  )
}

export default App
