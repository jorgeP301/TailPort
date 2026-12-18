import React from "react";
import headshot from "../assets/headshot.jpg";
import CardDisplay from "../components/CardDisplay";

function About() {

    return (
        <div className='flex flex-1 shrink-1 flex-col font-jost pb-5 pt-5 h-[calc(100dvh-2rem)] gap-4 border border-dashed border-white'>
            <div className='p-2 h-fit'>
                <h1 className="text-[3.2em]">Jorge Patino</h1>
                <h2>Software Engineer, Aspiring jack of all trades</h2>
            </div>
            <div className='grid md:grid-cols-8 grid-cols-1 p-2 md:p-4 md:justify-between justify-items-center items-center sm:flex-row sm:py-8 sm:px-2 sm:gap-6'>
                <p className='col-span-1 md:col-span-5 font-jost text-sm pb-6 sm:flex md:gap-2 self-center'>
                    Hello! I am currently a senior Management Information Systems major with an emphasis in Information Security
                    and a minor in Computer Science. With both a business and technology based focus, I aspire to be a well-rounded
                    professional in the industry. Leveraging my love for learning computer science and coding I plan to dive into any consulting,
                    analyst, cybersecurity, or, development role to enter the workforce. I have worked primarily with databases and frontend
                    web programming and data science while here at the University of Georgia and I plan to continue learning more and diversifying
                    skill set after reaching my goals for the coming year!<br></br>

                    Hello Again! It has been roughly a year since I last caem back to this web page due to life and work. I am currently working for
                    Infor llc. A Global leader in ERP software working on their Mongoose product. A web application builder.
                    As of now I really have wanted to dive deeper into more design focused projects and on the opposite end,
                    I have been wanting to learn more back end development. Web pages are fun but a larger mobile application is my next larger project
                </p>
                <img className='col-span-1 md:col-span-3 rounded-4xl h-50 md:h-80 sm:transition sm:hover:scale-105 sm:duration-250 sm:ease-in-out' src={headshot} alt="headshot of Jorge Patino" />
            </div>
            <div className="h-[25%] content-center">
                <p className="font-bold text-5xl self-center">Dive Deeper</p>
            </div>
        </div>
    );
}
export default About;