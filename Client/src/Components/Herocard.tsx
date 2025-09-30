import React from 'react';
import hero from "../assets/hero.jpg"

const Herocard = () => {
    return (
        <section className="px-3 py-5 lg:py-10">
            <div className="grid lg:grid-cols-2 items-center justify-items-center gap-5">
                <div className="order-2 lg:order-1 flex flex-col justify-center items-center">
                    <p className="text-4xl font-bold md:text-6xl text-red-600">Compare & Save</p>
                    <p className="text-3xl font-bold md:text-3xl">Find the Best Flight Deals</p>
                    <p className="mt-2 text-sm md:text-md">Explore flights from top airlines and book the lowest prices!</p>
                   
                </div>
                <div className="order-1 lg:order-2">
                    <img className="h-60 w-60 object-cover rounded-xl lg:w-[500px] lg:h-[400px]" 
                         src={hero} alt="" />
                </div>
            </div>
        </section>
    );
}

export default Herocard;
