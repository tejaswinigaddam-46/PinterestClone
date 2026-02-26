import img1 from '../Images/img1.png'
import img2 from '../Images/img2.png'
import img3 from '../Images/img3.png'
import img4 from '../Images/img4.png'
import img5 from '../Images/img5.png'
import img6 from '../Images/img6.png'
import img7 from '../Images/img7.png'
import img8 from '../Images/img8.png'
import img9 from '../Images/img9.png'
import ImageLayout from './ImageLayout'

export default function MainContent() {
    const columns = [
    [img7, img8, img9, img4, img5, img6,img1, img2, img3],
    [img4, img2, img1, img3, img7, img8, img9, img5, img6],
    [img5, img6, img4, img2, img3,img7, img8, img9,img1],
    [img6, img7, img8,img4, img5,  img9,img1, img2, img3,],
    [img1, img3, img6,img4, img5, img2, img7, img8, img9, ]
  ];
  return (
    <div className='ml-4 mr-4 flex flex-row gap-5' >
        {
          columns.map((column,Index) =>(
            <div key={Index} className='flex flex-col mt-2 items-center'>
              {
                column.map((Image,ImageIndex) => (
                  <ImageLayout key={ImageIndex} image={Image} />
                ))
              }
            </div>
          ))
        }       
    </div>
  )
}