import { LogOutIcon, PhoneIcon } from '@/assets/icons'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Header = () => {
  return (
    <header>
        <div className="bg-[#000000] py-[15px]">
            <div className="containers">
                <div className="justify-between flex items-center ">
            <div className="flex items-center gap-[10px]">
                    <Link className='text-[#969696] gap-[15px] items-center flex'href={"tel:8812123-45-67"}><PhoneIcon/> 8 (812) 123-45-67</Link>
                    <p className='text-[#969696] items-center'>|    Работаем 7 дней в неделю    |    9:00 — 18:00  </p>
                    </div>
                    <Link className='text-[#969696] gap-[15px] items-center flex hover:text-white duration-300 'href={"/log-in"}><LogOutIcon/>Войти / Регистрация</Link>
                </div>
               
            </div>
        </div>
        <div className="bg-[#0F0F0F]">
            <div className="containers flex items-center justify-between">
                <Link href={"/"}>
                <Image className='w-[104px] h-[49px]' src={"/logo.svg"} alt='site logo' width={104} height={49} priority/>
                </Link> 
                <div className="flex items-center gap-[40px]">
                   <nav>
                   <Link href={"/favorites"} className="uppercase text-[#969696] text-[14px] py-[31px] px-[20px] inline-block hover:bg-[#1F1F1F] hover:text-white duration-300" >Понравилось</Link>
                   <Link href={"/private"} className="uppercase text-[#969696] text-[14px] py-[31px] px-[20px] inline-block hover:bg-[#1F1F1F] hover:text-white duration-300" >личный кабинет</Link>
                   <Link href={"/settings"} className="uppercase text-[#969696] text-[14px] py-[31px] px-[20px] inline-block hover:bg-[#1F1F1F] hover:text-white duration-300" >настройки</Link>
                </nav>  
                </div>
               

               
            </div>
        </div>
    </header>
  )
}

export default Header