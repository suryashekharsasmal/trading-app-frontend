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
// // import { Button } from "@/components/ui/button";  // path ঠিক করলাম
// // import { BookmarkFilledIcon } from '@radix-ui/react-icons';\
// const Coins = [
//   { id: "bitcoin", name: "Bitcoin", symbol: "btc", image: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png", total_volume: 48764805901, market_cap: 1430124544748, price_change_percentage_24h: 2.67, current_price: 56432.00 },
//   { id: "ethereum", name: "Ethereum", symbol: "eth", image: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png", total_volume: 30065778768, market_cap: 253426136697, price_change_percentage_24h: 3.08, current_price: 2450.50 },
//   { id: "tether", name: "Tether", symbol: "usdt", image: "https://coin-images.coingecko.com/coins/images/325/large/tether.png", total_volume: 60065778768, market_cap: 110426136697, price_change_percentage_24h: -0.01, current_price: 1.00 },
//   { id: "bnb", name: "BNB", symbol: "bnb", image: "https://coin-images.coingecko.com/coins/images/825/large/bnb.png", total_volume: 15065778768, market_cap: 85426136697, price_change_percentage_24h: 1.50, current_price: 580.20 },
//   { id: "solana", name: "Solana", symbol: "sol", image: "https://coin-images.coingecko.com/coins/images/4128/large/solana.png", total_volume: 25065778768, market_cap: 65426136697, price_change_percentage_24h: 5.40, current_price: 145.10 },
//   { id: "ripple", name: "XRP", symbol: "xrp", image: "https://coin-images.coingecko.com/coins/images/44/large/xrp.png", total_volume: 10065778768, market_cap: 35426136697, price_change_percentage_24h: -1.20, current_price: 0.60 },
//   { id: "dogecoin", name: "Dogecoin", symbol: "doge", image: "https://coin-images.coingecko.com/coins/images/5/large/dogecoin.png", total_volume: 5065778768, market_cap: 20426136697, price_change_percentage_24h: 10.15, current_price: 0.15 }
// ];
// function Activity() {
//   return (
//   <div className="pb-5 lg:px-20">
//                 <h1 className="font-bold text-3xl pb-5">Activity</h1>
//                 <Table>
//                     <TableHeader>
//                         <TableRow>
//                             <TableHead className="py-5">Date & Time</TableHead>
//                             <TableHead>Trading pair</TableHead>
//                             <TableHead>Buy price</TableHead>
//                             <TableHead>Sell Price</TableHead>
//                             <TableHead>Order Type</TableHead>
//                             <TableHead className="text-right">Profit/Loss</TableHead>
//                             <TableHead className="text-right">Value</TableHead>  {/* duplicate সরিয়ে ACTION দিলাম */}
//                         </TableRow>
//                     </TableHeader>
//                     <TableBody>
//                         {Coins.map((coin) => (
//                             <TableRow key={coin.id} className="hover:bg-slate-50 cursor-pointer">
//                               <TableCell>
//                                 <p>2026/23/3</p>
//                                 <p className="text-gray-400">12:50:30</p>
//                               </TableCell>
//                                 <TableCell className="font-medium flex items-center gap-3">
//                                     <Avatar className="h-8 w-8">
//                                         <AvatarImage src={coin.image} alt={coin.name} />
//                                     </Avatar>
//                                     <span>{coin.name}</span>
//                                 </TableCell>
//                                 <TableCell className="uppercase text-muted-foreground">{coin.symbol}</TableCell>
//                                 <TableCell>${coin.total_volume.toLocaleString()}</TableCell>
//                                 <TableCell>${coin.market_cap.toLocaleString()}</TableCell>
//                                 <TableCell className={coin.price_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
//                                     {coin.price_change_percentage_24h?.toFixed(2)}%
//                                 </TableCell>
//                                 <TableCell className="text-right font-bold">
//                                     ${coin.current_price.toLocaleString()}
//                                 </TableCell>
//                                 <TableCell className="text-right">
//                                     {/* <Button 
//                                         onClick={() => handleRemoveToWatchlist(coin.id)}  // coin.id ব্যবহার করলাম
//                                         variant="ghost"
//                                         size="icon"
//                                         className="text-red-500 hover:text-red-700"
//                                     >
//                                         <BookmarkFilledIcon className="h-5 w-5" />
//                                     </Button> */}
//                                 </TableCell>
//                             </TableRow>
//                         ))}
//                     </TableBody>
//                 </Table>
//            </div>
//   )
// }

// export default Activity;








// import React, { useEffect } from 'react'
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { useDispatch, useSelector } from 'react-redux';
// import { getAllOrdersForUser } from '../Auth/State/Order/Action';
// import { store } from '../Auth/State/Store';

// const Coins = [
//   { id: "bitcoin", name: "Bitcoin", symbol: "btc", image: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png", total_volume: 48764805901, market_cap: 1430124544748, price_change_percentage_24h: 2.67, current_price: 56432.00 },
//   { id: "ethereum", name: "Ethereum", symbol: "eth", image: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png", total_volume: 30065778768, market_cap: 253426136697, price_change_percentage_24h: 3.08, current_price: 2450.50 },
//   { id: "tether", name: "Tether", symbol: "usdt", image: "https://coin-images.coingecko.com/coins/images/325/large/tether.png", total_volume: 60065778768, market_cap: 110426136697, price_change_percentage_24h: -0.01, current_price: 1.00 },
//   { id: "bnb", name: "BNB", symbol: "bnb", image: "https://coin-images.coingecko.com/coins/images/825/large/bnb.png", total_volume: 15065778768, market_cap: 85426136697, price_change_percentage_24h: 1.50, current_price: 580.20 },
//   { id: "solana", name: "Solana", symbol: "sol", image: "https://coin-images.coingecko.com/coins/images/4128/large/solana.png", total_volume: 25065778768, market_cap: 65426136697, price_change_percentage_24h: 5.40, current_price: 145.10 },
//   { id: "ripple", name: "XRP", symbol: "xrp", image: "https://coin-images.coingecko.com/coins/images/44/large/xrp.png", total_volume: 10065778768, market_cap: 35426136697, price_change_percentage_24h: -1.20, current_price: 0.60 },
//   { id: "dogecoin", name: "Dogecoin", symbol: "doge", image: "https://coin-images.coingecko.com/coins/images/5/large/dogecoin.png", total_volume: 5065778768, market_cap: 20426136697, price_change_percentage_24h: 10.15, current_price: 0.15 }
// ];

// const Activity=()=> {
//   const dispatch=useDispatch()
//   const {order}=useSelector(store=>store)

//   useEffect(()=>{
//     dispatch(getAllOrdersForUser({jwt:localStorage.getItem("jwt")}));
//   },[]);
//   return (
//     <div className="pb-5 lg:px-20">
//       <h1 className="font-bold text-3xl pb-5">Activity</h1>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead className="py-5">Date & Time</TableHead>
//             <TableHead>Trading pair</TableHead>
//             <TableHead>Buy price</TableHead>
//             <TableHead>Sell Price</TableHead>
//             <TableHead>Order Type</TableHead>
//             <TableHead className="text-right">Profit/Loss</TableHead>
//             <TableHead className="text-right">Value</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {order.orders.map((coin) => (
//             <TableRow key={coin.id} className="hover:bg-slate-50 cursor-pointer">
//               {/* Date & Time */}
//               <TableCell>
//                 <p>2026/23/3</p>
//                 <p className="text-gray-400">12:50:30</p>
//               </TableCell>

//               {/* Trading pair */}
//               <TableCell className="font-medium flex items-center gap-3">
//                 <Avatar className="h-8 w-8">
//                   <AvatarImage src={coin.image} alt={coin.name} />
//                 </Avatar>
//                 <span>{coin.name}</span>
//               </TableCell>

//               {/* Buy price (Using symbol as placeholder) */}
//               <TableCell className="uppercase text-muted-foreground">
//                 {coin.symbol}
//               </TableCell>

//               {/* Sell Price (Using total_volume as placeholder) */}
//               <TableCell>${coin.total_volume.toLocaleString()}</TableCell>

//               {/* Order Type (Using market_cap as placeholder) */}
//               <TableCell>${coin.market_cap.toLocaleString()}</TableCell>

//               {/* Profit/Loss */}
//               <TableCell className={`text-right ${coin.price_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}`}>
//                 {coin.price_change_percentage_24h?.toFixed(2)}%
//               </TableCell>

//               {/* Value */}
//               <TableCell className="text-right font-bold">
//                 ${coin.current_price.toLocaleString()}
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </div>
//   )
// }

// export default Activity;















// import React, { useEffect } from 'react';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { useDispatch, useSelector } from 'react-redux';
// import { getAllOrdersForUser } from '../Auth/State/Order/Action';

// const Activity = () => {
//   const dispatch = useDispatch();
//   const { order, loading } = useSelector(store => store);
  
//   useEffect(() => {
//     const jwt = localStorage.getItem("jwt");
//     if (jwt) {
//       dispatch(getAllOrdersForUser({ jwt }));
//     }
//   }, [dispatch]);

//   // Show loading state
//   if (loading) {
//     return (
//       <div className="pb-5 lg:px-20">
//         <h1 className="font-bold text-3xl pb-5">Activity</h1>
//         <div className="text-center py-10">Loading your orders...</div>
//       </div>
//     );
//   }

//   // Get orders from state
//   const orders = order?.orders || [];

//   // Format date function
//   const formatDate = (dateString) => {
//     if (!dateString) return { date: 'N/A', time: 'N/A' };
//     const date = new Date(dateString);
//     return {
//       date: date.toLocaleDateString(),
//       time: date.toLocaleTimeString()
//     };
//   };

//   return (
//     <div className="pb-5 lg:px-20">
//       <h1 className="font-bold text-3xl pb-5">Activity</h1>
      
//       {orders.length === 0 ? (
//         <div className="text-center py-10 text-gray-500">
//           No orders found. Start trading to see your activity!
//         </div>
//       ) : (
//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead className="py-5">Date & Time</TableHead>
//               <TableHead>Trading pair</TableHead>
//               <TableHead>Buy price</TableHead>
//               <TableHead>Sell Price</TableHead>
//               <TableHead>Order Type</TableHead>
//               <TableHead className="text-right">Quantity</TableHead>
//               <TableHead className="text-right">Total Value</TableHead>
//             </TableRow>
//           </TableHeader>
//           <TableBody>
//             {orders.map((orderItem) => {
//               const { date, time } = formatDate(orderItem.timestamp || orderItem.createdAt);
//               const isBuyOrder = orderItem.orderType === 'BUY';
//               const profitLoss = orderItem.profitLoss || 0;
              
//               return (
//                 <TableRow key={orderItem.id} className="hover:bg-slate-50">
//                   {/* Date & Time */}
//                   <TableCell>
//                     <p>{date}</p>
//                     <p className="text-gray-400 text-sm">{time}</p>
//                   </TableCell>

//                   {/* Trading pair */}
//                   <TableCell className="font-medium flex items-center gap-3">
//                     <Avatar className="h-8 w-8">
//                       <AvatarImage 
//                         src={orderItem.coin?.image || orderItem.image} 
//                         alt={orderItem.coin?.name || orderItem.name} 
//                       />
//                     </Avatar>
//                     <span>{orderItem.coin?.name || orderItem.name}</span>
//                   </TableCell>

//                   {/* Buy price */}
//                   <TableCell className="font-medium">
//                     ${orderItem.buyPrice?.toLocaleString() || orderItem.price?.toLocaleString() || 'N/A'}
//                   </TableCell>

//                   {/* Sell Price */}
//                   <TableCell>
//                     ${orderItem.sellPrice?.toLocaleString() || 'N/A'}
//                   </TableCell>

//                   {/* Order Type */}
//                   <TableCell>
//                     <span className={isBuyOrder ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
//                       {orderItem.orderType || 'N/A'}
//                     </span>
//                   </TableCell>

//                   {/* Quantity */}
//                   <TableCell className="text-right">
//                     {orderItem.quantity?.toLocaleString() || 'N/A'}
//                   </TableCell>

//                   {/* Total Value */}
//                   <TableCell className="text-right font-bold">
//                     ${(orderItem.totalValue || orderItem.price * orderItem.quantity || 0).toLocaleString()}
//                   </TableCell>
//                 </TableRow>
//               );
//             })}
//           </TableBody>
//         </Table>
//       )}
//     </div>
//   );
// };

// export default Activity;









import React, { useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { useDispatch, useSelector } from 'react-redux';
import { getAllOrdersForUser } from '../Auth/State/Order/Action';

const Activity = () => {
  const dispatch = useDispatch();
  // ✅ Select only what you need
  const orders = useSelector(state => state.order?.orders);
  const loading = useSelector(state => state.order?.loading);
  const error = useSelector(state => state.order?.error);
  
  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      dispatch(getAllOrdersForUser({ jwt }));
    }
  }, [dispatch]);

  if (loading) {
    return (
      <div className="pb-5 lg:px-20">
        <h1 className="font-bold text-3xl pb-5">Activity</h1>
        <div className="text-center py-10">Loading your orders...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pb-5 lg:px-20">
        <h1 className="font-bold text-3xl pb-5">Activity</h1>
        <div className="text-center py-10 text-red-500">
          Error loading orders: {error}
        </div>
      </div>
    );
  }

  const orderList = orders || [];

  return (
    <div className="pb-5 lg:px-20">
      <h1 className="font-bold text-3xl pb-5">Activity</h1>
      
      {orderList.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          No orders found. Start trading to see your activity!
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="py-5">Date & Time</TableHead>
              <TableHead>Trading pair</TableHead>
              <TableHead>Order Type</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Quantity</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orderList.map((orderItem) => (
              <TableRow key={orderItem.id} className="hover:bg-slate-50">
                <TableCell>
                  <p>{new Date(orderItem.createdAt || orderItem.timestamp).toLocaleDateString()}</p>
                  <p className="text-gray-400 text-sm">
                    {new Date(orderItem.createdAt || orderItem.timestamp).toLocaleTimeString()}
                  </p>
                </TableCell>

                <TableCell className="font-medium flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage 
                      src={orderItem.coin?.image} 
                      alt={orderItem.coin?.name} 
                    />
                  </Avatar>
                  <span>{orderItem.coin?.name}</span>
                  <span className="text-gray-400 uppercase text-sm">
                    ({orderItem.coin?.symbol})
                  </span>
                </TableCell>

                <TableCell>
                  <span className={orderItem.orderType === 'BUY' ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
                    {orderItem.orderType}
                  </span>
                </TableCell>

                <TableCell className="text-right">
                  ${orderItem.price?.toLocaleString() || 'N/A'}
                </TableCell>

                <TableCell className="text-right">
                  {orderItem.quantity?.toLocaleString() || 'N/A'}
                </TableCell>

                <TableCell className="text-right font-bold">
                  ${(orderItem.price * orderItem.quantity)?.toLocaleString() || 'N/A'}
                </TableCell>

                <TableCell className="text-right">
                  <span className={orderItem.status === 'COMPLETED' ? "text-green-600" : "text-yellow-600"}>
                    {orderItem.status || 'PENDING'}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default Activity;