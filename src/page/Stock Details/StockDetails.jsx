// import React from 'react'

// function StockDetails() {
//   return (
//     <div>StockDetails</div>
//   )
// }

// export default StockDetails;



// import { BookmarkFilledIcon, DotIcon } from '@radix-ui/react-icons';
// import { BookmarkIcon } from 'lucide-react';
// import { Avatar } from 'radix-ui';
// import React from 'react'
// import { Button } from '@/components/ui/button';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"
// import Treadingfrom from './Treadingfrom';
// const StockDetails = () => {
//   return (
//     <div className='p-5 mt-5'>
//       <div className="flex justify-between">
//         <div className="flex gap-5 items-center">
//           <div>
//             <Avatar>
//               <AvterImage
//               src={
//                 ""
//               }
//               />
//             </Avatar>

//           </div>
//           <div>
//             <div className="flex items-center gap-2">
//               <p>BTC</p>
//               <DotIcon className="text-gray-400"/>
//               <p className="text-gray-400">Bitcoin</p>


//             </div>

//             <div className="flex items-end gap-2">
//               <p className="text-xl font-bold">789</p>
//               <p className="text-red-600">
//                 <span>-45546378.899</span>
//                 <span>(-0.675677)</span>
//               </p>
//             </div>
//           </div>
//         </div>
//          <div className="flex items-center gap-4">
//         <Button>
//           {true?(<BookmarkFilledIcon className="h-6 w-6"/>):(<BookmarkIcon className="h-6 w-6"/>)}
//         </Button>

//         <Dialog>
//   <DialogTrigger >
//     <Button size='lg'>Trade</Button>
//   </DialogTrigger>
//   <DialogContent>
//     <DialogHeader>
//       <DialogTitle>Are you absolutely sure?</DialogTitle>
     
//     </DialogHeader>
//     <Treadingfrom/>
//   </DialogContent>
// </Dialog>
// </div>
//       </div>
//       <h1 className='text-3xl font-bold'>Stock Details</h1>
//       <p>Viewing details for the selected asset.</p>
//     </div>
//   )
// }

// // এই লাইনটা না দিলে App.jsx ফাইল একে খুঁজে পাবে না
// export default StockDetails;








// import { BookmarkFilledIcon, DotIcon } from '@radix-ui/react-icons';
// import { BookmarkIcon } from 'lucide-react';
// import React, { useDebugValue, useEffect } from 'react';
// import { Button } from '@/components/ui/button';
// import { Avatar, AvatarImage } from "@/components/ui/avatar"; // Shadcn এর সঠিক ইমপোর্ট
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import Treadingfrom from './Treadingfrom';
// import StockChart from '../Home/StockChart';
// import { useDispatch, useSelector } from 'react-redux';
// import { useParams } from 'react-router-dom';
// import { fetchCoinDetails } from '../Auth/State/Coin/Actrion';
// import { store } from '../Auth/State/Store';

// const StockDetails = () => {
//   const {coin}=useSelector(store=>store)
// const dispatch=useDispatch()
// const {id}=useParams()

// useEffect(()=>{
//   dispatch(fetchCoinDetails({coinId:id,jwt:localStorage.getItem("jwt")}))
// },[id])
//   return (
//     <div className='p-5 mt-5'>
//       <div className="flex justify-between">
//         <div className="flex gap-5 items-center">
//           <div>
//             <Avatar>
//               {/* বানান ঠিক করা হয়েছে: AvterImage -> AvatarImage */}
//               <AvatarImage 
//                 src={
//                   coin.coinDetails?.image.large
//                 } 
//               />
//             </Avatar>
//           </div>
//           <div>
//             <div className="flex items-center gap-2">
//               <p className="font-bold">BTC</p>
//               <DotIcon className="text-gray-400"/>
//               <p className="text-gray-400">{coin.coinDetails?.name}</p>
//             </div>

//             <div className="flex items-end gap-2">
//               <p className="text-xl font-bold">
// ${coin.coinDetails?.market_data?.current_price?.usd}</p>
//               <p className="text-red-600">
//                 <span></span>
//                 <span className="ml-1">(-0.67%)</span>
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-4">
//           <Button variant="outline" size="icon">
//             {true ? (
//               <BookmarkFilledIcon className="h-6 w-6"/>
//             ) : (
//               <BookmarkIcon className="h-6 w-6"/>
//             )}
//           </Button>

//           <Dialog>
//             <DialogTrigger asChild>
//               <Button size='lg'>Trade</Button>
//             </DialogTrigger>
//             <DialogContent>
//               <DialogHeader>
//                 <DialogTitle className="text-center text-xl">Trading</DialogTitle>
//               </DialogHeader>
//               <Treadingfrom />
//             </DialogContent>
//           </Dialog>
//         </div>
//       </div>
      
//       {/* চার্ট বা অন্য ডিটেইলস এর জন্য জায়গা */}
//       <div>
//         <div className="mt-10">
//           <StockChart/>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default StockDetails;



// import { BookmarkFilledIcon, DotIcon } from '@radix-ui/react-icons';
// import { BookmarkIcon } from 'lucide-react';
// import React, { useEffect } from 'react';
// import { Button } from '@/components/ui/button';
// import { Avatar, AvatarImage } from "@/components/ui/avatar"; 
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import Treadingfrom from './Treadingfrom';
// import StockChart from '../Home/StockChart';
// import { useDispatch, useSelector } from 'react-redux';
// import { useParams } from 'react-router-dom';
// import { fetchCoinDetails } from '../Auth/State/Coin/Actrion';
// import { store } from '../Auth/State/Store';
// import { addItemToWatchlist } from '../Auth/State/Watchlist/Action';

// const StockDetails = () => {
//   // Redux state থেকে coinDetails নিচ্ছি
//   const { coin } = useSelector(state=>state);
//   // const coin = useSelector(state => state.coin);
  
//   // StockDetails.jsx এর ভেতর এটি পরিবর্তন করুন
// // const { coinDetails, loading } = useSelector(state => state.coin || {});
//   const dispatch = useDispatch();
//   const { id } = useParams();

//   // useEffect(() => {
//   //   dispatch(fetchCoinDetails({ coinId: id, jwt: localStorage.getItem("jwt") }));
//   // }, [id, dispatch]);
//   useEffect(() => {
//   if (!coin.coinDetails || coin.coinDetails.id !== id) {
//     dispatch(fetchCoinDetails({ coinId: id, jwt: localStorage.getItem("jwt") }));
//   }
// }, [id]);

//   // Loading চেক (যদি ডেটা না থাকে তবে কিছু দেখাবে না বা স্পিনার দেখাবে)
//   if (!coin.coinDetails) return <div className="p-10 text-center">Loading...</div>;

//   // const handleAddToWatchlist=()=>{
//   //   dispatch(addItemToWatchlist({coinId:coin.coinDetails?.id,jwt:localStorage.getItem("jwt")}))
//   // }
//   const handleAddToWatchlist = () => {
//   dispatch(addItemToWatchlist(
//     coin.coinDetails?.id,  // First parameter: coinId
//     localStorage.getItem("jwt")  // Second parameter: jwt
//   ));
// };
//   return (
//     <div className='p-5 mt-5'>
//       <div className="flex justify-between">
//         <div className="flex gap-5 items-center">
//           <div>
//             <Avatar>
//               <AvatarImage 
//                 src={coin.coinDetails?.image?.large} 
//               />
//             </Avatar>
//           </div>
//           <div>
//             <div className="flex items-center gap-2">
//               <p className="font-bold uppercase">{coin.coinDetails?.symbole}</p>
//               <DotIcon className="text-gray-400"/>
//               <p className="text-gray-400">{coin.coinDetails?.name}</p>
//             </div>

//             <div className="flex items-end gap-2">
//               {/* বর্তমান প্রাইস ডায়নামিক করা হয়েছে */}
//               <p className="text-xl font-bold">
//                 ${coin.coinDetails?.market_data?.current_price?.usd.toLocaleString()}
//               </p>
              
//               {/* প্রাইস চেঞ্জ কালার কন্ডিশনাল করা হয়েছে */}
//               <p className={coin.coinDetails?.market_data?.market_cap_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
//                 <span>{coin.coinDetails?.market_data?.market_cap_change_24h.toFixed(2)}</span>
//                 <span className="ml-1">
//                   ({coin.coinDetails?.market_data?.market_cap_change_percentage_24h.toFixed(2)}%)
//                 </span>
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-4">
//           <Button variant="outline" size="icon" onClick={handleAddToWatchlist}>
//             {true ? (
//               <BookmarkFilledIcon className="h-6 w-6"/>
//             ) : (
//               <BookmarkIcon className="h-6 w-6"/>
//             )}
//           </Button>

//           <Dialog>
//             <DialogTrigger asChild>
//               <Button size='lg'>Trade</Button>
//             </DialogTrigger>
//             <DialogContent>
//               <DialogHeader>
//                 <DialogTitle className="text-center text-xl">Trading</DialogTitle>
//               </DialogHeader>
//               <Treadingfrom />
//             </DialogContent>
//           </Dialog>
//         </div>
//       </div>
      
//       <div>
//         <div className="mt-10">
//           {/* চার্টের জন্য coinId পাস করা হচ্ছে যাতে সঠিক কয়েনের গ্রাফ আসে */}
//           <StockChart coinId={id}/>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default StockDetails;




































































import { BookmarkFilledIcon, DotIcon } from '@radix-ui/react-icons';
import { BookmarkIcon } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage } from "@/components/ui/avatar"; 
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Treadingfrom from './Treadingfrom';
import StockChart from '../Home/StockChart';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchCoinDetails } from '../Auth/State/Coin/Actrion';
import { addItemToWatchlist } from '../Auth/State/Watchlist/Action';

const StockDetails = () => {
  const { coin, watchlist } = useSelector(state => state);
  const dispatch = useDispatch();
  const { id } = useParams();
  
  // Check if coin is in watchlist
  const isInWatchlist = watchlist?.items?.some(item => item?.id === id) || false;

  useEffect(() => {
    if (!coin.coinDetails || coin.coinDetails.id !== id) {
      dispatch(fetchCoinDetails({ 
        coinId: id, 
        jwt: localStorage.getItem("jwt") 
      }));
    }
  }, [id, dispatch, coin.coinDetails]);

  if (!coin.coinDetails) return <div className="p-10 text-center">Loading...</div>;

  const handleAddToWatchlist = () => {
    console.log("Button clicked!");
    console.log("Coin ID:", coin.coinDetails?.id);
    console.log("JWT:", localStorage.getItem("jwt"));
    
    if (!coin.coinDetails?.id) {
      console.error("No coin ID found!");
      return;
    }
    
    if (!localStorage.getItem("jwt")) {
      console.error("No JWT found! User might not be logged in.");
      return;
    }
    
    dispatch(addItemToWatchlist(
      coin.coinDetails.id,
      localStorage.getItem("jwt")
    ));
  };

  return (
    <div className='p-5 mt-5'>
      <div className="flex justify-between">
        <div className="flex gap-5 items-center">
          <div>
            <Avatar>
              <AvatarImage 
                src={coin.coinDetails?.image?.large} 
              />
            </Avatar>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold uppercase">{coin.coinDetails?.symbol}</p>
              <DotIcon className="text-gray-400"/>
              <p className="text-gray-400">{coin.coinDetails?.name}</p>
            </div>

            <div className="flex items-end gap-2">
              <p className="text-xl font-bold">
                ${coin.coinDetails?.market_data?.current_price?.usd?.toLocaleString()}
              </p>
              
              <p className={coin.coinDetails?.market_data?.market_cap_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
                <span>{coin.coinDetails?.market_data?.market_cap_change_24h?.toFixed(2)}</span>
                <span className="ml-1">
                  ({coin.coinDetails?.market_data?.market_cap_change_percentage_24h?.toFixed(2)}%)
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={handleAddToWatchlist}>
            {isInWatchlist ? (
              <BookmarkFilledIcon className="h-6 w-6 text-yellow-500"/>
            ) : (
              <BookmarkIcon className="h-6 w-6"/>
            )}
          </Button>

          <Dialog>
            <DialogTrigger asChild>
              <Button size='lg'>Trade</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle className="text-center text-xl">Trading</DialogTitle>
              </DialogHeader>
              <Treadingfrom />
            </DialogContent>
          </Dialog>
        </div>
      </div>
      
      <div>
        <div className="mt-10">
          <StockChart coinId={id}/>
        </div>
      </div>
    </div>
  );
};

export default StockDetails;


















// import { BookmarkFilledIcon, DotIcon } from '@radix-ui/react-icons';
// import { BookmarkIcon } from 'lucide-react';
// import React, { useEffect, useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Avatar, AvatarImage } from "@/components/ui/avatar"; 
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import Treadingfrom from './Treadingfrom';
// import StockChart from '../Home/StockChart';
// import { useDispatch, useSelector } from 'react-redux';
// import { useParams } from 'react-router-dom';
// import { fetchCoinDetails } from '../Auth/State/Coin/Actrion';
// import { addItemToWatchlist } from '../Auth/State/Watchlist/Action';

// const StockDetails = () => {
//   const { coin } = useSelector(state => state);
//   const dispatch = useDispatch();
//   const { id } = useParams();
  
//   // Track if coin is in watchlist (you'll need to implement this)
//   const [isInWatchlist, setIsInWatchlist] = useState(false);

//   useEffect(() => {
//     if (!coin.coinDetails || coin.coinDetails.id !== id) {
//       dispatch(fetchCoinDetails({ 
//         coinId: id, 
//         jwt: localStorage.getItem("jwt") 
//       }));
//     }
//   }, [id, dispatch, coin.coinDetails]);

//   if (!coin.coinDetails) return <div className="p-10 text-center">Loading...</div>;

//   // const handleAddToWatchlist = () => {
//   //   dispatch(addItemToWatchlist(
//   //     coin.coinDetails?.id,  // ✅ Pass coinId as first parameter
//   //     localStorage.getItem("jwt")  // ✅ Pass jwt as second parameter
//   //   ));
//   // }

//   const handleAddToWatchlist = () => {
//   console.log("Button clicked!"); // Add this to check if click is working
//   console.log("Coin ID:", coin.coinDetails?.id);
//   console.log("JWT:", localStorage.getItem("jwt"));
  
//   if (!coin.coinDetails?.id) {
//     console.error("No coin ID found!");
//     return;
//   }
  
//   if (!localStorage.getItem("jwt")) {
//     console.error("No JWT found! User might not be logged in.");
//     return;
//   }
  
//   dispatch(addItemToWatchlist(
//     coin.coinDetails.id,
//     localStorage.getItem("jwt")
//   ));
// }

//   return (
//     <div className='p-5 mt-5'>
//       <div className="flex justify-between">
//         <div className="flex gap-5 items-center">
//           <div>
//             <Avatar>
//               <AvatarImage 
//                 src={coin.coinDetails?.image?.large} 
//               />
//             </Avatar>
//           </div>
//           <div>
//             <div className="flex items-center gap-2">
//               <p className="font-bold uppercase">{coin.coinDetails?.symbol}</p>
//               <DotIcon className="text-gray-400"/>
//               <p className="text-gray-400">{coin.coinDetails?.name}</p>
//             </div>

//             <div className="flex items-end gap-2">
//               <p className="text-xl font-bold">
//                 ${coin.coinDetails?.market_data?.current_price?.usd.toLocaleString()}
//               </p>
              
//               <p className={coin.coinDetails?.market_data?.market_cap_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
//                 <span>{coin.coinDetails?.market_data?.market_cap_change_24h?.toFixed(2)}</span>
//                 <span className="ml-1">
//                   ({coin.coinDetails?.market_data?.market_cap_change_percentage_24h?.toFixed(2)}%)
//                 </span>
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-4">
//           <Button variant="outline" size="icon" onClick={handleAddToWatchlist}>
//             {isInWatchlist ? (
//               <BookmarkFilledIcon className="h-6 w-6"/>
//             ) : (
//               <BookmarkIcon className="h-6 w-6"/>
//             )}
//           </Button>

//           <Dialog>
//             <DialogTrigger asChild>
//               <Button size='lg'>Trade</Button>
//             </DialogTrigger>
//             <DialogContent>
//               <DialogHeader>
//                 <DialogTitle className="text-center text-xl">Trading</DialogTitle>
//               </DialogHeader>
//               <Treadingfrom />
//             </DialogContent>
//           </Dialog>
//         </div>
//       </div>
      
//       <div>
//         <div className="mt-10">
//           <StockChart coinId={id}/>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default StockDetails;


// import { BookmarkFilledIcon, DotIcon } from '@radix-ui/react-icons';
// import { BookmarkIcon } from 'lucide-react';
// import React, { useEffect } from 'react';
// import { Button } from '@/components/ui/button';
// import { Avatar, AvatarImage } from "@/components/ui/avatar"; 
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import Treadingfrom from './Treadingfrom';
// import StockChart from '../Home/StockChart';
// import { useDispatch, useSelector } from 'react-redux';
// import { useParams } from 'react-router-dom';
// import { fetchCoinDetails } from '../Auth/State/Coin/Actrion';

// const StockDetails = () => {
//   const { coin } = useSelector(state => state);
//   const dispatch = useDispatch();
//   const { id } = useParams();

//   useEffect(() => {
//     dispatch(fetchCoinDetails({ coinId: id, jwt: localStorage.getItem("jwt") }));
//   }, [id, dispatch]);

//   // ১. সেফ চেক: যদি coinDetails একদম না থাকে বা লোড হচ্ছে
//   if (coin.loading) return <div className="p-10 text-center text-xl">Loading Data...</div>;

//   // ২. ডেটা স্ট্রাকচার সেফলি বের করে আনা (Destructuring with fallback)
//   const details = coin.coinDetails;
//   const currentPrice = details?.market_data?.current_price?.usd;
//   const priceChange = details?.market_data?.market_cap_change_percentage_24h;

//   return (
//     <div className='p-5 mt-5'>
//       <div className="flex justify-between">
//         <div className="flex gap-5 items-center">
//           <div>
//             <Avatar>
//               {/* ইমেজ না থাকলে যাতে ক্রাশ না করে */}
//               <AvatarImage 
//                 src={details?.image?.large || "https://via.placeholder.com/50"} 
//               />
//             </Avatar>
//           </div>
//           <div>
//             <div className="flex items-center gap-2">
//               <p className="font-bold uppercase">{details?.symbol || "N/A"}</p>
//               <DotIcon className="text-gray-400"/>
//               <p className="text-gray-400">{details?.name || "Loading..."}</p>
//             </div>

//             <div className="flex items-end gap-2">
//               <p className="text-xl font-bold">
//                 {/* প্রাইস ডায়নামিক এবং সেফ চেক */}
//                 ${currentPrice ? currentPrice.toLocaleString() : "0.00"}
//               </p>
              
//               <p className={priceChange > 0 ? "text-green-600" : "text-red-600"}>
//                 <span>{details?.market_data?.market_cap_change_24h?.toFixed(2) || "0.00"}</span>
//                 <span className="ml-1">
//                   ({priceChange?.toFixed(2) || "0.00"}%)
//                 </span>
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-4">
//           <Button variant="outline" size="icon">
//             <BookmarkIcon className="h-6 w-6"/>
//           </Button>

//           <Dialog>
//             <DialogTrigger asChild>
//               <Button size='lg'>Trade</Button>
//             </DialogTrigger>
//             <DialogContent>
//               <DialogHeader>
//                 <DialogTitle className="text-center text-xl">Trading</DialogTitle>
//               </DialogHeader>
//               <Treadingfrom />
//             </DialogContent>
//           </Dialog>
//         </div>
//       </div>
      
//       <div className="mt-10">
//           <StockChart coinId={id}/>
//       </div>
//     </div>
//   );
// }

// export default StockDetails;