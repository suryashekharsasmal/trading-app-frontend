// // import React from "react";
// // import { Button } from "@/components/ui/button";
// // import { SheetClose } from "@/components/ui/sheet";
// // import { 
// //   HomeIcon, 
// //   DashboardIcon, 
// //   BookmarkIcon, 
// //   ActivityLogIcon, // Ensure this exists or use Activity
// //   WalletIcon, 
// //   CreditCardIcon, 
// //   PersonIcon, 
// //   ExitIcon 
// // } from "@radix-ui/react-icons";

// // import React from "react";
// // import { Button } from "@/components/ui/button";
// // import { SheetClose } from "@/components/ui/sheet";
// // import { 
// //   HomeIcon, 
// //   DashboardIcon, 
// //   BookmarkIcon, 
// //   ActivityLogIcon, 
// //   WalletIcon, // WalletIcon এর বদলে এটি বা অন্যটি ব্যবহার করুন যদি WalletIcon না পায়
// //   CreditCardIcon,    // CreditCardIcon এর সঠিক নাম হলো CardStackIcon
// //   PersonIcon, 
// //   ExitIcon 
// // } from "@radix-ui/react-icons";

// // const menu = [
// //   { name: "Home", path: "/", icon: <HomeIcon className="h-6 w-6" /> },
// //   { name: "Portfolio", path: "/portfolio", icon: <DashboardIcon className="h-6 w-6" /> },
// //   { name: "Watchlist", path: "/watchlist", icon: <BookmarkIcon className="h-6 w-6" /> },
// //   { name: "Activity", path: "/activity", icon: <ActivityLogIcon className="h-6 w-6" /> },
// //   { name: "Wallet", path: "/wallet", icon: <WalletIcon className="h-6 w-6" /> },
// //   { name: "Withdrawal", path: "/withdrawal", icon: <CreditCardIcon className="h-6 w-6" /> },
// //   { name: "Profile", path: "/profile", icon: <PersonIcon className="h-6 w-6" /> },
// //   { name: "Logout", path: "/", icon: <ExitIcon className="h-6 w-6" /> },
// // ];

// // const Sidebar = () => {
// //   return (
// //     <div className="mt-10 space-y-5">
// //       {menu.map((item) => (
// //         <div key={item.name}>
// //           <SheetClose className="w-full">
// //             <Button
// //               variant="outline"
// //               className="flex items-center gap-5 py-6 w-full justify-start px-5"
// //             >
// //               <span className="w-8">{item.icon}</span>
// //               <p>{item.name}</p>
// //             </Button>
// //           </SheetClose>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // };

// // export default Sidebar;




// // import React from "react";
// // import { Button } from "@/components/ui/button";
// // import { SheetClose } from "@/components/ui/sheet";
// // import { 
// //   HomeIcon, 
// //   DashboardIcon, 
// //   BookmarkIcon, 
// //   ActivityLogIcon, 
// //   AccessibilityIcon, // WalletIcon এর বদলে
// //   CardStackIcon,    // CreditCardIcon এর বদলে সঠিক নাম
// //   PersonIcon, 
// //   ExitIcon 
// // } from "@radix-ui/react-icons";
// // import { useNavigate } from "react-router-dom";
// // import { useDispatch } from "react-redux";
// // import { logout } from "../Action/Action";

// // const menu = [
// //   { name: "Home", path: "/", icon: <HomeIcon className="h-6 w-6" /> },
// //   { name: "Protfolio", path: "/protfolio", icon: <DashboardIcon className="h-6 w-6" /> },
// //   { name: "Watchlist", path: "/watchlist", icon: <BookmarkIcon className="h-6 w-6" /> },
// //   { name: "Activity", path: "/activity", icon: <ActivityLogIcon className="h-6 w-6" /> },
// //   { name: "Wallet", path: "/wallet", icon: <AccessibilityIcon className="h-6 w-6" /> },
// //   { name: "payment-details", path: "/payment-details", icon: <CardStackIcon className="h-6 w-6" /> },
// //    { name: "Withdrawal", path: "/withdrawal", icon: <CardStackIcon className="h-6 w-6" /> },
// //   { name: "Profile", path: "/profile", icon: <PersonIcon className="h-6 w-6" /> },
// //   { name: "Logout", path: "/", icon: <ExitIcon className="h-6 w-6" /> },
// // ];

// // const Sidebar = () => {
// //   const navigate=useNavigate();
// //   const dispatch=useDispatch();
// //   const handleLogout=()=>{
// //    dispatch(logout())
// //   }
// //   return (
// //     <div className="mt-10 space-y-5 h-[calc(100vh-150px)] overflow-y-auto pr-2 custom-scrollbar">
// //       {menu.map((item) => (
// //         <div key={item.name}>
// //           <SheetClose asChild className="w-full">
// //             <Button
// //               variant="outline"
// //               className="flex items-center gap-5 py-6 w-full justify-start px-5"
// //               onClick={()=> {navigate(item.path)
// //                 if(item.name=="Logout"){
// //                   handleLogout()
// //                 }
// //               }}
// //             >
// //               <span className="w-8">{item.icon}</span>
// //               <p>{item.name}</p>
// //             </Button>
// //           </SheetClose>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // };

// // export default Sidebar;







// import React from "react";
// import { Button } from "@/components/ui/button";
// import { 
//   HomeIcon, 
//   DashboardIcon, 
//   BookmarkIcon, 
//   ActivityLogIcon, 
//   AccessibilityIcon,
//   CardStackIcon,
//   PersonIcon, 
//   ExitIcon 
// } from "@radix-ui/react-icons";
// import { useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { logout } from "../Action/Action";

// const menu = [
//   { name: "Home", path: "/", icon: <HomeIcon className="h-6 w-6" /> },
//   { name: "Protfolio", path: "/protfolio", icon: <DashboardIcon className="h-6 w-6" /> },
//   { name: "Watchlist", path: "/watchlist", icon: <BookmarkIcon className="h-6 w-6" /> },
//   { name: "Activity", path: "/activity", icon: <ActivityLogIcon className="h-6 w-6" /> },
//   { name: "Wallet", path: "/wallet", icon: <AccessibilityIcon className="h-6 w-6" /> },
//   { name: "payment-details", path: "/payment-details", icon: <CardStackIcon className="h-6 w-6" /> },
//   { name: "Withdrawal", path: "/withdrawal", icon: <CardStackIcon className="h-6 w-6" /> },
//   { name: "Profile", path: "/profile", icon: <PersonIcon className="h-6 w-6" /> },
//   { name: "Logout", path: "/", icon: <ExitIcon className="h-6 w-6" /> },
// ];

// const Sidebar = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const handleLogout = () => {
//     dispatch(logout());
//   };

//   return (
//     <div className="mt-10 space-y-5 h-[calc(100vh-150px)] overflow-y-auto pr-2 custom-scrollbar">
//       {menu.map((item) => (
//         <div key={item.name}>
          
//           {/* ❌ SheetClose REMOVE */}
//           {/* ✅ Direct Button use */}

//           <Button
//             variant="outline"
//             className="flex items-center gap-5 py-6 w-full justify-start px-5"
//             onClick={() => {
//               navigate(item.path);
//               if (item.name === "Logout") {
//                 handleLogout();
//               }
//             }}
//           >
//             <span className="w-8">{item.icon}</span>
//             <p>{item.name}</p>
//           </Button>

//         </div>
//       ))}
//     </div>
//   );
// };

// export default Sidebar;


import React from "react";
import { Button } from "@/components/ui/button";
import { 
  HomeIcon, 
  DashboardIcon, 
  BookmarkIcon, 
  ActivityLogIcon, 
  AccessibilityIcon,
  CardStackIcon,
  PersonIcon, 
  ExitIcon 
} from "@radix-ui/react-icons";
import { useNavigate} from "react-router-dom"; // useLocation যোগ করা হয়েছে
import { useDispatch } from "react-redux";
import { logout } from "../Action/Action";

const menu = [
  { name: "Home", path: "/", icon: <HomeIcon className="h-6 w-6" /> },
  { name: "Portfolio", path: "/protfolio", icon: <DashboardIcon className="h-6 w-6" /> },
  { name: "Watchlist", path: "/watchlist", icon: <BookmarkIcon className="h-6 w-6" /> },
  { name: "Activity", path: "/activity", icon: <ActivityLogIcon className="h-6 w-6" /> },
  { name: "Wallet", path: "/wallet", icon: <AccessibilityIcon className="h-6 w-6" /> },
  { name: "Payment Details", path: "/payment-details", icon: <CardStackIcon className="h-6 w-6" /> },
  { name: "Withdrawal", path: "/withdrawal", icon: <CardStackIcon className="h-6 w-6" /> },
  { name: "Profile", path: "/profile", icon: <PersonIcon className="h-6 w-6" /> },
  { name: "Logout", path: "/logout", icon: <ExitIcon className="h-6 w-6" /> }, // Path পরিবর্তন করা হয়েছে
];

const Sidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
 // বর্তমানে কোন পেজে আছেন তা দেখার জন্য

  const handleAction = (item) => {
    if (item.name === "Logout") {
      dispatch(logout());
      navigate("/");
    } else {
      navigate(item.path);
    }
  };

  return (
    <div className="mt-10 space-y-5 h-[calc(100vh-150px)] overflow-y-auto pr-2 custom-scrollbar">
      {menu.map((item) => (
        <div key={item.name}>
          <Button
            variant={location.pathname === item.path ? "default" : "outline"} // Active পেজ হাইলাইট হবে
            className="flex items-center gap-5 py-6 w-full justify-start px-5 transition-all"
            onClick={() => handleAction(item)}
          >
            <span className="w-8">{item.icon}</span>
            <p className="capitalize">{item.name}</p>
          </Button>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;