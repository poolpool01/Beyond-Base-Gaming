import React from 'react'
import news1 from '../../assets/images/OurPopular/news1.png'
import news2 from '../../assets/images/OurPopular/news2.png'
import news3 from '../../assets/images/OurPopular/news3.png'
import news4 from '../../assets/images/OurPopular/news4.png'
import news5 from '../../assets/images/OurPopular/news5.png'
import posts1 from '../../assets/images/OurPopular/posts1.png'
import posts2 from '../../assets/images/OurPopular/posts2.png'
import posts3 from '../../assets/images/OurPopular/posts3.png'
import posts4 from '../../assets/images/OurPopular/posts4.png'
import posts5 from '../../assets/images/OurPopular/posts5.png'
import freeGame from '../../assets/images/OurPopular/freeGame.png'

import NewsCard from '../../components/OurPopular/NewsCard'
import PostsCard from '../../components/OurPopular/PostsCards'
const PopularNews = [
    {
        id: 1,
        image: news1,
        title: "RACING",
        description: "How To Build A Magazine Layout With CSS Grid Areas",
        date: "27 AUGUST,2025",
        time: "20 MINS"
    },
    {
        id: 2,
        image: news2,
        title: "ACTION",
        description: "Fortnite Ratings are Skyrocketing",
        date: "27 AUGUST,2025",
        time: "20 MINS"
    },
    {
        id: 3,
        image: news3,
        title: "FIGHTER",
        description: "Everything You Need To Know About",
        date: "27 AUGUST,2025",
        time: "20 MINS"
    },
    {
        id: 4,
        image: news4,
        title: "Gaming",
        description: "We Can’t Wait to Try This Gaming Area",
        date: "27 AUGUST,2025",
        time: "20 MINS"
    },
    {
        id: 5,
        image: news5,
        title: "Gaming",
        description: "We Can’t Wait to Try This Gaming Area",
        date: "27 AUGUST,2025",
        time: "20 MINS"
    },
]

const Posts = [
    {
        id: 1,
        image: posts1,
        title: "RACING",
        description: "The Butter Chocolate Cookies Daily",
        date: "27 AUGUST,2025",
    },
    {
        id: 2,
        image: posts2,
        title: "STORY",
        description: "Copying Designs Doesn’t Work",
        date: "27 AUGUST,2025",
    },
    {
        id: 3,
        image: posts3,
        title: "ANIMATION",
        description: "ollaboration Problems Go Away By Sharing",
        date: "27 AUGUST,2025",
    },
    {
        id: 4,
        image: posts4,
        title: "FIGHTER",
        description: "Level Up Your CSS Skills With The",
        date: "27 AUGUST,2025",
    },
    {
        id: 5,
        image: posts5,
        title: "RACING",
        description: "The Key To Good Component Design",
        date: "27 AUGUST,2025",
    },
]


function OurPopular() {
    return (
        <section className='max-w-7xl mx-auto px-4 mt-5'>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* Left section */}
                <div className='lg:col-span-2'>

                    {/* title */}
                    <div className="relative flex items-center w-full my-8">
                        <div className="relative z-10 bg-[#f07663] px-6 py-2 skew-x-[-20deg]">
                            <h2 className="text-white font-bold text-lg uppercase tracking-wider skew-x-[20deg]">
                                Our Popular News
                            </h2>
                        </div>

                        <div className="flex-grow flex flex-col gap-[4px]">
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                        </div>
                    </div>

                    {/* BIG CARDS */}
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                        {PopularNews.slice(0, 2).map((item) => (
                            <NewsCard
                                key={item.id}
                                title={item.title}
                                image={item.image}
                                desc={item.description}
                                date={item.date}
                                time={item.time}
                            />
                        ))}
                    </div>

                    {/* SMALL CARDS */}
                    <div className='grid grid-cols-1 lg:grid-cols-3  gap-6 mt-5'>
                        {PopularNews.slice(2, 5).map((item) => (
                            <NewsCard
                                key={item.id}
                                title={item.title}
                                image={item.image}
                                desc={item.description}
                                date={item.date}
                                time={item.time}
                            />
                        ))}
                    </div>
                </div>

                {/* Right section */}
                <div className='lg:col-span-1'>
                    {/* title */}
                    <div className="relative flex items-center w-full my-8">
                        <div className="relative z-10 bg-[#f07663] px-6 py-2 skew-x-[-20deg]">
                            <h2 className="text-white font-bold text-lg uppercase tracking-wider skew-x-[20deg]">
                                Recent Posts
                            </h2>
                        </div>

                        <div className="flex-grow flex flex-col gap-[4px]">
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                        </div>
                    </div>

                    {/* Posts CARD */}
                    <div className='grid grid-cols-1 gap-6'>
                            {Posts.map((item)=> (
                                <PostsCard 
                                    title={item.title} 
                                    image={item.image}
                                    decs={item.description}
                                    date={item.date}
                                />
                            ))}
                    </div>

                </div>

                
            </div>
            <div className=' flex items-center justify-center my-16'>
                    <img src={freeGame} alt="" className='w-full  max-w-[970px]  md:h-[120px] object-cover rounded-[2px]' />
                </div>
        </section>
    )
}

export default OurPopular
