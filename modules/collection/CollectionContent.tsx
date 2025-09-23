"use client"

import Image from 'next/image'
import { FC } from 'react'

const CollectionContent:FC<({content:{description:string}})> = ({content}) => {
  return (
    <section>
        <div className="flex bg-[#000000]">
        <Image className='w-[780px] h-[500px]' src={"/Collection-img.png"} alt='collection img' width={780} height={500}/>
        <div className="mx-auto text-center justify-center items-center ">
            <h2 className='text-white font-normal text-[36px] uppercase'>коллекция 2018</h2>
            <div className="text-[#FFFFFF] border-[1px] my-[50px] w-[120px] mx-auto"></div>
              <p className='font-normal text-[14px] text-center justify-center items-center mx-auto px-[160px] text-white'>{content.description}</p>
        </div>
        </div>

    </section>
  )
}

export default CollectionContent