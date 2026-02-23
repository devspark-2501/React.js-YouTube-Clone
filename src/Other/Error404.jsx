import React from "react";
import { Assests } from "../assets/assest";

const Error404 = () => {
    return (
        <div className="">
            <img 
                className="h-80 absolute top-100 left-360"
                src={Assests.Error_Icon} 
                alt="Error Icon" 
            />
            <div className="text-white font-extralight text-2xl">
                <p className="absolute top-185 left-350">This page isn't available. Sorry about that.</p>
                <p className="absolute top-194 left-363">Try searching for something else.</p>
            </div>
        </div>
    )
}

export default Error404