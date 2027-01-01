import React from 'react';

function Home(props) {
    return (
        <>
            <main>
                <section className='hero  w-full h-vh bg-[#D9E8DA] p-8'>

                    <div className='container mx-auto'>
                        <div className="w-full overflow-hidden relative z-0 2xl:text-[100px]">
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
                                    <div className="w-16 h-16 rounded-2xl text-blue-700 bg-[#C7DCC8] flex items-center justify-center text-3xl">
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

                                        <i class="fa-solid fa-code"></i>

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

                    </div>


                </section>


                <section className='pb-10'>
                    <div className='container mx-auto m-4'>


                        <h1 className='text-center mt-9  font-black text-[70px] text-[#3D523D] '>My Projects</h1>
                        <h3 className='text-center text-[#3D523D] mb-9 font-semibold text-[20px]'>A collection of projects i've built with passion and creativity</h3>


                        <div className='grid  gap-4 xl:grid-cols-4 md:grid-cols-2 my-12 '>
                            <div className='shadow-lg p-4 rounded-[10px] bg-[#D9E8DA]'>

                                <div className='rounded-[10px] overflow-hidden'>
                                    <img src="src/assets/images/image.png" className='rounded-[10px] cursor-pointer scale-100 hover:scale-130 transition duration-1000' alt="" />
                                </div>

                                <h3 className='font-bold mt-4 hover:text-[#3D523D]  inline-block '>Learning Management System</h3>

                                <p className='font-semibold hover:text-[#3D523D] mt-2'>Technologies</p>

                                <span className='hover:text-[#3D523D] grid grid-cols-4 mt-2'>

                                    <span className='flex '><img src="src/assets/images/express.png" className='w-[15px] h-[20px] mt-1' alt="" />Express.js</span>

                                    <span className='flex '><img src="src/assets/images/react.webp" className='w-[20px] h-[20px] mt-1' alt="" />React</span>

                                    <span className='flex '><img src="src/assets/images/node.jpg" className='w-[20px] h-[20px] mt-1' alt="" />Node.js</span>

                                    <span className='flex '><img src="src/assets/images/mui1.png" className='w-[20px] h-[20px] mt-1' alt="" />MUI</span>

                                    <span className='flex '><img src="src/assets/images/redux2.png" className='w-[15px] h-[15px] mt-1' alt="" />Redux </span>

                                    <span className='flex '><img src="src/assets/images/mongodb.svg" className='w-[15px] h-[15px] mt-1' alt=""/>MongoDb</span>

                                </span>
                            </div>

                            <div className='shadow-lg p-4 rounded-[10px] bg-[#D9E8DA]'>

                                <div className='rounded-[10px] overflow-hidden'>
                                    <img src="src/assets/images/Freelancers.PNG" className='rounded-[10px] cursor-pointer scale-100 hover:scale-130 transition duration-1000' alt="" />
                                </div>

                                <h3 className='font-bold mt-4 hover:text-[#3D523D]'>Freelancer how it works</h3>



                                <p className='font-semibold hover:text-[#3D523D] mt-2'>Technologies</p>

                                <span className='hover:text-[#3D523D] grid grid-cols-4 mt-2'>
                                    <span className='flex '><img src="src/assets/images/html.png" className='w-[15px] h-[15px] mt-1' alt="" />HTML</span>
                                    <span className='flex '><img src="src/assets/images/css2.svg" className='w-[15px] h-[15px] mt-[6px]' alt="" />Css</span>

                                    <span className='flex '><img src="src/assets/images/bootstrap.png" className='w-[15px] h-[15px] mt-1' alt="" />Bootstrap</span>

                                </span>
                            </div>


                            <div className='shadow-lg p-4 rounded-[10px] bg-[#D9E8DA]'>

                                <div className='rounded-[10px] overflow-hidden'>
                                    <img src="src/assets/images/ecommerce.PNG" className='rounded-[10px] cursor-pointer scale-100 hover:scale-130 transition duration-1000' alt="" />
                                </div>

                                <h3 className='font-bold mt-4 hover:text-[#3D523D]'>Ecommerce Online</h3>

                                <p className='font-semibold hover:text-[#3D523D] mt-2'>Technologies</p>

                                <span className='hover:text-[#3D523D] grid grid-cols-4 mt-2'>
                                    <span className='flex '><img src="src/assets/images/html.png" className='w-[15px] h-[15px] mt-1' alt="" />HTML</span>

                                    <span className='flex '><img src="src/assets/images/css2.svg" className='w-[15px] h-[15px] mt-[6px]' alt="" />Css</span>

                                    <span className='flex '><img src="src/assets/images/js.webp" className='w-[15px] h-[15px] mt-1' alt="" />JS  </span>

                                    <span className='flex '><img src="src/assets/images/bootstrap.png" className='w-[15px] h-[15px] mt-1' alt="" />Bootstrap</span>
                                </span>
                            </div>


                            <div className='shadow-lg p-4 rounded-[10px] bg-[#D9E8DA]'>

                                <div className='rounded-[10px] overflow-hidden'>
                                    <img src="src/assets/images/lms.PNG" className='rounded-[10px] cursor-pointer scale-100 hover:scale-130 transition duration-1000' alt="" />
                                </div>

                                <h3 className='font-bold mt-4 hover:text-[#3D523D]'>LMS User Interface</h3>

                                <p className='font-semibold hover:text-[#3D523D] mt-2'>Technologies</p>

                                <span className='hover:text-[#3D523D] grid grid-cols-4 mt-2'>
                                    <span className='flex '><img src="src/assets/images/html.png" className='w-[15px] h-[15px] mt-1' alt="" />HTML</span>

                                    <span className='flex '><img src="src/assets/images/css2.svg" className='w-[15px] h-[15px] mt-[6px]' alt="" />Css</span>

                                    <span className='flex '><img src="src/assets/images/bootstrap.png" className='w-[15px] h-[15px] mt-1' alt="" />Bootstrap</span>

                                </span>
                            </div>


                        </div>


                        <div className='text-center'>
                            <div className=' mt-4 bg-[#B8D2BA] inline-block p-5   rounded-[20px] '>
                                <div className='flex items-center'>
                                    <p className='text-[30px] mr-3'>🚀</p>
                                    <div>
                                        <h1 className='font-bold text-[20px]'>Let's  Build Something <span className='text-[#3D523D]'>Amazing</span> Together!</h1>
                                        <p>
                                            Explore more projects or get in touch with me.
                                        </p>
                                    </div>
                                    <a
                                        href="#"
                                        className="font-bold  bg-[#3D523D] text-white p-2 ml-4 px-3 rounded-[20px] "
                                    >
                                        Contact Me   <span className='inline-block rotate-45  text-[12px]'> <i class="fa-solid fa-arrow-up"></i></span>
                                    </a>
                                </div>

                            </div>

                        </div>


                    </div>


                </section>


            </main>


        </>
    );
}

export default Home;