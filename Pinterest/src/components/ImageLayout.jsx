import { MoreHorizontal } from 'lucide-react'
export default function ImageLayout({image}){

return (
    <div className='w-fit flex flex-col'>
        <img src={image} alt='image' className='rounded-3xl' />
        <div className='actions-bar self-end m-4'>
            <MoreHorizontal/>
        </div>
    </div>
);
}