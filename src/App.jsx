
      
        

// // import React, { useEffect } from "react";
// // import { Route, Routes } from "react-router-dom";

// // import Home from "./page/Home/Home";
// // import Activity from "./page/Activity/Activity";
// // import Navbar from "./page/Navbar/Navbar";
// // import Protfolio from "./page/Protfolio/Protfolio";
// // import Wallet from "./page/Wallet/Wallet";
// // import Withdrawal from "./page/Withdrawal/Withdrawal";
// // import PaymentDetails from "./page/PaymentDetails/PaymentDetails";
// // import StockDetails from "./page/Stock Details/StockDetails";
// // import Watchlist from "./page/Watchlist/Watchlist";
// // import Profile from "./page/Profile/Profile";
// // import SearchCoin from "./page/Search/SearchCoin";
// // import Notfound from "./page/Notfound/Notfound";
// // import Auth from "./page/Auth/Auth";

// // import { useDispatch, useSelector } from "react-redux";
// // import { getUser } from "./page/Action/Action";

// // function App() {

// //   const { auth } = useSelector(state => state);
// //   const dispatch = useDispatch();

// //   console.log("auth----", auth);

// //   useEffect(() => {

// //     const token = auth.jwt || localStorage.getItem("jwt");

// //     if (token) {
// //       dispatch(getUser(token));
// //     }

// //   }, [auth.jwt, dispatch]);

// //   return (
// //     <>
// //       {auth.user ? (
// //         <div>

// //           <Navbar />

// //           <Routes>

// //             <Route path="/" element={<Home />} />
// //             <Route path="/protfolio" element={<Protfolio />} />
// //             <Route path="/activity" element={<Activity />} />
// //             <Route path="/wallet" element={<Wallet />} />
// //             <Route path="/withdrawal" element={<Withdrawal />} />
// //             <Route path="/payment-details" element={<PaymentDetails />} />
// //             <Route path="/market/:id" element={<StockDetails />} />
// //             <Route path="/watchlist" element={<Watchlist />} />
// //             <Route path="/profile" element={<Profile />} />
// //             <Route path="/search" element={<SearchCoin />} />
// //             <Route path="*" element={<Notfound />} />

// //           </Routes>

// //         </div>
// //       ) : (
// //         <Auth />
// //       )}
// //     </>
// //   );
// // }

// // export default App;












// import React, { useEffect } from "react";
// import { Route, Routes } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { getUser } from "./page/Action/Action";

// import Navbar from "./page/Navbar/Navbar";
// import Sidebar from "./page/Navbar/Sidebar"; // নিশ্চিত হোন এই পাথ ঠিক আছে
// import Home from "./page/Home/Home";
// import Auth from "./page/Auth/Auth";
// // বাকি ইমপোর্টগুলো আগের মতোই থাকবে...

// function App() {
//   const { auth } = useSelector(state => state);
//   const dispatch = useDispatch();

//   // useEffect(() => {
//   //   const token = localStorage.getItem("jwt");
//   //   if (token) {
//   //     dispatch(getUser(token));
//   //   }
//   // }, [auth.jwt, dispatch]);
//   useEffect(() => {
//   dispatch(getUser(auth.jwt || localStorage.getItem("jwt")));
// }, [auth.jwt]);

//   return (
//     <>
//       {auth.user ? (
//         <div className="min-h-screen">
//           <Navbar />
//           <div className="flex">
//             {/* Sidebar-কে এখানে বসানো হয়েছে */}
//             <div className="w-[20%] border-r h-[calc(100vh-64px)] sticky top-16">
//               <Sidebar />
//             </div>
            
//             <div className="flex-1 px-5">
//               <Routes>
//                 <Route path="/" element={<Home />} />
//                 <Route path="/protfolio" element={<Protfolio />} />
//                 <Route path="/activity" element={<Activity />} />
//                 <Route path="/wallet" element={<Wallet />} />
//                 <Route path="/withdrawal" element={<Withdrawal />} />
//                 <Route path="/payment-details" element={<PaymentDetails />} />
//                 <Route path="/market/:id" element={<StockDetails />} />
//                 <Route path="/watchlist" element={<Watchlist />} />
//                 <Route path="/profile" element={<Profile />} />
//                 <Route path="/search" element={<SearchCoin />} />
//                 <Route path="*" element={<Notfound />} />
//               </Routes>
//             </div>
//           </div>
//         </div>
//       ) : (
//         <Auth />
//       )}
//     </>
//   );
// }

// export default App;








import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "./page/Action/Action";

import Navbar from "./page/Navbar/Navbar";
import Sidebar from "./page/Navbar/Sidebar"; 
import Home from "./page/Home/Home";
import Auth from "./page/Auth/Auth";

// নিচের ইমপোর্টগুলো আপনার ফাইলে অবশ্যই থাকতে হবে
import Protfolio from './page/Protfolio/Protfolio';
import Activity from './page/Activity/Activity';
import Wallet from './page/Wallet/Wallet';
import Withdrawal from './page/Withdrawal/Withdrawal';
import PaymentDetails from './page/PaymentDetails/PaymentDetails';
import StockDetails from './page/Stock Details/StockDetails';
import Watchlist from './page/Watchlist/Watchlist';
import Profile from './page/Profile/Profile';
import SearchCoin from './page/Search/SearchCoin';
import Notfound from './page/Notfound/Notfound';

function App() {
  const { auth } = useSelector(state => state);
  const dispatch = useDispatch();

  useEffect(() => {
    const token = auth.jwt || localStorage.getItem("jwt");
    if (token) {
      dispatch(getUser(token));
    }
  }, [auth.jwt, dispatch]); // auth.jwt পরিবর্তন হলে এটি আবার চলবে
  // useEffect(() => {
  // const token = localStorage.getItem("jwt");
  // // যদি টোকেন থাকে এবং ইউজার ডাটা এখনো না থাকে, তবেই কল করুন
  // if (token && !auth.user) { 
  //   dispatch(getUser(token));
  // }
// }, [auth.jwt, auth.user, dispatch]);
  return (
    <>
      {auth.user ? (
        <div className="min-h-screen">
          <Navbar />
          <div className="flex">
            {/* <div className="w-[20%] border-r h-[calc(100vh-64px)] sticky top-16">
              <Sidebar />
            </div> */}
            
            <div className="flex-1 px-5">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/protfolio" element={<Protfolio />} />
                <Route path="/activity" element={<Activity />} />
                <Route path="/wallet" element={<Wallet />} />
                <Route path="/withdrawal" element={<Withdrawal />} />
                <Route path="/payment-details" element={<PaymentDetails />} />

                <Route path="/market/:id" element={<StockDetails />} />
                <Route path="/watchlist" element={<Watchlist />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/search" element={<SearchCoin />} />
                <Route path="*" element={<Notfound />} />
              </Routes>
            </div>
          </div>
        </div>
      ) : (
        <Auth />
      )}
    </>
  );
}
export default App;