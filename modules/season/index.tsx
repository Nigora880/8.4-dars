import Image from 'next/image'
import React from 'react'

const Season  = () => {
  const products = [
    { id: 1, name: "Louis XVI ATHOS", price: "165 000 руб.", img: "/watch.png" },
    { id: 2, name: "Louis XVI ATHOS", price: "165 000 руб.", img: "/watch.png" },
    { id: 3, name: "Louis XVI ATHOS", price: "165 000 руб.", img: "/watch.png" }
  ];
  return (
<section className="w-full h-[730px] bg-black grid grid-cols-2 ">
  <div className="flex flex-col justify-center px-[60px]">
    <h1 className="text-white text-[36px] font-bold mb-4 mx-auto">
      СЕЗОН 2020/21
    </h1>
     <div className="text-[#FFFFFF] border-[1px] my-[50px] w-[120px] mx-auto"></div>
      <div className="flex gap-7">
      {products.map((product) => (
         <div key={product.id}>
           <div className="w-[200px] h-[270px] bg-[#191B1C]">
           <img className="mx-auto py-[55px] px-[22px]" src={product.img} alt={product.name} width={215} height={214}/>
           </div>
           <h2 className="font-normal text-[18px] text-white pt-[22px]">{product.name}</h2>
          <p className="text-[16px] text-[#D0D0D0]">{product.price}</p>
         </div>
      ))}
     {/* <div className="flex flex-col">
      
      <Image className='mx-auto py-[55px] px-[22px]' src={"/watch.png"} alt='watch img' width={215} height={214} priority/>
      </div>
      <h2 className='font-normal text-[18px] text-white pt-[22px]'>Louis XVI ATHOS</h2>
      <p className='text-[16px] text-[#D0D0D0]'>165 000 руб.  </p>
      </div>

      <div className="flex flex-col">
       <div className="w-[200px] h-[270px] bg-[#191B1C]">
      <Image className='mx-auto py-[55px] px-[22px]' src={"/watch.png"} alt='watch img' width={215} height={214} priority/>
      </div>
      <h2 className='font-normal text-[18px] text-white pt-[22px]'>Louis XVI ATHOS</h2>
      <p className='text-[16px] text-[#D0D0D0]'>165 000 руб.  </p>
      </div>

      <div className="flex flex-col">
       <div className="w-[200px] h-[270px] bg-[#191B1C]">
      <Image className='mx-auto py-[55px] px-[22px]' src={"/watch.png"} alt='watch img' width={215} height={214} priority/>
      </div>
      <h2 className='font-normal text-[18px] text-white pt-[22px]'>Louis XVI ATHOS</h2>
      <p className='text-[16px] text-[#D0D0D0]'>165 000 руб.  </p>*/}
      

     </div> 



  </div>
  <div className="season-section w-full h-full"></div>

</section>

  )
}

export default Season