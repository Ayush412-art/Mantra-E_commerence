"use client"
import Image from "next/image"
import { sirivennela , ovo , playfairD } from "@/app/layout"
import { Button } from "./ui/button"
import { useState , useEffect } from "react"

function Productmain() {
    const [date , setDate] = useState("");

    useEffect(() =>{
        const now = new Date();
        const Curr_month = now.toLocaleString('default' ,
             {month : 'long' ,
             day : 'numeric',
                year : 'numeric'})
        setDate(Curr_month)
    } , [])
    
    
  return (
    <>
        {/*Product header*/}
      <div className="mt-5 mb-16"> 
          <div className="relative w-[80%] mx-auto h-[50vh]"> 
                <div className="absolute  top-6 left-10 z-10 text-black">
                <h2 className={`text-5xl my-1 ${sirivennela.className}`}>Good afternoon, Ayush</h2>
                <p className={`text-sm px-3.5 ${ovo.className} `}>{date}</p>
                    <div className={` my-8 text-center text-black ${playfairD.className}`}>
        <h3 className="text-5xl mb-3">Fashion up,<br/> is here</h3>
        <Button className="px-4 py-2 text-sm">Get your customize t-shirts</Button>
        </div>
                </div>
                <Image 
                src="/assets/landing_pg.avif" 
                alt="landing image" 
                fill
                priority
                className="rounded-2xl"
                />

         </div>




      </div>
      {/*Trending cards */}

      <section className="">

      </section>

    {/*Filters and clothing */}
    <section>

    </section>

    </>
  )
}

export default Productmain
