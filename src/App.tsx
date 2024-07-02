import Header from './header'
import Maincontent from './pages/maincontents'
import Sidebar from './sidebar'

function App() {
  return (
    <>
      <Header/>
      <div className='flex flex-row'>
        <Sidebar/>
        <Maincontent/>
      </div>

      
    </>

  )
}

export default App
