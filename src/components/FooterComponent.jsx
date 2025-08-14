import React from 'react'

function FooterComponent() {
    return (
        <>
            <div>
                <footer class="bg-gray-900   py-8 text-sm sticky bottom-0 z-10">
                    <div className="pb-10 pt-6 w-[90%] mx-auto text-white flex gap-8 flex-wrap">
                        <div className="lg:w-[23%]  md:w-[30%] sm:w-[50%] w-[100%]  flex flex-col gap-3 rounded bg-gray-800 p-6 ">
                            <div className="font-extrabold tracking-tight text-lg">FlockByAhmed</div>
                            <p><strong>Email:</strong> support@foodify.com</p>
                            <p><strong>Phone:</strong> +92 3228354075</p>
                            <p><strong>Address:</strong> Barkat market Lahore</p>
                        </div>
                        <div className="lg:w-[23%]  md:w-[30%] sm:w-[50%] w-[100%]  flex flex-col gap-3 rounded bg-gray-800 p-6">
                            <h2 className='text-xl'>
                                Services
                            </h2>
                            <ul className='mt-4'>
                                <li className="text-white">1</li>
                                <li className="text-white">1</li>
                                <li className="text-white">1</li>
                                <li className="text-white">1</li>
                            </ul>
                        </div>
                        <div className="lg:w-[23%]  md:w-[30%] sm:w-[50%] w-[100%]  flex flex-col gap-3 rounded bg-gray-800 p-6">
                            <h2 className='text-xl'>
                                Comppany
                            </h2>
                           <ul className='mt-4'>
                                <li className="text-white">1</li>
                                <li className="text-white">1</li>
                                <li className="text-white">1</li>
                                <li className="text-white">1</li>
                            </ul>
                        </div>
                        <div className="lg:w-[23%]  md:w-[30%] sm:w-[50%] w-[100%] flex flex-col gap-3 rounded bg-gray-800 p-6">
                            <h2 className='text-xl'>
                                Resource
                            </h2>
                            <ul className='mt-4'>
                                <li className="text-white">1</li>
                                <li className="text-white">1</li>
                                <li className="text-white">1</li>
                                <li className="text-white">1</li>
                            </ul>
                        </div>
                    </div>

                    <hr className='mb-4 bg-gray-100' />
                    <div className="text-center text-gray-400">
                        © 2025 <span class="text-white text-center font-semibold">FlockByAhmed</span>. All rights reserved.
                    </div>
                </footer>

            </div>
        </>
    )
}

export default FooterComponent