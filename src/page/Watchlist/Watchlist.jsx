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
// import { Button } from 'tradingfrontend/src/components/ui/button';
// import { BookmarkFilledIcon } from '@radix-ui/react-icons';

// const Coins = [
//   { id: "bitcoin", name: "Bitcoin", symbol: "btc", image: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png", total_volume: 48764805901, market_cap: 1430124544748, price_change_percentage_24h: 2.67, current_price: 56432.00 },
//   { id: "ethereum", name: "Ethereum", symbol: "eth", image: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png", total_volume: 30065778768, market_cap: 253426136697, price_change_percentage_24h: 3.08, current_price: 2450.50 },
//   { id: "tether", name: "Tether", symbol: "usdt", image: "https://coin-images.coingecko.com/coins/images/325/large/tether.png", total_volume: 60065778768, market_cap: 110426136697, price_change_percentage_24h: -0.01, current_price: 1.00 },
//   { id: "bnb", name: "BNB", symbol: "bnb", image: "https://coin-images.coingecko.com/coins/images/825/large/bnb.png", total_volume: 15065778768, market_cap: 85426136697, price_change_percentage_24h: 1.50, current_price: 580.20 },
//   { id: "solana", name: "Solana", symbol: "sol", image: "https://coin-images.coingecko.com/coins/images/4128/large/solana.png", total_volume: 25065778768, market_cap: 65426136697, price_change_percentage_24h: 5.40, current_price: 145.10 },
//   { id: "ripple", name: "XRP", symbol: "xrp", image: "https://coin-images.coingecko.com/coins/images/44/large/xrp.png", total_volume: 10065778768, market_cap: 35426136697, price_change_percentage_24h: -1.20, current_price: 0.60 },
//   { id: "dogecoin", name: "Dogecoin", symbol: "doge", image: "https://coin-images.coingecko.com/coins/images/5/large/dogecoin.png", total_volume: 5065778768, market_cap: 20426136697, price_change_percentage_24h: 10.15, current_price: 0.15 }
// ];
// const Watchlist=() => {
//     const handleRemoveToWatchlist=(Value)=>{
//         console.log(Value);
//     }
//   return (
//        <div >
//             <h1 className="font-bold text-3xl pb-5">Watchlist</h1>
//             <Table>

//                     <TableHeader>
//                       <TableRow>
//                         <TableHead className="w-[200px]">Asset</TableHead>
//                         <TableHead>SYMBOL</TableHead>
//                         <TableHead>VOLUME</TableHead>
//                         <TableHead>MARKET CAP</TableHead>
//                         <TableHead>24H (%)</TableHead>
//                         <TableHead className="text-right">PRICE (USD)</TableHead>
//                         <TableHead className="text-right text-red-500">PRICE (USD)</TableHead>
//                       </TableRow>

//                     </TableHeader>
//                     <TableBody>
//                       {Coins.map((coin) => (
//                         <TableRow key={coin.id} className="hover:bg-slate-50 cursor-pointer">
//                           <TableCell className="font-medium flex items-center gap-3">
//                             <Avatar className="h-8 w-8">
//                               <AvatarImage src={coin.image} />
//                             </Avatar>
//                             <span>{coin.name}</span>
//                           </TableCell>
//                           <TableCell className="uppercase text-muted-foreground">{coin.symbol}</TableCell>
//                           <TableCell>${coin.total_volume.toLocaleString()}</TableCell>
//                           <TableCell>${coin.market_cap.toLocaleString()}</TableCell>
//                           <TableCell className={coin.price_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
//                             {coin.price_change_percentage_24h?.toFixed(2)}%
//                           </TableCell>
//                           <TableCell className="text-right font-bold">
//                             ${coin.current_price.toLocaleString()}
//                           </TableCell>
//                           <TableCell className="text-right">
//                             <Button onClick={()=>handleRemoveToWatchlist(item.id)} size="icon" className={}>
//                                 <BookmarkFilledIcon/>
//                             </Button>
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//         </div>
//   )
// }

// export default Watchlist;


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
// import { Button } from "@/components/ui/button";  // path ঠিক করলাম
// import { BookmarkFilledIcon } from '@radix-ui/react-icons';
// import { useDispatch, useSelector } from 'react-redux';
// import { getUserWatchlist } from '../Auth/State/Watchlist/Action';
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

// const Watchlist = () => {
//     const dispatch=useDispatch()
//     const {Watchlist}=useSelector(store=>store)
//     const handleRemoveToWatchlist = (id) => {  // parameter নাম ঠিক করলাম
//         console.log("Remove from watchlist:", id);
//         // এখানে remove করার লজিক যোগ করুন
//     }
//     useEffect(()=>{
//         dispatch(getUserWatchlist(localStorage.getItem("jwt")))
//     },[])
//     return (
//         <div className="pb-5 lg:px-20">
//             <h1 className="font-bold text-3xl pb-5">Watchlist</h1>
//             <Table>
//                 <TableHeader>
//                     <TableRow>
//                         <TableHead className="w-[200px]">Asset</TableHead>
//                         <TableHead>SYMBOL</TableHead>
//                         <TableHead>VOLUME</TableHead>
//                         <TableHead>MARKET CAP</TableHead>
//                         <TableHead>24H (%)</TableHead>
//                         <TableHead className="text-right">PRICE (USD)</TableHead>
//                         <TableHead className="text-right">ACTION</TableHead>  {/* duplicate সরিয়ে ACTION দিলাম */}
//                     </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                     {Watchlist.items.map((coin) => (
//                         <TableRow key={coin.id} className="hover:bg-slate-50 cursor-pointer">
//                             <TableCell className="font-medium flex items-center gap-3">
//                                 <Avatar className="h-8 w-8">
//                                     <AvatarImage src={coin.image} alt={coin.name} />
//                                 </Avatar>
//                                 <span>{coin.name}</span>
//                             </TableCell>
//                             <TableCell className="uppercase text-muted-foreground">{coin.symbol}</TableCell>
//                             <TableCell>${coin.total_volume.toLocaleString()}</TableCell>
//                             <TableCell>${coin.market_cap.toLocaleString()}</TableCell>
//                             <TableCell className={coin.price_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
//                                 {coin.price_change_percentage_24h?.toFixed(2)}%
//                             </TableCell>
//                             <TableCell className="text-right font-bold">
//                                 ${coin.current_price.toLocaleString()}
//                             </TableCell>
//                             <TableCell className="text-right">
//                                 <Button 
//                                     onClick={() => handleRemoveToWatchlist(coin.id)}  // coin.id ব্যবহার করলাম
//                                     variant="ghost"
//                                     size="icon"
//                                     className="text-red-500 hover:text-red-700"
//                                 >
//                                     <BookmarkFilledIcon className="h-5 w-5" />
//                                 </Button>
//                             </TableCell>
//                         </TableRow>
//                     ))}
//                 </TableBody>
//             </Table>
//         </div>
//     )
// }

// export default Watchlist;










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
import { Button } from "@/components/ui/button";
import { BookmarkFilledIcon } from '@radix-ui/react-icons';
import { useDispatch, useSelector } from 'react-redux';
import { getUserWatchlist, addItemToWatchlist } from '../Auth/State/Watchlist/Action';

const Watchlist = () => {
  const dispatch = useDispatch();
  // ✅ Fixed: use lowercase 'watchlist'
  const { watchlist, loading } = useSelector(store => store);
  
  const handleRemoveFromWatchlist = (coinId) => {
    console.log("Remove from watchlist:", coinId);
    // Dispatch remove action (toggle)
    dispatch(addItemToWatchlist(
      coinId,
      localStorage.getItem("jwt")
    ));
  };
  
  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      dispatch(getUserWatchlist(jwt));
    }
  }, [dispatch]);
  
  // Show loading state
  if (loading) {
    return (
      <div className="pb-5 lg:px-20">
        <h1 className="font-bold text-3xl pb-5">Watchlist</h1>
        <div className="text-center py-10">Loading your watchlist...</div>
      </div>
    );
  }
  
  // Get coins from watchlist
  const watchlistCoins = watchlist?.items || [];
  
  return (
    <div className="pb-5 lg:px-20">
      <h1 className="font-bold text-3xl pb-5">Watchlist</h1>
      
      {watchlistCoins.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          Your watchlist is empty. Add coins from the market page!
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">Asset</TableHead>
              <TableHead>SYMBOL</TableHead>
              <TableHead>VOLUME</TableHead>
              <TableHead>MARKET CAP</TableHead>
              <TableHead>24H (%)</TableHead>
              <TableHead className="text-right">PRICE (USD)</TableHead>
              <TableHead className="text-right">ACTION</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {watchlistCoins.map((coin) => (
              <TableRow key={coin.id} className="hover:bg-slate-50">
                <TableCell className="font-medium flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={coin.image} alt={coin.name} />
                  </Avatar>
                  <span>{coin.name}</span>
                </TableCell>
                <TableCell className="uppercase text-muted-foreground">
                  {coin.symbol}
                </TableCell>
                <TableCell>${coin.total_volume?.toLocaleString() || 'N/A'}</TableCell>
                <TableCell>${coin.market_cap?.toLocaleString() || 'N/A'}</TableCell>
                <TableCell className={coin.price_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
                  {coin.price_change_percentage_24h?.toFixed(2)}%
                </TableCell>
                <TableCell className="text-right font-bold">
                  ${coin.current_price?.toLocaleString() || 'N/A'}
                </TableCell>
                <TableCell className="text-right">
                  <Button 
                    onClick={() => handleRemoveFromWatchlist(coin.id)}
                    variant="ghost"
                    size="icon"
                    className="text-red-500 hover:text-red-700"
                  >
                    <BookmarkFilledIcon className="h-5 w-5" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default Watchlist;