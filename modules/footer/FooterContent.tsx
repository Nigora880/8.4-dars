"use client"

import Link from "next/link"
import { FC } from "react"

const FooterContent:FC<({content:{description:string}})> = ({content}) => {
  return (
    <footer>
      <div className="footer-img">
        <div className="flex pl-[80px] text-center justify-between items-center pt-[80px]">
          <div className="flex flex-col">
            <h1 className="uppercase font-normal text-[24px] text-white pb-[40px] ">О магазине</h1>
            <p className='font-normal text-[14px] w-[370px] text-white'>{content.description}</p>
          </div>
          <div className="flex flex-col">
             <h1 className="uppercase font-normal text-[24px] text-white pb-[40px] ">Категории</h1>
             <div className="flex flex-col pl-[100px]">
              <div className="flex gap-[10px]">
                 <Link href={"/watches"} className="text-white bg-[#000] px-[20px] py-[10px] text-center items-center justify-center flex">часы</Link>
             <Link href={"/belts"} className="text-white bg-[#000] px-[20px] py-[10px] text-center items-center justify-center flex">ремни</Link>
             <Link href={"/bracelets"} className="text-white bg-[#000] px-[20px] py-[10px] text-center items-center justify-center flex">браслеты</Link>
              </div>
              <div className="flex pt-[20px] gap-[10px]">
                <Link href={"/jewelry"} className="text-white bg-[#000] px-[20px] py-[10px] text-center items-center justify-center flex">ювелирные изделия</Link>
             <Link href={"/cufflinks"} className="text-white bg-[#000] px-[20px] py-[10px] text-center items-center justify-center flex">запонки</Link>
              </div>
           </div>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
             <h1 className="uppercase font-normal text-[24px] text-white pb-[40px]">РАссылка</h1>
          <p className='font-normal text-[14px] px-[160px] text-white leading-[150%] pb-[20px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mi semper viverra nunc cursus tortor lectus nunc nulla nibh.</p>
          <form className="flex">
            <input className="text-white bg-[#ffffff66] py-[10px] pl-[10px] pr-[20px]" type="email" name="email" placeholder="Bаша почта" />
            <button className="bg-[#0F0F0F] text-white text-[14px] py-[10px] px-[20px] cursor-pointer">ПОДПИСАТЬСЯ</button>
          </form>
          </div>
        </div>
      </div>  
    </footer>
  )
}

export default FooterContent