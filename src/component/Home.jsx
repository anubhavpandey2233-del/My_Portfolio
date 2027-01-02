import React from 'react';
import { HashLink } from 'react-router-hash-link';

function Home(props) {
    return (
        <>
            <main>
                <section className='hero w-full min-h-screen bg-[#D9E8DA] p-4 sm:p-6 lg:p-8' id='about' elementId="about">

                    <div className='container mx-auto'>
                        <div className="w-full overflow-hidden relative z-0">
                            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl 2xl:text-[100px] text-center font-black tracking-[2px] sm:tracking-[4px] leading-none text-[#3D523D]">
                                FULL STACK DEVELOPER
                            </h1>
                        </div>


                        <div className='flex flex-col lg:flex-row justify-between gap-8 lg:gap-4'>

                            <div className="w-full lg:w-[35%] pt-6 lg:pt-10 relative z-10">

                                <p className="text-sm font-bold tracking-[4px] text-[#3D523D] mb-6">
                                    FULL STACK WEB DEVELOPER
                                </p>

                                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] text-[#3D523D] mb-6">
                                    Building digital experiences that
                                    <span className="text-[#719675]">
                                        {" "}make an impact.
                                    </span>
                                </h1>

                                <p className="text-base sm:text-lg leading-8 text-[#596B59] max-w-[400px]">
                                    Hi, I'm Palak Pandey. I create modern,
                                    responsive and user-friendly web applications
                                    using React, Node.js, Express and MongoDB.
                                </p>

                                <div className="flex flex-wrap items-center gap-5 sm:gap-8 mt-8">

                                    <a
                                        href="#"
                                        className="bg-[#3D523D] text-white px-5 sm:px-7 py-4 rounded-full font-semibold hover:bg-[#526D52] transition"
                                    >
                                        Explore My Work <span className='inline-block rotate-45 ml-1 text-[12px]'> <i class="fa-solid fa-arrow-up"></i></span>
                                    </a>

                                    <a
                                        href="#"
                                        className="text-[#3D523D] font-bold border-b-2 border-[#3D523D] pb-2"
                                    >
                                        Contact Me <span className='inline-block rotate-90 ml-1 text-[12px]'> <i class="fa-solid fa-arrow-up"></i></span>
                                    </a>

                                </div>

                            </div>


                            <div className="w-full lg:w-[35%] h-[300px] sm:h-[400px] lg:h-[500px] flex justify-center items-end relative">

                                <div className="absolute w-[220px] h-[220px] sm:w-[300px] sm:h-[300px] lg:w-[380px] lg:h-[380px] bg-[#B8D2BA] rounded-full"></div>

                                {/* <img
                    src="src/assets/images/WhatsApp Image 2026-11-03 at 19.12.42.png"
                    alt="My Profile"
                    className="relative z-10 w-full h-full object-contain object-bottom"
                /> */}

                            </div>


                            <div className="w-full lg:w-[25%] pt-4 lg:pt-10 z-10">

                                <p className="text-base sm:text-lg leading-8 text-[#596B59] mb-8">
                                    I partner with creative ideas and turn them
                                    into beautiful, functional and responsive
                                    websites that make a difference.
                                </p>


                                <div className="border-t border-[#B9CCB9] py-5 flex items-center gap-5">
                                    <div className="w-16 h-16 shrink-0 rounded-2xl text-blue-500 bg-[#C7DCC8] flex items-center justify-center text-3xl">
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

                                    <div className="w-16 h-16 shrink-0 rounded-2xl text-[#3D523D] bg-[#C7DCC8] flex items-center justify-center text-2xl font-bold">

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
                                    <div className="w-16 h-16 shrink-0 rounded-2xl text-green-500 bg-[#C7DCC8] flex items-center justify-center text-3xl">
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

                                    <span className="w-3 h-3 rounded-full bg-green-500 shrink-0"></span>

                                    <p className="text-sm font-semibold text-[#3D523D]">
                                        Open to Opportunities
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>


                <section className='pb-10' id='projects' elementId="projects">
                    <div className='container lg:p-8 mx-auto m-4'>


                        <h1 className='text-center mt-9 font-black text-4xl sm:text-5xl md:text-6xl lg:text-[70px] text-[#3D523D]'>
                            My Projects
                        </h1>

                        <h3 className='text-center text-[#3D523D] mt-3 mb-9 font-semibold text-sm sm:text-base md:text-[20px] px-2'>
                            A collection of projects i've built with passion and creativity
                        </h3>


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

                                    <span className='flex '><img src="src/assets/images/mongodb.svg" className='w-[15px] h-[15px] mt-1' alt="" />MongoDb</span>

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
                                    <img src="src/assets/images/lms1.PNG" className='rounded-[10px] cursor-pointer scale-100 hover:scale-130 transition duration-1000' alt="" />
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
                            <div className='mt-4 bg-[#B8D2BA] inline-block p-4 sm:p-5 rounded-[20px] max-w-full'>

                                <div className='flex flex-col sm:flex-row items-center gap-3 sm:gap-0'>

                                    <p className='text-[30px] sm:mr-3'>🚀</p>

                                    <div>
                                        <h1 className='font-bold text-lg sm:text-[20px]'>
                                            Let's Build Something <span className='text-[#3D523D]'>Amazing</span> Together!
                                        </h1>

                                        <p className='text-sm sm:text-base'>
                                            Explore more projects or get in touch with me.
                                        </p>
                                    </div>

                                    <a
                                        href="#"
                                        className="font-bold bg-[#3D523D] text-white p-2 sm:ml-4 px-3 rounded-[20px] whitespace-nowrap"
                                    >
                                        Contact Me <span className='inline-block rotate-45 text-[12px]'>
                                            <i class="fa-solid fa-arrow-up"></i>
                                        </span>
                                    </a>

                                </div>

                            </div>
                        </div>


                    </div>


                </section>



                <section  id='skills' elementId="skills">
                    <div>
                        <div className="container mx-auto">
                            <h1 className='text-center mt-9 font-black text-4xl sm:text-5xl md:text-6xl lg:text-[70px] text-[#3D523D]'>
                                Skills
                            </h1>

                            <h3 className='text-center text-[#3D523D] mt-3 mb-9 font-semibold text-sm sm:text-base md:text-[20px] px-2'>
                                Continuously exploring new technologies and turning ideas into meaningful digital experiences.
                            </h3>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6  lg:gap-8">

                                {/* Frontend */}

                                <div className="border border-[#A9C1AA] dark:border-[#526D52] rounded-2xl p-5 sm:p-7 bg-[#EDF4ED] dark:bg-[#202B23] hover:shadow-xl transition duration-300">

                                    <h2 className="text-2xl sm:text-3xl font-black text-center text-[#3D523D] dark:text-white mb-8">
                                        Frontend
                                    </h2>

                                    <div className="flex flex-wrap justify-center gap-3">

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/react.webp" alt="React JS" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">React JS</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/redux2.png" alt="Redux" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Redux</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/mui1.png" alt="Material UI" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Material UI</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/js.webp" alt="JavaScript" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">JavaScript</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/bootstrap.png" alt="Bootstrap" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Bootstrap 5</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/tailwind.webp" alt="Bootstrap" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Tailwind Css</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/html.png" alt="HTML5" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">HTML5</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/css2.svg" alt="CSS3" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">CSS3</span>
                                        </div>





                                    </div>
                                </div>


                                {/* Backend  */}

                                <div className="border border-[#A9C1AA] dark:border-[#526D52] rounded-2xl p-5 sm:p-7 bg-[#EDF4ED] dark:bg-[#202B23] hover:shadow-xl transition duration-300">

                                    <h2 className="text-2xl sm:text-3xl font-black text-center text-[#3D523D] dark:text-white mb-8">
                                        Backend
                                    </h2>

                                    <div className="flex flex-wrap justify-center gap-3">

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/node.jpg" alt="Node JS" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Node JS</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/express.png" alt="Express JS" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Express JS</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/socket.png" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Socket.io</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/jsonwebtoken.webp" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Json Web Token</span>
                                        </div>



                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/nodemailer.png" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Node Mailer</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/twilio.svg" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Twilio</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/passport.png" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Passport Js</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/razorpay.png" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Razorpay</span>
                                        </div>


                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/multer.png" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Multer</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/pdfmake.png" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">PdfMake</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/cloudinary.webp" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Cloudinary</span>
                                        </div>


                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/bcryptjs.png" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Bcryptjs</span>
                                        </div>


                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/swagger.png" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Swagger</span>
                                        </div>



                                    </div>
                                </div>

                            </div>

                        </div>

                        <div className="container mx-auto">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mt-8">

                                {/* Database Management */}

                                <div className="border border-[#A9C1AA] dark:border-[#526D52] rounded-2xl p-5 sm:p-7 bg-[#EDF4ED] dark:bg-[#202B23] hover:shadow-xl transition duration-300">

                                    <h2 className="text-2xl sm:text-3xl font-black text-center text-[#3D523D] dark:text-white mb-8">
                                        Database Management
                                    </h2>

                                    <div className="flex flex-wrap justify-center gap-3">

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/mongodb.svg" alt="MongoDB" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">MongoDB</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/mysql.png" alt="MySQL" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">MySQL</span>
                                        </div>

                                    </div>

                                </div>


                                {/* Cloud & DevOps */}

                                <div className="border border-[#A9C1AA] dark:border-[#526D52]  rounded-2xl p-5 sm:p-7 bg-[#EDF4ED] dark:bg-[#202B23] hover:shadow-xl transition duration-300">

                                    <h2 className="text-2xl sm:text-3xl font-black text-center text-[#3D523D] dark:text-white mb-8">
                                        Cloud & DevOps
                                    </h2>

                                    <div className="flex flex-wrap justify-center gap-3">

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/git.webp" alt="Git" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Git & GitHub</span>
                                        </div>

                                        <div className="flex items-center gap-2 border border-[#B9CCB9] rounded-xl px-4 py-3 bg-white dark:bg-[#26332A] hover:bg-[#D9E8DA] transition">
                                            <img src="src/assets/images/vercel.svg" alt="Vercel" className="w-6 h-6 object-contain" />
                                            <span className="font-semibold text-[#3D523D] dark:text-white">Vercel</span>
                                        </div>

                                    </div>

                                </div>

                            </div>
                        </div>



                    </div>
                </section>


                {/* -----------------------------Contact Us-------------------------------- */}


                <section className="py-16 sm:py-20 px-4 sm:px-8 bg-[#D9E8DA] dark:bg-[#171C19] mt-10" id='contacts' elementId="contacts">

                    <div className="container mx-auto">

                        <div className="text-center mb-12">

                            <p className="text-sm font-bold tracking-[4px] text-[#719675] mb-3">
                                GET IN TOUCH
                            </p>

                            <h1 className="text-4xl sm:text-5xl font-black text-[#3D523D] dark:text-white">
                                Contact <span className="text-[#719675]">Me</span>
                            </h1>

                            <p className="text-[#596B59] dark:text-gray-300 mt-4 text-base sm:text-lg">
                                Have a project in mind or want to work together? Let's connect!
                            </p>

                        </div>


                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                        

                            <div className="bg-[#EDF4ED] dark:bg-[#202B23] rounded-3xl p-6 sm:p-10 border border-[#B9CCB9] dark:border-[#405343]">

                                <h2 className="text-2xl sm:text-3xl font-bold text-[#3D523D] dark:text-white mb-5">
                                    Let's Talk!
                                </h2>

                                <p className="text-[#596B59] dark:text-gray-300 leading-7 mb-10">
                                    I'm always excited to connect with new people,
                                    explore opportunities and work on interesting projects.
                                    Feel free to reach out!
                                </p>



                                <div className="flex items-center gap-4 mb-7">

                                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#C7DCC8] dark:bg-[#354A3A] text-[#3D523D] dark:text-white flex items-center justify-center text-2xl">
                                        <i className="fa-solid fa-envelope"></i>
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-[#3D523D] dark:text-white">
                                            Email
                                        </h3>

                                        <p className="text-sm text-[#596B59] dark:text-gray-300">
                                            palak122pandey@gmail.com
                                        </p>
                                    </div>

                                </div>




                                <div className="flex items-center gap-4 mb-7">

                                    <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#C7DCC8] dark:bg-[#354A3A] text-[#3D523D] dark:text-white flex items-center justify-center text-2xl">
                                        <i className="fa-solid fa-location-dot"></i>
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-[#3D523D] dark:text-white">
                                            Location
                                        </h3>

                                        <p className="text-sm text-[#596B59] dark:text-gray-300">
                                            Surat, Gujarat, India
                                        </p>
                                    </div>

                                </div>




                                <div className="flex items-center gap-3 border border-[#A9C1AA] dark:border-[#526D52] rounded-full px-5 py-3 w-fit mt-10">

                                    <span className="w-3 h-3 rounded-full bg-green-500"></span>

                                    <p className="text-sm font-semibold text-[#3D523D] dark:text-white">
                                        Open to Opportunities
                                    </p>

                                </div>




                                <div className="mt-10">

                                    <h3 className="font-bold text-[#3D523D] dark:text-white mb-4">
                                        Connect With Me
                                    </h3>

                                    <div className="flex gap-4">

                                        <a href="https://github.com/anubhavpandey2233-del" className="w-11 h-11 rounded-xl bg-[#3D523D] text-white flex items-center justify-center text-xl hover:bg-[#719675] ">
                                            <i className="fa-brands fa-github"></i>
                                        </a>

                                        <a href="https://www.linkedin.com/in/palak-pandey-0a6b11448" className="w-11 h-11 rounded-xl bg-[#3D523D] text-white flex items-center justify-center text-xl hover:bg-[#719675] ">
                                            <i className="fa-brands fa-linkedin-in"></i>
                                        </a>

                                        <a href="#" className="w-11 h-11 rounded-xl bg-[#3D523D] text-white flex items-center justify-center text-xl hover:bg-[#719675] ">
                                            <i className="fa-brands fa-instagram"></i>
                                        </a>

                                        <a href="https://wa.me/+917388928   500" className="w-11 h-11 rounded-xl bg-[#3D523D] text-white flex items-center justify-center text-xl hover:bg-[#719675] ">
                                            <i className="fa-brands fa-whatsapp"></i>
                                        </a>

                                    </div>

                                </div>

                            </div>




                            <div className="bg-white dark:bg-[#202B23] rounded-3xl p-6 sm:p-10 border border-[#B9CCB9] dark:border-[#405343]">

                                <h2 className="text-2xl font-bold text-[#3D523D] dark:text-white mb-7">
                                    Send Me a Message
                                </h2>

                                <form className="space-y-5">

                                    <div>
                                        <label className="block text-sm font-semibold text-[#3D523D] dark:text-gray-200 mb-2">
                                            Your Name
                                        </label>

                                        <input
                                            type="text"
                                            placeholder="Enter your name"
                                            className="w-full p-4 rounded-xl border border-[#B9CCB9] dark:border-[#526D52] bg-[#F8FAF8] dark:bg-[#26332A] text-[#3D523D] dark:text-white outline-none focus:border-[#719675]"
                                        />
                                    </div>


                                    <div>
                                        <label className="block text-sm font-semibold text-[#3D523D] dark:text-gray-200 mb-2">
                                            Your Email
                                        </label>

                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                            className="w-full p-4 rounded-xl border border-[#B9CCB9] dark:border-[#526D52] bg-[#F8FAF8] dark:bg-[#26332A] text-[#3D523D] dark:text-white outline-none focus:border-[#719675]"
                                        />
                                    </div>


                                    <div>
                                        <label className="block text-sm font-semibold text-[#3D523D] dark:text-gray-200 mb-2">
                                            Subject
                                        </label>

                                        <input
                                            type="text"
                                            placeholder="Enter subject"
                                            className="w-full p-4 rounded-xl border border-[#B9CCB9] dark:border-[#526D52] bg-[#F8FAF8] dark:bg-[#26332A] text-[#3D523D] dark:text-white outline-none focus:border-[#719675]"
                                        />
                                    </div>


                                    <div>
                                        <label className="block text-sm font-semibold text-[#3D523D] dark:text-gray-200 mb-2">
                                            Message
                                        </label>

                                        <textarea
                                            rows="5"
                                            placeholder="Write your message..."
                                            className="w-full p-4 rounded-xl border border-[#B9CCB9] dark:border-[#526D52] bg-[#F8FAF8] dark:bg-[#26332A] text-[#3D523D] dark:text-white outline-none focus:border-[#719675] resize-none"
                                        ></textarea>
                                    </div>


                                    <button
                                        type="button"
                                        className="w-full bg-[#3D523D] hover:bg-[#526D52] text-white font-bold py-4 rounded-xl transition duration-300"
                                    >
                                        Send Message
                                        <i className="fa-solid fa-paper-plane ml-2"></i>
                                    </button>

                                </form>

                            </div>

                        </div>

                    </div>

                </section>



            </main>


        </>
    );
}

export default Home;