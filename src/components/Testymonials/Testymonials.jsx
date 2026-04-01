import React, { useEffect, useState } from 'react'
import Style from "./Testymonials.module.css"
import Testymonialsimg from "../../assets/Testymonials.png"
import Group538 from "../../assets/Group-538.png"

export default function Testymonials() {
    const [counter, setCounter] = useState(0);
    useEffect(() => {

    }, []);
    return <>
        <section className="relative w-full h-auto py-20 bg-[#F8F9FA] flex flex-col items-center overflow-hidden">

            <div className="mb-12">
                <img src={Testymonialsimg} alt="" />
            </div>
            <div className="max-w-1400px px-10">
                <img src={Group538} alt="" />
            </div>

        </section>
    </>

}
