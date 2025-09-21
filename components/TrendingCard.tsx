"use client"
import Card from "./Card"
import inventory from "@/config/data"
import { ArrowRight } from 'lucide-react';
function TrendingCard() {
  const trending = inventory.slice(0 , 5)
  return (
    <>
            <section className="max-w-6xl mx-auto flex flex-col">
                    <div>
                       <p className="font-['Ovo'] font-semibold flex space-x-2 items-center mt-2 mb-3.5 dark:text-white text-gray-800 tracking-wider">
                             Thrending now <span><ArrowRight /></span>
                      </p>
                      <div className="flex overflow-hidden group ">
                            <div className="flex space-x-16  loop-scroll group-hover:paused">
                              {
                              [...trending , ...trending].map((val , index) => (

                                        <Card key={index} title={val.title} price={val.price} discount={val.discount} icon={val.icon} />

                                ))
                              }
                             
                            </div>

                      </div>

                    </div>
            </section>
    </>
  )
}

export default TrendingCard
