
const NewArrivals = () => {
    const products = [
        { id: 1, name: "Louis XVI ATHOS", price: "165 000 руб.", img: "/watch.png" },
        { id: 2, name: "Louis XVI ATHOS", price: "165 000 руб.", img: "/watch.png" },
        { id: 3, name: "Louis XVI ATHOS", price: "165 000 руб.", img: "/watch.png" },
        { id: 4, name: "Louis XVI ATHOS", price: "165 000 руб.", img: "/watch.png" },
        { id: 5, name: "Louis XVI ATHOS", price: "165 000 руб.", img: "/watch.png" },
        { id: 6, name: "Louis XVI ATHOS", price: "165 000 руб.", img: "/watch.png" },
        { id: 7, name: "Louis XVI ATHOS", price: "165 000 руб.", img: "/watch.png" },
        { id: 8, name: "Louis XVI ATHOS", price: "165 000 руб.", img: "/watch.png" },
      ];
  return (
    <div className="bg-[rgb(0,0,0)]">
      <h2 className='text-white font-normal text-[36px] uppercase mx-auto text-center justify-center pt-[180px]'>новые поступления</h2>
      <div className="text-[#FFFFFF] border-[1px] my-[50px] w-[120px] mx-auto"></div>
         <div className="flex flex-wrap px-[100px] items-center justify-center gap-[23px] bg-[#000000]">        
      {products.map((product) => (
        <div key={product.id}>
          <div className="w-[260px] h-[270px] bg-[#191B1C]">
            <img className="mx-auto py-[55px] px-[22px]" src={product.img} alt={product.name} width={215} height={214}/>
          </div>
          <h2 className="font-normal text-[18px] text-white pt-[22px]">{product.name}</h2>
          <p className="text-[16px] text-[#D0D0D0] pb-[150px]">{product.price}</p>
        </div>
      ))}
    </div>
    </div>
  )
}

export default NewArrivals