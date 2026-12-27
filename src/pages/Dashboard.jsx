import React from "react";
import Header from "../components/Header";
import Summary from "../components/Summary";

export default function Dashboard(){
    return(
        <div className="min-h-screen bg-[#090909] text-[#f5f5f5]" >
        <Header />
        <Summary />

        </div>
    )
}