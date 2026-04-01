import React, { useEffect, useState } from 'react'
import Style from "./ContactUs.module.css"
import Group539 from "../../assets/Group-539.png"
import { useFormik } from "formik"
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';


export default function ContactUs() {

    async function handelForm(formValues) {
        try {
            let { data } = await axios.post(`http://upskilling-egypt.com:3001/contact`, formValues);
            if (data.message === "Email sent successfully") {
                toast.success('Email sent successfully!');
                formik.resetForm();
            } else {
                toast.error(data.message || 'Something went wrong!');
            }
        } catch (error) {
            console.error("Network Error:", error);
            toast.error('Network Error: Could not connect to server');
        }
    }

    let formik = useFormik({
        initialValues: {
            email: "",
            phone: "",
            name: ""
        },
        onSubmit: handelForm
    })

    const [counter, setCounter] = useState(0);
    useEffect(() => {


    }, []);
    return <>
        <Toaster />
        <section className='w-full h-auto relative flex flex-col justify-center items-center overflow-hidden'>
            <div className='mb-16'>
                <img src={Group539} alt="" />
            </div>

            <div className="w-full max-w-475.75 flex flex-col md:flex-row items-center justify-between px-16 gap-24">

                <form onSubmit={formik.handleSubmit} className="flex-1 flex flex-col gap-6 w-full">
                    <input
                        type="text"
                        name='name'
                        value={formik.values.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Name"
                        className="w-full bg-[#D1E0FF] p-4 rounded-full border-none outline-none text-[#2D3142] font-semibold"

                    />
                    <input
                        type="email"
                        name='email'
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Email"
                        className="w-full bg-[#D1E0FF] p-4 rounded-full border-none outline-none text-[#2D3142] font-semibold"

                    />
                    <input
                        type="tel"
                        name='phone'
                        value={formik.values.phone}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Phone"
                        className="w-full bg-[#D1E0FF] p-4 rounded-full border-none outline-none text-black font-semibold"

                    />
                    <div className="flex justify-center">
                        <button
                            type="submit"
                            className="mt-6 border-2 bg: border-[#6390F2] font-semibold  py-3 px-24 rounded-full text-black"
                        >
                            Send
                        </button>
                    </div>
                </form>

                <div className="flex-1 flex flex-col gap-6 justify-center items-start">
                    <div className="flex  gap-4">
                        <span className="text-[#6390F2] text-2xl">📧</span>
                        <p className="text-[18px] font-bold text-[#444]">upskilling.eg1@gmail.com</p>
                    </div>
                    <div className="flex  gap-4">
                        <span className="text-[#6390F2] text-2xl">📞</span>
                        <p className="text-[18px] font-bold text-[#444]">+20 115 493 2137</p>
                    </div>
                </div>

            </div>

            <div className="w-full h-40 bg-[#0D1B3E] mt-32"></div>

        </section>
    </>

}
