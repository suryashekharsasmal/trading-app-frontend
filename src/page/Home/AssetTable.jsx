




import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { ScrollArea } from '@/components/ui/scroll-area';

const AssetTable = ({coin,category}) => {
  const navigate=useNavigate();
  const disppatch=useDispatch()
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  // রিয়েল টাইম ডেটা ফেচ করার ফাংশন
  const fetchCoins = async () => {
    try {
      const response = await axios.get(
        'https://api.coingecko.com/api/v3/coins/markets',
        {
          params: {
            vs_currency: 'usd',
            order: 'market_cap_desc',
            per_page: 20, // ২০টি আলাদা আলাদা কয়েন আসবে
            page: 1,
            sparkline: false,
            price_change_percentage: '24h',
          },
        }
      );
      setCoins(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // useEffect(() => {
  //   fetchCoins(); // প্রথমবার লোড হওয়ার সময়

  //   // প্রতি ১০ সেকেন্ড পরপর অটোমেটিক ডেটা আপডেট হবে
  //   const interval = setInterval(() => {
  //     fetchCoins();
  //   }, 1000); 

  //   return () => clearInterval(interval);
  // }, []);

  // AssetTable.jsx
useEffect(() => {
  fetchCoins(); 
  const interval = setInterval(() => {
    fetchCoins();
  }, 30000); // ৩০ সেকেন্ড করুন (৩০০০০)

  return () => clearInterval(interval);
}, []);

  if (loading) return <div className="p-10 text-center">Loading Real-time Data...</div>;

  return (
    <div className="rounded-md border mt-5">
      <Table>
        <ScrollArea className={`${category=="all"?"h-[74vh]":"h-[82vh]"}`}>
             <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">COIN</TableHead>
            <TableHead>SYMBOL</TableHead>
            <TableHead>VOLUME</TableHead>
            <TableHead>MARKET CAP</TableHead>
            <TableHead>24H (%)</TableHead>
            <TableHead className="text-right">PRICE (USD)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {coins.map((coin) => (
            <TableRow key={coin.id} className="hover:bg-slate-50 cursor-pointer">
              <TableCell onClick={()=>navigate(`/market/${coin.id}`)} className="font-medium flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={coin.image} />
                </Avatar>
                <span>{coin.name}</span>
              </TableCell>
              <TableCell className="uppercase text-muted-foreground">{coin.symbol}</TableCell>
              <TableCell>${coin.total_volume.toLocaleString()}</TableCell>
              <TableCell>${coin.market_cap.toLocaleString()}</TableCell>
              <TableCell className={coin.price_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
                {coin.price_change_percentage_24h?.toFixed(2)}%
              </TableCell>
              <TableCell className="text-right font-bold">
                ${coin.current_price.toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        </ScrollArea>
        {/* <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">COIN</TableHead>
            <TableHead>SYMBOL</TableHead>
            <TableHead>VOLUME</TableHead>
            <TableHead>MARKET CAP</TableHead>
            <TableHead>24H (%)</TableHead>
            <TableHead className="text-right">PRICE (USD)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {coins.map((coin) => (
            <TableRow key={coin.id} className="hover:bg-slate-50 cursor-pointer">
              <TableCell onClick={()=>navigate(`/market/${coin.id}`)} className="font-medium flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={coin.image} />
                </Avatar>
                <span>{coin.name}</span>
              </TableCell>
              <TableCell className="uppercase text-muted-foreground">{coin.symbol}</TableCell>
              <TableCell>${coin.total_volume.toLocaleString()}</TableCell>
              <TableCell>${coin.market_cap.toLocaleString()}</TableCell>
              <TableCell className={coin.price_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
                {coin.price_change_percentage_24h?.toFixed(2)}%
              </TableCell>
              <TableCell className="text-right font-bold">
                ${coin.current_price.toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody> */}
      </Table>
    </div>
  );
};

export default AssetTable;


// import React from 'react';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { useNavigate } from 'react-router-dom';

// const AssetTable = ({ coin, category }) => {
//   const navigate = useNavigate();

//   return (
//     <div className="rounded-md border mt-5">
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead className="w-[200px]">COIN</TableHead>
//             <TableHead>SYMBOL</TableHead>
//             <TableHead>VOLUME</TableHead>
//             <TableHead>MARKET CAP</TableHead>
//             <TableHead>24H (%)</TableHead>
//             <TableHead className="text-right">PRICE (USD)</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {/* Redux থেকে আসা coinList ম্যাপ করা হচ্ছে */}
//           {coin?.map((item) => (
//             <TableRow key={item.id} className="hover:bg-slate-50 cursor-pointer">
//               <TableCell 
//                 onClick={() => navigate(`/market/details/${item.id}`)} 
//                 className="font-medium flex items-center gap-3"
//               >
//                 <Avatar className="h-8 w-8">
//                   <AvatarImage src={item.image} />
//                 </Avatar>
//                 <span>{item.name}</span>
//               </TableCell>
//               <TableCell className="uppercase text-muted-foreground">{item.symbol}</TableCell>
//               <TableCell>${item.total_volume.toLocaleString()}</TableCell>
//               <TableCell>${item.market_cap.toLocaleString()}</TableCell>
//               <TableCell className={item.price_change_percentage_24h > 0 ? "text-green-600" : "text-red-600"}>
//                 {item.price_change_percentage_24h?.toFixed(2)}%
//               </TableCell>
//               <TableCell className="text-right font-bold">
//                 ${item.current_price.toLocaleString()}
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </div>
//   );
// };

// export default AssetTable;