import Image from "next/image"

const OurBrands = () => {
  return (
    <div className="bg-[#0F0F0F]">
    <h2 className='text-white font-normal text-[36px] uppercase mx-auto pt-[60px]  text-center items-center justify-center'>наши бренды</h2>
     <div className="text-[#FFFFFF] border-[1px] my-[50px] w-[120px] mx-auto"></div>
        <div className="flex gap-5 mx-auto justify-center items-center pb-[80px]">
        <Image src={"/Brend-img.png"} alt="brends img" width={255} height={94}/>
        <Image src={"/Brend-img.png"} alt="brends img" width={255} height={94}/>
        <Image src={"/Brend-img.png"} alt="brends img" width={255} height={94}/>
        <Image src={"/Brend-img.png"} alt="brends img" width={255} height={94}/>

        </div>
     </div>
  )
}

export default OurBrands