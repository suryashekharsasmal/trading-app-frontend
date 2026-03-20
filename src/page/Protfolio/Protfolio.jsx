// import React, { useEffect } from 'react'
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// //import { Avatar,AvatarImage } from 'radix-ui';
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { useDispatch, useSelector } from 'react-redux';
// import { getUserAssets } from '../Auth/State/Asset/Action';
// import { store } from '../Auth/State/Store';
// // const Coins = [
// //   {
// //     id: "bitcoin",
// //     name: "Bitcoin",
// //     symbol: "btc",
// //     image: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png",
// //     total_volume: 48764805901,
// //     market_cap: 1430124544748,
// //     price_change_percentage_24h: 2.67,
// //     current_price: 56432.00
// //   }
// // ];

// const Coins = [
//   { id: "bitcoin", name: "Bitcoin", symbol: "btc", image: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png", total_volume: 48764805901, market_cap: 1430124544748, price_change_percentage_24h: 2.67, current_price: 56432.00 },
//   { id: "ethereum", name: "Ethereum", symbol: "eth", image: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png", total_volume: 30065778768, market_cap: 253426136697, price_change_percentage_24h: 3.08, current_price: 2450.50 },
//   { id: "tether", name: "Tether", symbol: "usdt", image: "https://coin-images.coingecko.com/coins/images/325/large/tether.png", total_volume: 60065778768, market_cap: 110426136697, price_change_percentage_24h: -0.01, current_price: 1.00 },
//   { id: "bnb", name: "BNB", symbol: "bnb", image: "https://coin-images.coingecko.com/coins/images/825/large/bnb.png", total_volume: 15065778768, market_cap: 85426136697, price_change_percentage_24h: 1.50, current_price: 580.20 },
//   { id: "solana", name: "Solana", symbol: "sol", image: "https://coin-images.coingecko.com/coins/images/4128/large/solana.png", total_volume: 25065778768, market_cap: 65426136697, price_change_percentage_24h: 5.40, current_price: 145.10 },
//   { id: "ripple", name: "XRP", symbol: "xrp", image: "https://coin-images.coingecko.com/coins/images/44/large/xrp.png", total_volume: 10065778768, market_cap: 35426136697, price_change_percentage_24h: -1.20, current_price: 0.60 },
//   { id: "dogecoin", name: "Dogecoin", symbol: "doge", image: "https://coin-images.coingecko.com/coins/images/5/large/dogecoin.png", total_volume: 5065778768, market_cap: 20426136697, price_change_percentage_24h: 10.15, current_price: 0.15 }
// ];

// const Protfolio = () => {

//   const dispatch=useDispatch();
//   const {asset}=useSelector(store=>store)

//   useEffect(()=>{
//     dispatch(getUserAssets(localStorage.getItem("jwt")));
//   },[])
//   return (
//     <div >
//         <h1 className="font-bold text-3xl pb-5">Portfolio</h1>
//         <Table>
//                 <TableHeader>
//                   <TableRow>
//                     <TableHead className="w-[200px]">Asset</TableHead>
//                     <TableHead>SYMBOL</TableHead>
//                     <TableHead>VOLUME</TableHead>
//                     <TableHead>MARKET CAP</TableHead>
//                     <TableHead>24H (%)</TableHead>
//                     <TableHead className="text-right">PRICE (USD)</TableHead>
//                   </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                   {asset.userAssets.map((coin) => (
//                     <TableRow key={coin.id} className="hover:bg-slate-50 cursor-pointer">
//                       <TableCell className="font-medium flex items-center gap-3">
//                         <Avatar className="h-8 w-8">
//                           <AvatarImage src={item.coin.image} />
//                         </Avatar>
//                         <span>{item.coin.name}</span>
//                       </TableCell>
//                       <TableCell className="uppercase text-muted-foreground">{item.coin.symbol.toUpperCase()}</TableCell>
//                       <TableCell>${item.coin.total_volume.toLocaleString()}</TableCell>
//                       <TableCell>${coin.market_cap.toLocaleString()}</TableCell>
//                       <TableCell className={item.price_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
//                         {coin.price_change_percentage_24h?.toFixed(2)}%
//                       </TableCell>
//                       <TableCell className="text-right font-bold">
//                         ${coin.current_price.toLocaleString()}
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//     </div>
//   )
// }

// // এই লাইনটা না থাকলে "export named default" এরর কোনোদিন যাবে না
// export default Protfolio;














import React, { useEffect, useState } from 'react'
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
import { getUserAssets } from '../Auth/State/Asset/Action';

const Protfolio = () => {
  const dispatch = useDispatch();
  const { asset } = useSelector(store => store);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssets = async () => {
      const jwt = localStorage.getItem("jwt");
      if (jwt) {
        await dispatch(getUserAssets(jwt));
      }
      setLoading(false);
    };
    
    fetchAssets();
  }, [dispatch]);

  // Loading state
  if (loading) {
    return (
      <div className="p-10 text-center">
        <p className="text-gray-400">Loading portfolio...</p>
      </div>
    );
  }

  // Check if assets exist
  const userAssets = asset?.userAssets || asset?.assets || [];
  
  if (userAssets.length === 0) {
    return (
      <div className="p-10 text-center">
        <h1 className="font-bold text-3xl pb-5">Portfolio</h1>
        <p className="text-gray-400">No assets found. Start trading to build your portfolio!</p>
      </div>
    );
  }

  return (
    <div className="p-5">
      <h1 className="font-bold text-3xl pb-5">Portfolio</h1>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Asset</TableHead>
            <TableHead>SYMBOL</TableHead>
            <TableHead>QUANTITY</TableHead>
            <TableHead>AVG. PRICE</TableHead>
            <TableHead>24H (%)</TableHead>
            <TableHead className="text-right">CURRENT VALUE</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {userAssets.map((assetItem) => (
            <TableRow 
              key={assetItem.id || assetItem.coin?.id} 
              className="hover:bg-slate-50 cursor-pointer"
            >
              <TableCell className="font-medium flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage 
                    src={assetItem.coin?.image || assetItem.image} 
                    alt={assetItem.coin?.name || assetItem.name}
                  />
                </Avatar>
                <span>{assetItem.coin?.name || assetItem.name}</span>
              </TableCell>
              
              <TableCell className="uppercase text-muted-foreground">
                {assetItem.coin?.symbol?.toUpperCase() || assetItem.symbol?.toUpperCase()}
              </TableCell>
              
              <TableCell>
                {assetItem.quantity?.toFixed(4) || 0} 
                <span className="text-xs text-gray-400 ml-1">
                  {assetItem.coin?.symbol?.toUpperCase() || assetItem.symbol?.toUpperCase()}
                </span>
              </TableCell>
              
              <TableCell>
                ${assetItem.averagePrice?.toLocaleString() || 0}
              </TableCell>
              
              <TableCell className={assetItem.price_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
                {assetItem.price_change_percentage_24h?.toFixed(2) || 0}%
              </TableCell>
              
              <TableCell className="text-right font-bold">
                ${(assetItem.quantity * (assetItem.coin?.current_price || assetItem.currentPrice || 0)).toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

export default Protfolio;