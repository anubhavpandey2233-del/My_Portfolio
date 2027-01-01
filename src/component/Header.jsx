import React, { useState } from 'react';

function Header(props) {

    const [theme, setTheme] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    const menuItem = [
        { name: 'Work', navigate: '#' },
        { name: 'Service', navigate: '#' },
        { name: 'Process', navigate: '#' },
        { name: 'About', navigate: '#' },
    ]


    return (

        <div className={theme ? 'dark ' : ''}>
            <header className='dark:text-white dark:bg-black py-10 '>



                <div className="container mx-auto flex justify-between items-center lg:px-6">
                    <div className='space-x-1'>
                        <span className='inline-block w-12 h-12 rounded-full text-[20px] bg-[#3D523D] text-white dark:bg-white dark:text-black py-2 px-[12px] font-bold'>
                            PP
                        </span>
                        <span className='font-black text-[#3D523D] text-[18px] dark:text-white transition duration-300'>Palak Pandey</span>
                    </div>

                    <nav className='hidden lg:block'>
                        <ul className='gap-8 flex'  >
                            {
                                menuItem?.map((v, i) => (
                                    <li className='text-[#3D523D] font-semibold dark:text-white'>
                                        <a href={v.href}>{v.name}</a>
                                    </li>
                                ))
                            }
                        </ul>
                    </nav>

                    <div >
                        <a href="#" className='lg:hidden' onClick={() => setMenuOpen(true)}>
                            <i class="fa-solid fa-bars"></i>
                        </a>

                        {
                            theme ?
                                <a href="#" onClick={() => setTheme((!theme))} className='text-[20px] mr-2 '>
                                    <i class="fa-solid fa-sun"></i>
                                </a> :
                                <a href="#" onClick={() => setTheme((!theme))} className='text-[20px]  mr-2 '>
                                    <i class="fa-solid fa-moon"></i>
                                </a>
                        }

                        <a href='#' className='hidden lg:inline-block py-2 px-4 rounded-[20px] bg-[#526D52] font-bold text-white items-center'>
                            Book a free call
                            <span className='inline-block rotate-45 ml-1 text-[12px]'> <i class="fa-solid fa-arrow-up"></i></span>
                        </a>


                        <nav className={`
                                transition duration-300
                                ${menuOpen ? 'translate-x-0' : 'translate-x-full'}  bg-[#526D52] w-1/2 h-full fixed top-0 right-0
                          `}>

                            <a href="#" className='text-white p-6 inline-block float-right' onClick={() => setMenuOpen(false)}>
                                <i class="fa-solid fa-xmark"></i>
                            </a>

                            <ul className='gap-10 p-8 text-white' >
                                {
                                    menuItem?.map((v, i) => (
                                        <li className='mt-4'>
                                            <a href={v.href}>{v.name}</a>
                                        </li>
                                    ))
                                }
                            </ul>

                            <a href='#' className=' lg:inline-block py-2 px-4 rounded-[20px] bg-white font-bold text-black items-center m-4'>
                                Book a free call
                                <span className='inline-block rotate-45 ml-1 text-[12px]'> <i class="fa-solid fa-arrow-up"></i></span>
                            </a>

                        </nav>

                    </div>
                </div>
            </header >
        </div >


    );
}

export default Header;