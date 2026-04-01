import React, { useEffect, useState } from 'react'
import Style from "./Service.module.css"
import Group534 from "../../assets/Group-534.png";
import Group535 from "../../assets/Group-535.png";

export default function Service() {
    const [counter, setCounter] = useState(0);
    useEffect(() => {

    }, []);
    return <>
        <section className="relative w-full h-auto py-20 bg-[#F8F9FA] flex flex-col items-center overflow-hidden">

            <div className="mb-12">
                <img src={Group534} alt="" />
            </div>
            <div className=" max-w-1400px px-10">
                <img src={Group535} alt="" />
            </div>
            <button className="mt-10 bg-[#6390F2] text-white text-[22px] font-black py-5 px-24 rounded-[25px] shadow-[0_15px_30px_rgba(99,144,242,0.3)]">
                HELP ME
            </button>

        </section>
    </>

}
