

// import React from 'react'
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";

// const Coins = [
//   { id: "bitcoin", name: "Bitcoin", symbol: "btc", image: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png", total_volume: 48764805901, market_cap: 1430124544748, price_change_percentage_24h: 2.67, current_price: 56432.00 },
//   { id: "ethereum", name: "Ethereum", symbol: "eth", image: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png", total_volume: 30065778768, market_cap: 253426136697, price_change_percentage_24h: 3.08, current_price: 2450.50 },
//   { id: "tether", name: "Tether", symbol: "usdt", image: "https://coin-images.coingecko.com/coins/images/325/large/tether.png", total_volume: 60065778768, market_cap: 110426136697, price_change_percentage_24h: -0.01, current_price: 1.00 },
//   { id: "bnb", name: "BNB", symbol: "bnb", image: "https://coin-images.coingecko.com/coins/images/825/large/bnb.png", total_volume: 15065778768, market_cap: 85426136697, price_change_percentage_24h: 1.50, current_price: 580.20 },
//   { id: "solana", name: "Solana", symbol: "sol", image: "https://coin-images.coingecko.com/coins/images/4128/large/solana.png", total_volume: 25065778768, market_cap: 65426136697, price_change_percentage_24h: 5.40, current_price: 145.10 },
//   { id: "ripple", name: "XRP", symbol: "xrp", image: "https://coin-images.coingecko.com/coins/images/44/large/xrp.png", total_volume: 10065778768, market_cap: 35426136697, price_change_percentage_24h: -1.20, current_price: 0.60 },
//   { id: "dogecoin", name: "Dogecoin", symbol: "doge", image: "https://coin-images.coingecko.com/coins/images/5/large/dogecoin.png", total_volume: 5065778768, market_cap: 20426136697, price_change_percentage_24h: 10.15, current_price: 0.15 }
// ];


// function Withdrawal() {
//   return (
//      <div className="pb-5 lg:px-20">
//           <h1 className="font-bold text-3xl pb-5">Withdrawal</h1>
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead className="py-5">Date</TableHead>
//                 <TableHead>Method</TableHead>
//                 <TableHead>Amount</TableHead>
                
//                 <TableHead className="text-right">Status</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {Coins.map((coin) => (
//                 <TableRow key={coin.id} className="hover:bg-slate-50 cursor-pointer">
//                   {/* Date & Time */}
//                   <TableCell>
//                     <p>2026/23/3</p>
//                     <p className="text-gray-400">12:50:30</p>
//                   </TableCell>
    
//                   {/* Trading pair
//                   <TableCell className="font-medium flex items-center gap-3">
//                     <Avatar className="h-8 w-8">
//                       <AvatarImage src={coin.image} alt={coin.name} />
//                     </Avatar>
//                     <span>{coin.name}</span>
//                   </TableCell> */}
    
//                   {/* Buy price (Using symbol as placeholder) */}
//                   {/* <TableCell className="uppercase text-muted-foreground">
//                     {coin.symbol}
//                   </TableCell> */}
    
//                   {/* Sell Price (Using total_volume as placeholder) */}
//                   <TableCell>${coin.total_volume.toLocaleString()}</TableCell>
    
//                   {/* Order Type (Using market_cap as placeholder) */}
//                   <TableCell>${coin.market_cap.toLocaleString()}</TableCell>
    
//                   {/* Profit/Loss */}
//                   <TableCell className={`text-right ${coin.price_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}`}>
//                     {coin.price_change_percentage_24h?.toFixed(2)}%
//                   </TableCell>
    
//                   {/* Value */}
//                   <TableCell className="text-right font-bold">
//                     ${coin.current_price.toLocaleString()}
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </div>
//   )
// }

// export default Withdrawal;
















// import React, { useEffect } from 'react'
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { useDispatch, useSelector } from 'react-redux';
// import { getWithdrawalHistory } from '../Auth/State/Withdrawal/Action';

// const Coins = [
//   { id: "bitcoin", name: "Bitcoin", symbol: "btc", image: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png", total_volume: 48764805901, market_cap: 1430124544748, price_change_percentage_24h: 2.67, current_price: 56432.00 },
//   { id: "ethereum", name: "Ethereum", symbol: "eth", image: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png", total_volume: 30065778768, market_cap: 253426136697, price_change_percentage_24h: 3.08, current_price: 2450.50 },
//   { id: "tether", name: "Tether", symbol: "usdt", image: "https://coin-images.coingecko.com/coins/images/325/large/tether.png", total_volume: 60065778768, market_cap: 110426136697, price_change_percentage_24h: -0.01, current_price: 1.00 },
// ];

// const Withdrawal=()=> {


//   const dispatch=useDispatch();
//   const {wallet,Withdrawal}=useSelector(store=>store)


//   useEffect(()=>{
//     dispatch(getWithdrawalHistory(localStorage.getItem("jwt")))
//   },[])
//   return (
//     <div className="pb-5 lg:px-20">
//       <h1 className="font-bold text-3xl pb-5">Withdrawal</h1>
//       <Table className="border-t border-gray-800">
//         <TableHeader>
//           <TableRow>
//             <TableHead className="py-5">Date</TableHead>
//             <TableHead>Method</TableHead>
//             <TableHead>Amount</TableHead>
//             <TableHead className="text-right">Status</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {Withdrawal.history.map((coin, index) => (
//             <TableRow key={index} className="hover:bg-slate-900 cursor-pointer border-gray-800">
//               {/* Date & Time Column */}
//               <TableCell className="py-4">
//                 <p>2026/03/14</p>
//                 <p className="text-gray-400 text-sm">12:50:30</p>
//               </TableCell>

//               {/* Method Column */}
//               <TableCell>
//                 Bank Transfer
//               </TableCell>

//               {/* Amount Column */}
//               <TableCell>
//                 ${coin.current_price.toLocaleString()}
//               </TableCell>

//               {/* Status Column */}
//               <TableCell className="text-right">
//                 <span className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-sm font-medium">
//                   Success
//                 </span>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </div>
//   )
// }

// export default Withdrawal;






import React, { useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDispatch, useSelector } from 'react-redux';
import { getWithdrawalHistory } from '../Auth/State/Withdrawal/Action';

const Withdrawal = () => {
  const dispatch = useDispatch();
  // store.withdrawal থেকে ডাটা নেওয়া হচ্ছে (w ছোট হাতের হওয়া নিরাপদ)
  const { withdrawal } = useSelector(store => store);

  useEffect(() => {
    dispatch(getWithdrawalHistory(localStorage.getItem("jwt")));
  }, [dispatch]);

  return (
    <div className="pb-5 lg:px-20">
      <h1 className="font-bold text-3xl pb-5">Withdrawal History</h1>
      <Table className="border-t border-gray-800">
        <TableHeader>
          <TableRow>
            <TableHead className="py-5">Date & Time</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead className="text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* রিডাক্স স্টোর থেকে history ম্যাপ করা হচ্ছে */}
          {withdrawal.history.map((item, index) => (
            <TableRow key={index} className="hover:bg-slate-900 cursor-pointer border-gray-800">
              
              {/* Date & Time Column - Backend থেকে আসা date ব্যবহার করে */}
              <TableCell className="py-4">
                <p>{new Date(item.date).toLocaleDateString()}</p>
                <p className="text-gray-400 text-sm">
                   {new Date(item.date).toLocaleTimeString()}
                </p>
              </TableCell>

              {/* Method Column */}
              <TableCell>
                Bank Transfer
              </TableCell>

              {/* Amount Column - dynamic amount */}
              <TableCell>
                ${item.amount.toLocaleString()}
              </TableCell>

              {/* Status Column - dynamic status color */}
              <TableCell className="text-right">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  item.status === "SUCCESS" || item.status === "PROCEED" 
                  ? "bg-green-500/10 text-green-500" 
                  : "bg-orange-500/10 text-orange-500"
                }`}>
                  {item.status}
                </span>
              </TableCell>
              
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default Withdrawal;