import React, { useEffect, useState } from 'react'
import Style from "./Hero.module.css"
import heroImg from "../../assets/vector-7.png"
import logoImg from "../../assets/Group-560.png"
import expertsImg from '../../assets/Group-531.png'
import helpImg from '../../assets/Group-532.png'

export default function Hero() {
    const [counter, setCounter] = useState(0);
    useEffect(() => {

    }, []);
    return <>
        <section className='relative w-full h-screen bg-white flex flex-col items-center overflow-hidden'>

            <div
                className='absolute top-0 left-0 w-[60%] h-full z-0 bg-contain bg-no-repeat'
                style={{
                    backgroundImage: `url(${heroImg})`,
                }}
            >
            </div>


            <div className="relative z-10 w-full max-w-1903 h-full flex flex-col  items-center justify-start  mr-10">
                <div className='mb-16'>
                    <img
                        src={logoImg} alt="Logo" className="w-112.25 h-auto object-contain" />
                </div>
                <div className='mb-8'>
                    <img src={expertsImg} alt="experts" className='w-167px h-50px object-contain' />
                </div>

                <div className='w-707px h-201px mb-12 flex flex-col justify-center text-center'>
                    <h1 className="text-[#4f4f4f]  text-[96px] leading-[89.5px] font-['Poppins']">
                        <span className='font-[250] block uppercase tracking-tight'>Lorem</span>
                        <span className="font-900px  uppercase tracking-tight">Lorem lorem</span>
                    </h1>
                </div>
                <p className="w-138 text-[#4f4f4f] font-semibold text-center text-[20px] leading-relaxed mb-10 opacity-80">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the
                </p>

                <div className=' mt-6'>
                    <img src={helpImg} alt="experts" className='w-167px h-50px object-contain' />
                </div>
            </div>

        </section>
    </>

}
