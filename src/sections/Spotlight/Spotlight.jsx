import React from 'react'
import spot1 from '../../assets/images/Spotlight/spot1.png'
import spot2 from '../../assets/images/Spotlight/spot2.png'
import spot3 from '../../assets/images/Spotlight/spot3.png'
import spot4 from '../../assets/images/Spotlight/spot4.png'
import SpotCard from '../../components/Spotlight/SpotCard'
import SpotCards from '../../components/Spotlight/SpotCards'
import FollowUs from '../../components/Spotlight/FollowUs'
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter ,FaLinkedin ,FaPinterest } from 'react-icons/fa'
import Newsletter from '../../components/Spotlight/Newsletter'

const imageSpot = [
    {
        id: 1,
        image: spot1,
        title: "RACING",
        description: "How To Build A Magazine Layout With CSS Grid Areas",
        user: "BY ADIMIN",
        date: "27 AUGUST,2025",
        time: "20 MINS"
    },
    {
        id: 2,
        image: spot2,
        title: "ACTION",
        description: "Fortnite Ratings are Skyrocketing",
        date: "27 AUGUST,2025",
    },
    {
        id: 3,
        image: spot3,
        title: "FIGHTER",
        description: "Everything You Need To Know About",
        date: "27 AUGUST,2025",
    },
    {
        id: 4,
        image: spot4,
        title: "Gaming",
        description: "We Can’t Wait to Try This Gaming Area",
        date: "27 AUGUST,2025",
    },
]

const socials = [
    { icon: <FaFacebook />, text: "Facebook" },
    { icon: <FaTwitter />, text: "Twitter" },
    { icon: <FaInstagram />, text: "Instagram" },
    { icon: <FaYoutube />, text: "Youtube" },
    { icon: <FaLinkedin />, text: "LinkedIn" },
    { icon: <FaPinterest />, text: "Pinterest" },
  ]

function Spotlight() {
    return (
        <section className="max-w-7xl mx-auto px-4">

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* LEFT SECTION */}
                <div className="lg:col-span-2">

                    {/* title */}
                    <div className="relative flex items-center w-full my-8">

                        <div className="relative z-10 bg-[#f07663] px-6 py-2 skew-x-[-20deg]">
                            <h2 className="text-white font-bold text-lg uppercase tracking-wider skew-x-[20deg]">
                                Today's Spotlight
                            </h2>
                        </div>

                        <div className="flex-grow flex flex-col gap-[4px] ">
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                        </div>

                    </div>


                    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4">

                        {/* BIG CARD */}
                        <div>
                            {imageSpot.slice(0, 1).map((item) => (
                                <SpotCard
                                    key={item.id}
                                    image={item.image}
                                    title={item.title}
                                    desc={item.description}
                                    user={item.user}
                                    date={item.date}
                                    time={item.time}
                                />
                            ))}
                        </div>


                        {/* SMALL POSTS */}
                        <div className="flex flex-col gap-12">
                            {imageSpot.slice(1, 4).map((item) => (
                                <SpotCards
                                    key={item.id}
                                    image={item.image}
                                    title={item.title}
                                    desc={item.description}
                                    date={item.date}
                                />
                            ))}
                        </div>

                    </div>

                </div>


                {/* SIDEBAR */}
                {/* RIGHT SECTION */}
                <div className="lg:col-span-1">

                    {/* title */}
                    <div className="relative flex items-center w-full my-8">

                        <div className="relative z-10 bg-[#f07663] px-6 py-2 skew-x-[-20deg]">
                            <h2 className="text-white font-bold text-lg uppercase tracking-wider skew-x-[20deg]">
                                Follow Us
                            </h2>
                        </div>

                        <div className="flex-grow flex flex-col gap-[4px] ">
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                            <div className="h-[0.5px] bg-[#DFDFDF]"></div>
                        </div>

                    </div>

                    <div className='grid grid-cols-2 gap-2 m-5'>
                        {socials.map((item,index)=>(
                            <FollowUs key={index} icon={item.icon} text={item.text}/>
                        ))}
                    </div>
                    
                    <div className='mt-34 m-5 '>
                        <Newsletter/>
                    </div>
                    

                </div>
            </div>
        </section>
    )
}

export default Spotlight
