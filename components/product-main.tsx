"use client"

import Image from "next/image"
import { sirivennela , ovo , playfairD } from "@/app/layout"
import { Button } from "./ui/button"
import { useState , useEffect } from "react"
import TrendingCard from "./TrendingCard"
import ProductFilter from "./product-filter"

function Productmain() {
    const [date , setDate] = useState("");
    const [currPeriod , setcurrPeriod] = useState("")

    const currentPeriod = () =>{

        const now = new Date();
        const curr_hrs = now.getHours();
    
        if(curr_hrs >= 4 && curr_hrs < 12){
          setcurrPeriod("Good morning")
        }
        else if(curr_hrs >= 12 && curr_hrs < 17){
          setcurrPeriod("Good afternoon")
        }
        else{
          setcurrPeriod("Good evening")
        }
        

    }

    useEffect(() =>{
        const now = new Date();
        const Curr_date = now.toLocaleString('default' ,
             {month : 'long' ,
             day : 'numeric',
                year : 'numeric'})
        setDate(Curr_date)
        currentPeriod()
    } , [])
    
    
  return (
    <>
        {/*Product header*/}
      <div className="mt-5 mb-16"> 
          <div className="relative max-w-7xl mx-auto h-[50vh]"> 
                <div className="absolute  top-6 left-10 z-10 text-black">
                <h2 className={`text-5xl my-1 ${sirivennela.className}`}>{currPeriod}, Ayush</h2>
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
          <TrendingCard />
      </section>
      <hr className="border-t border-gray-700  mt-16 max-w-7xl mx-auto " />
    {/*Filters and clothing */}
    <section className="flex max-w-7xl justify-between space-x-5 mx-auto mt-5">
          <ProductFilter />
          <div className=""></div>
    </section>

    </>
  )
}

export default Productmain
