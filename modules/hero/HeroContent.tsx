import Image from 'next/image'
import { FC } from 'react'

const HeroContent:FC<({content:{description:string}})> = ({content}) => {
  return (
    <section className='pt-[160px] pb-[154px] hero-section'>
      <div className="containers">
        <div className="w-[320px] h-[320px] border-[2px] border-white mx-auto items-center justify-center flex">
          <Image src={"/hero-img.png"} alt='hero img' width={185} height={133} priority />
        </div>
        <p className='font-normal text-[16px] text-white uppercase pt-[80px] w-[730px] text-center mx-auto'>{content.description}</p>
      </div>
      
    </section>
  )
}

export default HeroContent