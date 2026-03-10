import React from 'react'

import news1 from '../../assets/images/BestNews/news1.png'
import news2 from '../../assets/images/BestNews/news2.png'
import news3 from '../../assets/images/BestNews/news3.png'
import news4 from '../../assets/images/BestNews/news4.png'

import hotnews1 from '../../assets/images/BestNews/hotnews1.png'
import hotnews2 from '../../assets/images/BestNews/hotnews2.png'

import BestNewsCards from '../../components/BestNews/BestNewsCards'
import HotNewsCards from '../../components/BestNews/HotNewsCards'

const News = [
    {
        id: 1,
        image: news1,
        action: "FIGHTER",
        title: "Taking The Stress Out Of Design System Management",
        date: "27 AUGUST, 2024",
        time: "20 MINS",
        description: "Browned butter and brown sugar caramelly oodness crispy edgesthick and soft centers and melty little puddles of chocolate y first favorite.",
        readmore: "READ MORE"
    },
    {
        id: 2,
        image: news2,
        action: "RACING",
        title: "Boosting Productivity For Designers With Efficient Tools",
        date: "27 AUGUST, 2024",
        time: "20 MINS",
        description: "Browned butter and brown sugar caramelly oodness crispy edgesthick and soft centers and melty little puddles of chocolate y first favorite.",
        readmore: "READ MORE"
    },
    {
        id: 3,
        image: news3,
        action: "ACTION",
        title: "How To Prioritize User Security When Collecting Offline Data",
        date: "27 AUGUST, 2024",
        time: "20 MINS",
        description: "Browned butter and brown sugar caramelly oodness crispy edgesthick and soft centers and melty little puddles of chocolate y first favorite.",
        readmore: "READ MORE"
    },
    {
        id: 4,
        image: news4,
        action: "ANIMATION",
        title: "The Anatomy Of Themed Design System Components",
        date: "27 AUGUST, 2024",
        time: "20 MINS",
        description: "Browned butter and brown sugar caramelly oodness crispy edgesthick and soft centers and melty little puddles of chocolate y first favorite.",
        readmore: "READ MORE"
    },
    {
        id: 5,
        image: hotnews1,
        action: "FIGHTER",
        title: "Racing Games Browned Buttadert Cookies Daily Breakfast",
        date: "27 AUGUST, 2024",
        time: "20 MINS",
    },
    {
        id: 6,
        action: "ACTION",
        title: "The Anatomy Of Themed Design System Components",
        date: "27 AUGUST, 2024",
        time: "20 MINS",
    },
    {
        id: 7,
        action: "STORY",
        title: "Taking The Stress Out Of Design System Management",
        date: "27 AUGUST, 2024",
        time: "20 MINS",
    },
]

function BestNews() {
    return (
        <section className='max-w-7xl mx-auto px-4 mt-15'>
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-10'>

                {/* Left section */}
                <div className='lg:col-span-2'>
                    {/* title */}
                    <div className="relative flex items-center w-full my-8">
                        <div className="relative z-10 bg-[#f07663] px-6 py-2 skew-x-[-20deg]">
                            <h2 className="text-white font-bold text-lg uppercase tracking-wider skew-x-[20deg]">
                                Weekly Best News
                            </h2>
                        </div>

                        <div className="flex-grow flex flex-col gap-[4px]">
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 gap-5'>
                        {News.slice(0, 4).map((data) => (
                            <BestNewsCards
                                image={data.image}
                                action={data.action}
                                title={data.title}
                                date={data.date}
                                time={data.time}
                                read={data.readmore}
                            />
                        ))}
                    </div>
                </div>

                <div className='lg:col-span-1'>
                    {/* title */}
                    <div className="relative flex items-center w-full my-8">
                        <div className="relative z-10 bg-[#f07663] px-6 py-2 skew-x-[-20deg]">
                            <h2 className="text-white font-bold text-lg uppercase tracking-wider skew-x-[20deg]">
                                Hot News
                            </h2>
                        </div>

                        <div className="flex-grow flex flex-col gap-[4px]">
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 gap-5'>
                        {News.slice(4, 8).map((data) => (
                            <>
                                <HotNewsCards
                                    image={data.image}
                                    action={data.action}
                                    title={data.title}
                                    date={data.date}
                                    time={data.time}
                                />

                            </>
                        ))}
                        <div className='mt-3'>
                            <img src={hotnews2} alt="" className='w-[330px] h-[407px] object-cover' />
                        </div>
                    </div>
                </div>
            </div>

            <div className='w-full lg:max-w-7xl  rounded-sm bg-[#E8F1F1] mt-10'>
                <div className='flex flex-col lg:flex-row items-center justify-center gap-8 py-8 mx-auto' >
                    <h3 className='text-[24px] text-[#183354] font-bold'>
                        Get Our Latest Gaming <br /> News & Update
                    </h3>



                    <div className='flex flex-col lg:flex-row gap-1'>
                        <input type="text" placeholder='Name' className='bg-white rounded-sm w-full h-10 px-4 hover:border-none ' />
                        <input type="text" placeholder='E-mail' className='bg-white rounded-sm w-full h-10  px-4 hover:border-none' />
                        
                    </div>

                    <div>
                        <button className='bg-[#F4796C] text-white text-[14px] w-full h-10 font-bold px-4 py-2 rounded-sm cursor-pointer hover:scale-105 transition-all duration-150'>
                            Submut Now
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BestNews
