import pinterestlogo from '../Images/pinterestlogo.png'
import { Home, Compass, Bell, MessageCircleMore, Settings, Plus, LayoutGrid } from 'lucide-react';

export default function SideNavbar() {
  return (
    <>
      <div className='flex flex-col h-full justify-between items-center py-5' >
            <div className='flex flex-col items-center gap-8'>
              <img src={pinterestlogo} alt='pinterestlogo' className='w-12 p-2'/>
              <Home className='w-6 h-8'/>
              <Compass className='w-6 h-8'/>
              <LayoutGrid className='w-6 h-8'/>
              <Plus className='w-6 h-8'/>
              <Bell className='w-6 h-8'/>
              <MessageCircleMore className='w-6 h-8'/>
            </div>
            <Settings className='w-6 h-8'/>
      </div>
    </>
  )
}