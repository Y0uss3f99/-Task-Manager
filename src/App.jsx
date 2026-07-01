import { useSelector } from 'react-redux'
import Card from './componants/card/Card'
import { useEffect } from 'react'

function App() {
  const tasks =useSelector(state =>state.tasks)
  useEffect(()=>{
    localStorage.setItem("tasks",JSON.stringify(tasks));
  },[tasks]);
  return (
    <>
      <Card />
   </>
  )
}

export default App