import React, { useEffect, useState } from 'react'
import Style from "./About.module.css"
import rectangle from "../../assets/Rectangle262.png"
import vector8 from "../../assets/vector8.png"
import rectangle263 from "../../assets/rectangle263.png"
export default function About() {
    const [counter, setCounter] = useState(0);
    useEffect(() => {

    }, []);
    return <>
<section className='relative w-full h-auto py-30 mt-0 flex items-center justify-center overflow-hidden bg-white'>

    <div className='absolute left-0 top-0 w-full h-full z-0'>
        <img
            src={rectangle}
            alt="Bags"
            className="w-full h-full object-cover opacity-50 mix-blend-multiply"
            style={{ objectPosition: 'left center' }}
        />
    </div>

    <div className='absolute top-0 right-0 w-[55%] h-full z-10 bg-no-repeat'
        style={{
            backgroundImage: `url(${vector8})`,
            backgroundSize: '100% 100%',
            backgroundPosition: 'right center'
        }}
    >
    </div>

    <div className="relative z-20 w-full h-auto grid grid-cols-2 max-w-[1915px] ">

        <div className="flex flex-col items-center justify-start">
            <h1 className="text-[64px] font-[900] text-white uppercase font-poppins tracking-tight">
                About Us
            </h1>
            <p className="mt-6 max-w-[450px] text-[22px] leading-relaxed font-[700] text-white font-poppins opacity-90 text-left">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an
            </p>
            <div className="mt-6 w-[420px] h-[300px] rounded-[20px] overflow-hidden shadow-2xl border border-white/10">
                <img src={rectangle263} alt="About Small" className="w-full h-full object-cover" />
            </div>
        </div>

        <div className="flex flex-col items-end justify-start text-right">
            <h1 className="text-[64px] font-[900] text-white uppercase font-poppins tracking-tight">
                Where
            </h1>
            <p className="mt-6 w-full max-w-[550px] text-[22px] leading-[1.8] font-[700] text-white font-poppins opacity-90">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
            </p>
        </div>

    </div>
</section>
    </>

}
