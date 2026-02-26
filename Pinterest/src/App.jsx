import SideNavbar from './components/SideNavbar'
import TopNavbar from './components/TopNavbar'
import MainContent from './components/MainContent'

function App() {

  return (
    <div className='grid grid-cols-[80px_1fr] h-screen divide-x divide-gray-400' >
      <SideNavbar />
      <div className='flex flex-col overflow-hidden'>
        <TopNavbar />
        <div className='overflow-y-auto'>
       <MainContent />
        </div>
      </div>
    </div>
  )
}

export default App
