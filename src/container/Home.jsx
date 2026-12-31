import React from 'react';
import Header from '../component/Header';

function Home(props) {
    return (
        <>
            <Header className='fixed' />
            <section className='hero container w-full h-vh bg-[#D9E8DA]'>

                <div className="w-full overflow-hidden relative z-0">
                    <h1 className="text-[120px] text-center font-black tracking-[4px] leading-none  text-[#3D523D] ">
                        FULL STACK DEVELOPER
                    </h1>
                </div>


                <div className='flex justify-between'>

                    <div className="w-[35%] pt-10 relative z-10">

                        <p className="text-sm font-bold tracking-[4px] text-[#3D523D] mb-6">
                            FULL STACK WEB DEVELOPER
                        </p>

                        <h1 className="text-5xl font-bold leading-[1.15] text-[#3D523D] mb-6">
                            Building digital experiences that
                            <span className="text-[#719675]">
                                {" "}make an impact.
                            </span>
                        </h1>

                        <p className="text-lg leading-8 text-[#596B59] max-w-[400px]">
                            Hi, I'm Palak Pandey. I create modern,
                            responsive and user-friendly web applications
                            using React, Node.js, Express and MongoDB.
                        </p>

                        <div className="flex items-center gap-8 mt-8">

                            <a
                                href="#"
                                className="bg-[#3D523D] text-white px-7 py-4 rounded-full font-semibold hover:bg-[#526D52] transition"
                            >
                                Explore My Work  <span className='inline-block rotate-45 ml-1 text-[12px]'> <i class="fa-solid fa-arrow-up"></i></span>
                            </a>

                            <a
                                href="#"
                                className="text-[#3D523D] font-bold border-b-2 border-[#3D523D] pb-2"
                            >
                                Contact Me  <span className='inline-block rotate-90 ml-1 text-[12px]'> <i class="fa-solid fa-arrow-up"></i></span>
                            </a>

                        </div>

                    </div>



                    <div className="w-[35%] h-[500px] flex justify-center items-end relative">

                        <div className="absolute w-[380px] h-[380px] bg-[#B8D2BA] rounded-full"></div>

                        {/* <img
                            src="src/assets/images/WhatsApp Image 2026-11-03 at 19.12.42.png"
                            alt="My Profile"
                            className="relative z-10 w-full h-full object-contain object-bottom"
                        /> */}

                    </div>




                    <div className="w-[25%] pt-10  z-10">

                        <p className="text-lg leading-8 text-[#596B59] mb-8">
                            I partner with creative ideas and turn them
                            into beautiful, functional and responsive
                            websites that make a difference.
                        </p>


                        <div className="border-t border-[#B9CCB9] py-5 flex items-center gap-5">
                            <div className="w-16 h-16 rounded-2xl text-blue-500 bg-[#C7DCC8] flex items-center justify-center text-3xl">
                                <i class="fa-brands fa-react"></i>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-[#3D523D]">
                                    MERN
                                </h2>
                                <p className="text-sm text-[#596B59]">
                                    Full Stack Development
                                </p>
                            </div>
                        </div>


                        <div className="border-t border-[#B9CCB9] py-5 flex items-center gap-5">

                            <div className="w-16 h-16 rounded-2xl text-[#3D523D] bg-[#C7DCC8] flex items-center justify-center  text-2xl font-bold">

                                <i className="fa-solid fa-angle-left"></i>
                                <i className="fa-solid fa-slash text-[13px] rotate-65"></i>
                                <i className="fa-solid fa-angle-right"></i>

                            </div>


                            <div>
                                <h2 className="text-2xl font-bold text-[#3D523D]">
                                    React
                                </h2>
                                <p className="text-sm text-[#596B59]">
                                    Frontend Development
                                </p>
                            </div>
                        </div>


                        <div className="border-t border-[#B9CCB9] py-5 flex items-center gap-5">
                            <div className="w-16 h-16 rounded-2xl text-green-500 bg-[#C7DCC8] flex items-center justify-center text-3xl">
                                <i class="fa-brands fa-node"></i>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-[#3D523D]">
                                    Node.js
                                </h2>
                                <p className="text-sm text-[#596B59]">
                                    Backend Development
                                </p>
                            </div>
                        </div>

                        {/* Availability */}
                        <div className="border border-[#A9C1AA] rounded-full px-5 py-3 mt-5 flex items-center gap-3 w-fit">

                            <span className="w-3 h-3 rounded-full bg-green-500"></span>

                            <p className="text-sm font-semibold text-[#3D523D]">
                                Open to Opportunities
                            </p>

                        </div>

                    </div>

                </div>

            </section>
        </>
    );
}

export default Home;