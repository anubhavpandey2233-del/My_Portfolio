
import React from 'react';

function Footer() {
    return (

        <footer className="bg-[#EDF4ED] dark:bg-[#202B23] border-t border-[#B9CCB9] dark:border-[#405343] pt-12 pb-6 px-4 sm:px-8">

            <div className="container mx-auto">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">

                    {/* Logo & About */}

                    <div>

                        <div className="flex items-center gap-3 mb-5">

                            <span className="w-12 h-12 rounded-full text-xl bg-[#3D523D] text-white flex items-center justify-center font-bold">
                                PP
                            </span>

                            <h2 className="font-black text-xl text-[#3D523D] dark:text-white">
                                Palak Pandey
                            </h2>

                        </div>

                        <p className="text-[#596B59] dark:text-gray-300 leading-7 max-w-sm">
                            Passionate Full Stack Developer, creating modern,
                            responsive and user-friendly web applications.
                        </p>

                    </div>


                    {/* Quick Links */}

                    <div>

                        <h3 className="text-xl font-bold text-[#3D523D] dark:text-white mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-[#596B59] dark:text-gray-300">

                            <li>
                                <a href="#home" className="hover:text-[#719675] transition">
                                    Home
                                </a>
                            </li>

                            <li>
                                <a href="#about" className="hover:text-[#719675] transition">
                                    About
                                </a>
                            </li>

                            <li>
                                <a href="#skills" className="hover:text-[#719675] transition">
                                    Skills
                                </a>
                            </li>

                            <li>
                                <a href="#projects" className="hover:text-[#719675] transition">
                                    Projects
                                </a>
                            </li>

                            <li>
                                <a href="#contact" className="hover:text-[#719675] transition">
                                    Contact
                                </a>
                            </li>

                        </ul>

                    </div>


                    {/* Connect */}

                    <div>

                        <h3 className="text-xl font-bold text-[#3D523D] dark:text-white mb-5">
                            Let's Connect
                        </h3>

                        <p className="text-[#596B59] dark:text-gray-300 mb-5">
                            Let's connect and create something amazing together!
                        </p>

                        <div className="flex gap-3">

                            <a href="#" className="w-11 h-11 rounded-xl bg-[#3D523D] text-white flex items-center justify-center text-xl hover:bg-[#719675] hover:-translate-y-1 transition">
                                <i className="fa-brands fa-github"></i>
                            </a>

                            <a href="#" className="w-11 h-11 rounded-xl bg-[#3D523D] text-white flex items-center justify-center text-xl hover:bg-[#719675] hover:-translate-y-1 transition">
                                <i className="fa-brands fa-linkedin-in"></i>
                            </a>

                            <a href="#" className="w-11 h-11 rounded-xl bg-[#3D523D] text-white flex items-center justify-center text-xl hover:bg-[#719675] hover:-translate-y-1 transition">
                                <i className="fa-brands fa-instagram"></i>
                            </a>

                        </div>

                    </div>

                </div>


                {/* Bottom Footer */}

                <div className="border-t border-[#B9CCB9] dark:border-[#405343] pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">


                    <p className="text-sm text-[#596B59] dark:text-gray-300">
                        © 2027 Palak Pandey. All Rights Reserved.
                    </p>

                    <p className="text-sm font-semibold text-[#3D523D] dark:text-white">
                        Designed & Built with by Palak
                    </p>

                </div>

            </div>

        </footer>

    );
}

export default Footer;
