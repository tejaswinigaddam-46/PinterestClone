import { SearchIcon, MicIcon, ChevronDown } from "lucide-react"
import pinterestlogo from '../Images/pinterestlogo.png'

export default function TopNavbar() {
  return (
    <>
    <div className="flex items-center justify-center w-full">
      <div className='flex-1 h-14 bg-[#e5e5da] m-4 flex items-center rounded-xl px-4'>
        <SearchIcon className="text-gray-600" />
        <input 
          type='text' 
          placeholder='Search' 
          className="flex-1 outline-none ml-3 text-base placeholder-gray-600"
        />
        <MicIcon/>
      </div>
      <div className='flex items-center justify-center ml-2 mr-3'>
      <div className='flex mr-2 w-9 h-9 border-2 border-black rounded-full'>
        <img src={pinterestlogo} alt='pinterestlogo' className='w-8 h-8 rounded-full '/> 
      </div>
       <div className='mr-3'>
        <ChevronDown className='w-5 h-5 text-gray-600'/>
       </div>
      </div>
       </div>
    </>
  )
}
