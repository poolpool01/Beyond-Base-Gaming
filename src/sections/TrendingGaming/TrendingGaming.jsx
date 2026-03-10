import React from 'react'
import bgImage from '../../assets/images/TrendingGaming/bg_trending.png'
import trending1 from '../../assets/images/TrendingGaming/trending1.png'
import trending2 from '../../assets/images/TrendingGaming/trending2.png'
import trending3 from '../../assets/images/TrendingGaming/trending3.png'
import trending4 from '../../assets/images/TrendingGaming/trending4.png'

// Import Components
import TrandingCard from '../../components/TrendingGaming/TrandingCard';
import TrandingCards from '../../components/TrendingGaming/TrandingCards'

const TrendingNews = [
    {
        id: 1,
        title: 'FIGHTER',
        image: trending1,
        description: 'Exciting New Browned Chocolate Gaming Cookies Daily Breakfast',
        user: "BY ADMIN",
        date: "27 AUGUST, 2025"
    },
    {
        id: 2,
        title: 'ANIMATION',
        image: trending2,
        description: 'A Guide To Getting Data Visualization Right',
        user: "BY ADMIN",
        date: "27 AUGUST, 2025"
    },
    {
        id: 3,
        title: 'ACTION',
        image: trending3,
        description: 'Fluid Typography: Predicting A Problem With Your User’s Zoom-In',
        user: "BY ADMIN",
        date: "27 AUGUST, 2025"
    },
    {
        id: 4,
        title: 'RACING',
        image: trending4,
        description: 'Deploying CSS Logical Properties On Web Apps',
        user: "BY ADMIN",
        date: "27 AUGUST, 2025"
    },
]

function TrendingGaming() {
    return (
        <section
            className="bg-cover bg-center min-h-screen"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            <div className='max-w-7xl mx-auto px-4 py-10 lg:py-16'>
                
                {/* Header Section */}
                <div className='flex flex-col md:flex-row items-center justify-center'>
                    <div className="relative flex items-center w-full my-8">
                        {/* Title Badge */}
                        <div className="relative z-10 bg-[#f07663] px-4 py-2 lg:px-6 skew-x-[-20deg]">
                            <h2 className="text-white font-bold text-sm lg:text-lg uppercase tracking-wider skew-x-[20deg] whitespace-nowrap">
                                Trending Gaming News
                            </h2>
                        </div>

                        {/* Decorative Lines - ซ่อนในมือถือขนาดเล็กมากเพื่อประหยัดพื้นที่ถ้าจำเป็น หรือคงไว้ตามเดิม */}
                        <div className="flex-grow flex flex-col gap-[4px] px-2 lg:px-0">
                            <div className="h-[1px] bg-[#253346]"></div>
                            <div className="h-[1px] bg-[#253346]"></div>
                        </div>

                        {/* View All Button */}
                        <div className='relative z-10 bg-white/10 hover:bg-white/20 transition-all px-3 py-2 rounded-sm ml-1 cursor-pointer border border-white/20'>
                            <h2 className='text-white text-[10px] lg:text-[14px] font-medium whitespace-nowrap'>VIEW ALL</h2>
                        </div>
                    </div>
                </div>

                {/* Content Grid */}
                <div className='relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-0'>
                    
                    {/* เส้นคั่นกลาง (แสดงเฉพาะหน้าจอใหญ่) */}
                    <div className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 h-full w-[1px] bg-[#253346]"></div>

                    {/* ฝั่งซ้าย (Main Card) */}
                    <div className='col-span-1 lg:pr-10'>
                        {TrendingNews.slice(0, 1).map((data) => (
                            <TrandingCard
                                key={data.id}
                                image={data.image}
                                title={data.title}
                                desc={data.description}
                                user={data.user}
                                date={data.date}
                            />
                        ))}
                    </div>

                    {/* ฝั่งขวา (List Cards) */}
                    <div className='flex flex-col gap-8 lg:gap-10 col-span-1 lg:pl-10'>
                        {TrendingNews.slice(1, 5).map((data) => (
                            <TrandingCards
                                key={data.id}
                                image={data.image}
                                title={data.title}
                                desc={data.description}
                                user={data.user}
                                date={data.date}
                            />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}

export default TrendingGaming