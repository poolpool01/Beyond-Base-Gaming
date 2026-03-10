import React from 'react'
import CategoriesCard from '../../components/CategoriesCard/CategoriesCard'

import cate1 from '../../assets/images/Categories/cate1.png'
import cate2 from '../../assets/images/Categories/cate2.png'
import cate3 from '../../assets/images/Categories/cate3.png'
import cate4 from '../../assets/images/Categories/cate4.png'
import cate5 from '../../assets/images/Categories/cate5.png'
import cate6 from '../../assets/images/Categories/cate6.png'

import cate7 from '../../assets/images/Categories/cate7.png'

const ImageCate = [
    {
        id: 1,
        name: "ACTION",
        img: cate1,
    },
    {
        id: 2,
        name: "GAMING",
        img: cate2,
    },
    {
        id: 3,
        name: "RACING",
        img: cate3,
    },
    {
        id: 4,
        name: "ANIMATION",
        img: cate4,
    },
    {
        id: 5,
        name: "FIGHTER",
        img: cate5,
    },
    {
        id: 6,
        name: "STORY",
        img: cate6,
    },

]



function Categories() {

    return (
        <section className='w-full text-white'>
            <div className='max-w-7xl mx-auto px-4'>
                <div className="relative flex  items-center w-full my-8">

                    {/* 1. ส่วนของป้ายชื่อ (Exciting Categories) */}
                    <div className="relative z-10 bg-[#f07663] px-6 py-2 skew-x-[-20deg] origin-bottom-left">
                        {/* ต้องแก้ skew คืนให้ตัวหนังสือด้วยการ skew กลับทาง */}
                        <h2 className="text-white font-bold text-lg uppercase tracking-wider skew-x-[20deg]">
                            Exciting Categories
                        </h2>
                    </div>

                    {/* 2. ส่วนของเส้นขนาน (Double Lines) */}
                    <div className="flex-grow flex flex-col gap-[4px] ">
                        <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                        <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                    </div>
                </div>

                <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6'>
                    {ImageCate.map((item) => (
                        <CategoriesCard key={item.id} name={item.name} image={item.img} />
                    ))}
                </div>

                <div className=' flex items-center justify-center mx-auto my-16'>
                    <img src={cate7} alt="" className='w-full max-w-[970px]  md:h-[120px] object-cover rounded-2xl' />
                </div>
            </div>
        </section>
    )
}

export default Categories
