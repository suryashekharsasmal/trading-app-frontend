// // import React from 'react'
// // import "./Auth.css"
// // const Auth=()=> {
// //   return (
// //     <div>

// //     </div>
// //   )
// // }
// //   export default Auth;

// import React from 'react'
// import "./Auth.css"
// import { Section } from 'lucide-react';
// import SingupFrom from './SingupFrom';
// import { Button } from 'tradingfrontend/src/components/ui/button';
// import ForgotPasswordFrom from './ForgotPasswordFrom';
// import SinginFrom from './SinginFrom';

// const Auth = () => {
//   return (
//     <div className="h-screen relative authContainer">
//       <div className=''>
//       <div className=''>

//       </div>
//       <h1 className=''>

//       </h1>

//        {location.pathname=="/signup" ?<Section>
//         <SingupFrom/>
//         <div className="flex items-center justify-center">
//             <span>
//                 have alrady account ?
//             </span>
//             <Button onClick={()=>navigate("/sigin")} variant="gost">
//                 singin
//             </Button>
//         </div>
//       </Section>
//       </div>
//       </section>):location.pathname=="/forgot-password" ?(
//   <Section>
//     <ForgotPasswordFrom/>

//   </Section>
//       ):(
//         <Section>
//             <SinginFrom/>
//         </Section>
//       )
// }
//     </div>
//   )
// }

// export default Auth;







// import React from 'react';
// import "./Auth.css";
// import { useLocation, useNavigate } from 'react-router-dom';
// import SingupFrom from './SingupFrom';
// import SinginFrom from './SinginFrom';
// import ForgotPasswordFrom from './ForgotPasswordFrom';
// import { Button } from '@/components/ui/button';

// const Auth = () => {
//     const location = useLocation();
//     const navigate = useNavigate();

//     return (
//         <div className="h-screen relative authContainer">
//             {/* Background Overlay */}
//             <div className='absolute top-0 right-0 left-0 bottom-0 bg-[#030712] bg-opacity-50'>
                
//                 {/* Glassmorphism Card */}
//                 <div className='bgBlure absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col justify-center items-center h-[38rem] w-[30rem] rounded-md z-50 bg-black bg-opacity-50 shadow-2xl shadow-white'>
                    
//                     <h1 className='text-6xl font-bold pb-9 text-white'>Sasmal Treading</h1>

//                     {location.pathname === "/signup" ? (
//                         <section className="w-full px-10">
//                             <SingupFrom />
//                             <div className="flex items-center justify-center mt-4">
//                                 <span className="text-gray-300">have already account?</span>
//                                 <Button onClick={() => navigate("/signin")} variant="ghost" className="text-white hover:bg-transparent">
//                                     signin
//                                 </Button>
//                             </div>
//                         </section>
//                     ) : location.pathname === "/forgot-password" ? (
//                         <section className="w-full px-10">
//                             <ForgotPasswordFrom />
//                             <div className="flex items-center justify-center mt-4 text-white">
//                                 <span>back to login?</span>
//                                 <Button onClick={() => navigate("/signin")} variant="ghost" className="text-white">
//                                     signin
//                                 </Button>
//                             </div>
//                         </section>
//                     ) : (
//                         <section className="w-full px-10">
//                             <SinginFrom />
//                             <div className="flex flex-col items-center justify-center mt-4 gap-2">
//                                 <div className="flex items-center">
//                                     <span className="text-gray-300">don't have account?</span>
//                                     <Button onClick={() => navigate("/signup")} variant="ghost" className="text-white">
//                                         signup
//                                     </Button>
//                                 </div>
//                                 <Button 
//                                     onClick={() => navigate("/forgot-password")} 
//                                     variant="outline" 
//                                     className="w-full py-5 text-white border-white hover:bg-white hover:text-black"
//                                 >
//                                     Forgot Password
//                                 </Button>
//                             </div>
//                         </section>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Auth;








import React from 'react';
import "./Auth.css";
import { useLocation, useNavigate } from 'react-router-dom';
import SingupFrom from './SingupFrom';
import SinginFrom from './SinginFrom';
import ForgotPasswordFrom from './ForgotPasswordFrom';
import { Button } from '@/components/ui/button';

const Auth = () => {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <div className="h-screen  authContainer">
            {/* পুরো স্ক্রিনের ওপর কালো আভা */}
            {/* <div className='absolute inset-0 bg-black/30'>
                
                {/* মাঝখানের ঝাপসা কার্ড (Glassmorphism) */}
                {/* <div className='bgBlure absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col justify-center items-center h-[38rem] w-[30rem] rounded-md z-50 bg-black bg-opacity-50 shadow-2xl shadow-white'>
                    
                    <h1 className='text-6xl font-bold pb-9 text-white'>Sasmal Treading</h1>  */}
    <div className="h-screen authContainer flex items-center justify-center">

<div className='bgBlure flex flex-col justify-center items-center h-[38rem] w-[30rem] rounded-md z-50 bg-black/40 shadow-2xl shadow-black'>

<h1 className='text-6xl font-bold pb-9 text-white'>
Sasmal Trading
</h1>
                    {/* ১. Signup লজিক */}
                    {location.pathname === "/signup" ? (
                        <section className="w-full px-10">
                            <SingupFrom />
                            <div className="flex items-center justify-center mt-4">
                                <span className="text-gray-300 font-semibold">have already account?</span>
                                <Button onClick={() => navigate("/signin")} variant="ghost" className="text-white hover:bg-transparent font-bold">
                                    signin
                                </Button>
                            </div>
                        </section>
                    ) 
                    /* ২. Forgot Password লজিক */
                    : location.pathname === "/forgot-password" ? (
                        <section className="w-full px-10">
                            <ForgotPasswordFrom />
                            <div className="flex items-center justify-center mt-4 text-white">
                                <span>back to login?</span>
                                <Button onClick={() => navigate("/signin")} variant="ghost" className="text-white font-bold">
                                    signin
                                </Button>
                            </div>
                        </section>
                    ) 
                    /* ৩. OTP/Two Step Verification (তোর স্ক্রিনশট অনুযায়ী) */
                    : location.pathname === "/two-step-verification" ? (
                        <section className="w-full px-10 text-white text-center">
                            <h2 className="text-2xl font-bold mb-5">Verify OTP</h2>
                            {/* এখানে তোর OTP ইনপুট বসবে */}
                            <Button onClick={() => navigate("/signin")} variant="ghost" className="text-white font-bold">
                                Back to Signin
                            </Button>
                        </section>
                    ) 
                    /* ৪. Signin (Default) লজিক */
                    : (
                        <section className="w-full px-10">
                            <SinginFrom />
                            <div className="flex flex-col items-center justify-center mt-4 gap-2">
                                <div className="flex items-center">
                                    <span className="text-gray-300 font-semibold">don't have account?</span>
                                    <Button onClick={() => navigate("/signup")} variant="ghost" className="text-white font-bold">
                                        signup
                                    </Button>
                                </div>
                                <Button 
                                    onClick={() => navigate("/forgot-password")} 
                                    variant="outline" 
                                    className="w-full py-5 text-white border-white hover:bg-white hover:text-black font-bold"
                                >
                                    Forgot Password
                                </Button>
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Auth;



