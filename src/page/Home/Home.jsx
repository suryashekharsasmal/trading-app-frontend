





// // import React from 'react';
// // import AssetTable from "./AssetTable";
// // import StockChart from "./StockChart";
// // import { Button } from "@/components/ui/button";
// // import { AvatarImage } from 'tradingfrontend/src/components/ui/avatar';

// // const Home = () => {
// //   const [category, setCategory] = React.useState("all");

// //   const handleCategory = (value) => {
// //     setCategory(value);
// //   }

// //   return (
// //     <div className='relative'>
// //       {/* মেইন কন্টেইনার যা টেবিল এবং চার্টকে পাশাপাশি রাখবে */}
// //       <div className='lg:flex'>
        
// //         {/* বাম পাশের অংশ: কয়েন টেবিল */}
// //         <div className='lg:w-[50%] lg:border-r border-gray-800 p-3'>
// //           <div className='flex items-center gap-4 mb-5'>
// //             <Button 
// //               onClick={() => handleCategory("all")}
// //               variant={category === "all" ? "default" : "outline"}
// //               className="rounded-full"
// //             > All </Button>
// //             <Button 
// //               onClick={() => handleCategory("top50")}
// //               variant={category === "top50" ? "default" : "outline"}
// //               className="rounded-full"
// //             > Top 50 </Button>
// //             <Button 
// //               onClick={() => handleCategory("topGainers")}
// //               variant={category === "topGainers" ? "default" : "outline"}
// //               className="rounded-full"
// //             > Top Gainers </Button>

// //                <Button 
// //               onClick={() => handleCategory("toploses")}
// //               variant={category === "toploses" ? "default" : "outline"}
// //               className="rounded-full"
// //             > Top Loses </Button>
// //           </div>
// //           <AssetTable />
// //         </div>

// //         {/* ডান পাশের অংশ: স্টক চার্ট */}
// //         <div className='lg:w-[50%] p-5'>
// //           <StockChart />
// //           <div className="flex gap-5 items-center">
// //             <div>
// //               <Avater>
// //                 <AvatarImage
// //                 src={
// //                    ""
// //                 }/>
// //               </Avater>
// //             </div>

// //           </div>
// //         </div>

// //       </div>
// //     </div>
// //   );
// // };

// // export default Home;





// // import React from 'react';
// // import AssetTable from "./AssetTable";
// // import StockChart from "./StockChart";
// // import { Button } from "@/components/ui/button";
// // import { Avatar, AvatarImage } from "@/components/ui/avatar"; // পাথ ঠিক করা হয়েছে
// // import { MessageCircle } from "lucide-react"; // চ্যাট আইকনের জন্য

// // const Home = () => {
// //   const [category, setCategory] = React.useState("all");

// //   const handleCategory = (value) => {
// //     setCategory(value);
// //   }

// //   return (
// //     <div className='relative'>
// //       <div className='lg:flex'>
        
// //         {/* বাম পাশের অংশ: কয়েন টেবিল */}
// //         <div className='lg:w-[50%] lg:border-r border-gray-800 p-3'>
// //           <div className='flex items-center gap-4 mb-5'>
// //             <Button 
// //               onClick={() => handleCategory("all")}
// //               variant={category === "all" ? "default" : "outline"}
// //               className="rounded-full"
// //             > All </Button>
// //             <Button 
// //               onClick={() => handleCategory("top50")}
// //               variant={category === "top50" ? "default" : "outline"}
// //               className="rounded-full"
// //             > Top 50 </Button>
// //             <Button 
// //               onClick={() => handleCategory("topGainers")}
// //               variant={category === "topGainers" ? "default" : "outline"}
// //               className="rounded-full"
// //             > Top Gainers </Button>
// //              <Button 
// //               onClick={() => handleCategory("toploses")}
// //               variant={category === "toploses" ? "default" : "outline"}
// //               className="rounded-full"
// //             > Top Losers </Button>
// //           </div>
// //           <AssetTable />
// //         </div>

// //         {/* ডান পাশের অংশ: স্টক চার্ট এবং নিচে কয়েন ডিটেইলস */}
// //         <div className='lg:w-[50%] p-5'>
// //           <StockChart />
          
// //           {/* চার্টের নিচের কয়েন ইনফো সেকশন */}
// //           <div className="flex gap-5 items-center mt-5">
// //             <div>
// //               <Avatar className="h-12 w-12">
// //                 <AvatarImage src="https://assets.coingecko.com/coins/images/1/standard/bitcoin.png" />
// //               </Avatar>
// //             </div>
// //             <div>
// //                <div className='flex items-center gap-2'>
// //                   <p className='text-xl font-bold'>Bitcoin</p>
// //                   <p className='text-gray-400'>BTC</p>
// //                </div>
// //                <div className='flex items-end gap-2'>
// //                   <p className='text-lg font-semibold'>$56,432.00</p>
// //                   <p className='text-red-600'>-1.24%</p>
// //                </div>
// //             </div>
// //           </div>

// //           {/* চ্যাট বট সেকশন (নিচে ডান দিকে ফ্লোটিং থাকবে) */}
// //           <div className="fixed bottom-5 right-5">
// //              <Button className="rounded-full h-14 w-14 shadow-lg">
// //                 <MessageCircle size={30} />
// //              </Button>
// //           </div>

// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Home;











// // import React, { useState } from 'react'; // ১. useState ইমপোর্ট করুন
// // import AssetTable from "./AssetTable";
// // import StockChart from "./StockChart";
// // import { Button } from "@/components/ui/button";
// // import { Avatar, AvatarImage } from "@/components/ui/avatar";
// // import { MessageCircle, X } from "lucide-react"; // X আইকন বন্ধ করার জন্য

// // const Home = () => {
// //   const [category, setCategory] = useState("all");
// //   const [isChatOpen, setIsChatOpen] = useState(false); // ২. চ্যাট ওপেন/ক্লোজ স্টেট

// //   const handleCategory = (value) => {
// //     setCategory(value);
// //   }

// //   // ৩. চ্যাট টগল ফাংশন
// //   const handleBotRelease = () => {
// //     setIsChatOpen(!isChatOpen);
// //   };

// //   return (
// //     <div className='relative'>
// //       <div className='lg:flex'>
// //         {/* টেবিল সেকশন */}
// //         <div className='lg:w-[50%] lg:border-r border-gray-800 p-3'>
// //           <div className='flex items-center gap-4 mb-5'>
// //             <Button onClick={() => handleCategory("all")} variant={category === "all" ? "default" : "outline"} className="rounded-full"> All </Button>
// //             <Button onClick={() => handleCategory("top50")} variant={category === "top50" ? "default" : "outline"} className="rounded-full"> Top 50 </Button>
// //             <Button onClick={() => handleCategory("topGainers")} variant={category === "topGainers" ? "default" : "outline"} className="rounded-full"> Top Gainers </Button>
// //             <Button onClick={() => handleCategory("toploses")} variant={category === "toploses" ? "default" : "outline"} className="rounded-full"> Top Losers </Button>
// //           </div>
// //           <AssetTable />
// //         </div>

// //         {/* চার্ট এবং কয়েন ডিটেইলস */}
// //         <div className='lg:w-[50%] p-5'>
// //           <StockChart />
// //           <div className="flex gap-5 items-center mt-5">
// //             <Avatar className="h-14 w-14">
// //               <AvatarImage src="https://assets.coingecko.com/coins/images/1/standard/bitcoin.png" />
// //             </Avatar>
// //             <div>
// //                <div className='flex items-center gap-2'>
// //                   <p className='text-2xl font-bold text-white'>Bitcoin</p>
// //                   <p className='text-gray-400 font-semibold'>BTC</p>
// //                </div>
// //                <div className='flex items-end gap-2'>
// //                   <p className='text-xl font-bold text-gray-200'>$56,432.00</p>
// //                   <p className='text-red-500 font-medium'>-1.24%</p>
// //                </div>
// //             </div>
// //           </div>

// //           {/* ৪. চ্যাট বক্স এবং বাটন লজিক */}
// //           <div className="fixed bottom-10 right-10 flex flex-col items-end gap-4">
            
// //             {/* চ্যাট বক্সটি তখনই দেখাবে যখন isChatOpen true হবে */}
// //         {/* চ্যাট বক্স ডিজাইন */}
// // {isChatOpen && (
// //   <div className="w-[350px] h-[450px] bg-[#1a1a1a] border border-gray-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col mb-4">
    
// //     {/* হেডার */}
// //     <div className="p-4 bg-[#2196f3] text-white font-bold flex justify-between items-center">
// //       <span>AI Chat Bot</span>
// //       <X className="cursor-pointer" onClick={handleBotRelease} />
// //     </div>

// //     {/* মেসেজ ডিসপ্লে এরিয়া */}
// //     <div className="flex-1 p-4 overflow-y-auto space-y-4">
// //       <div className="bg-gray-800 p-3 rounded-lg max-w-[80%] text-sm text-white">
// //         Hello! How can I help you today?
// //       </div>
// //     </div>

// //     {/* ইনপুট ফিল্ড এবং টাইপ করার জায়গা */}
// //     <div className="p-4 border-t border-gray-800 bg-[#111]">
// //       <div className="flex items-center gap-2">
// //         <input 
// //           type="text" 
// //           placeholder="Type your message..." 
// //           className="flex-1 bg-transparent border border-gray-700 p-2 rounded-md text-white outline-none focus:border-[#2196f3]"
// //         />
// //         <Button size="sm" className="bg-[#2196f3] hover:bg-blue-600">
// //           Send
// //         </Button>
// //       </div>
// //     </div>

// //   </div>
// // )}

// //             {/* ৫. মেইন চ্যাট বাটন (ক্লিক করলে খোলা/বন্ধ হবে) */}
// //             <Button 
// //               onClick={handleBotRelease}
// //               className="rounded-full h-16 w-16 shadow-2xl bg-primary hover:scale-110 transition-transform"
// //             >
// //               {isChatOpen ? <X size={32} /> : <MessageCircle size={32} />}
// //             </Button>
// //           </div>

// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Home;













// import React from 'react';
// import AssetTable from "./AssetTable";
// import StockChart from "./StockChart";
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { Input } from "@/components/ui/input";
// import { MessageCircle, X } from "lucide-react";
// import { getuser } from "../Action/Action";

// const Home = () => {
//   const [category, setCategory] = React.useState("all");
//   const [isBotOpen, setIsBotOpen] = React.useState(false);
//   const [inputValue, setInputValue] = React.useState("");
//   const [messages, setMessages] = React.useState([
//     {
//       id: 1,
//       text: "hi, Raam Arora",
//       sender: "bot",
//       timestamp: new Date()
//     },
//     {
//       id: 2,
//       text: "you can ask crypto related any question like, price, market cap extra...",
//       sender: "bot",
//       timestamp: new Date()
//     }
//   ]);

//   const handleCategory = (value) => {
//     setCategory(value);
//   };

//   const handleChange = (e) => {
//     setInputValue(e.target.value);
//   };

//   const handleKeyPress = (event) => {
//     if (event.key === "Enter" && inputValue.trim()) {
//       // Add user message
//       const userMessage = {
//         id: messages.length + 1,
//         text: inputValue,
//         sender: "user",
//         timestamp: new Date()
//       };
      
//       setMessages([...messages, userMessage]);
      
//       // Simulate bot response (you can replace with actual API call)
//       setTimeout(() => {
//         const botResponse = {
//           id: messages.length + 2,
//           text: getBotResponse(inputValue),
//           sender: "bot",
//           timestamp: new Date()
//         };
//         setMessages(prev => [...prev, botResponse]);
//       }, 1000);
      
//       setInputValue("");
//     }
//   };

//   const getBotResponse = (query) => {
//     // Simple bot logic - replace with actual API integration
//     const lowerQuery = query.toLowerCase();
//     if (lowerQuery.includes("bitcoin") || lowerQuery.includes("btc")) {
//       return "The price of Bitcoin is $69,284";
//     } else if (lowerQuery.includes("ethereum") || lowerQuery.includes("eth")) {
//       return "The price of Ethereum is $3,672.08";
//     } else if (lowerQuery.includes("market cap")) {
//       return "Bitcoin market cap: $1.36T, Ethereum market cap: $441.27B";
//     } else {
//       return "I can help you with crypto prices, market cap, and more!";
//     }
//   };

//   return (
//     <div className='relative'>
//       {/* Main container for table and chart */}
//       <div className='lg:flex'>
        
//         {/* Left side: Coin table */}
//         <div className='lg:w-[50%] lg:border-r border-gray-800 p-3'>
//           <div className='flex items-center gap-4 mb-5 flex-wrap'>
//             <Button 
//               onClick={() => handleCategory("all")}
//               variant={category === "all" ? "default" : "outline"}
//               className="rounded-full"
//             > All </Button>
//             <Button 
//               onClick={() => handleCategory("top50")}
//               variant={category === "top50" ? "default" : "outline"}
//               className="rounded-full"
//             > Top 50 </Button>
//             <Button 
//               onClick={() => handleCategory("topGainers")}
//               variant={category === "topGainers" ? "default" : "outline"}
//               className="rounded-full"
//             > Top Gainers </Button>
//             <Button 
//               onClick={() => handleCategory("topLosers")}
//               variant={category === "topLosers" ? "default" : "outline"}
//               className="rounded-full"
//             > Top Losers </Button>
//           </div>
//           <AssetTable />
//         </div>

//         {/* Right side: Stock chart */}
//         <div className='lg:w-[50%] p-5'>
//           <StockChart />
          
//           {/* Example Ethereum data display */}
//           <div className="flex items-center gap-2 mt-4">
//             <Avatar>
//               <AvatarImage 
//                 src="https://coin-images.coingecko.com/coins/images/279/large/ethereum.png?1696501628"
//                 alt="ETH"
//               />
//             </Avatar>
//             <div className="flex items-center gap-2">
//               <p className="font-bold">ETH</p>
//               <span className="text-gray-400">•</span>
//               <p className="text-gray-400">Ethereum</p>
//             </div>
//             <div className="flex items-end gap-2 ml-auto">
//               <p className="text-xl font-bold">3672.08</p>
//               <p className="text-Red-600 text-sm">
//                 -1319049822.578 (0.29803%)
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Chat Bot Section */}
//       <section className="fixed bottom-5 right-5 z-40 flex flex-col justify-end items-end gap-2">
//         {!isBotOpen ? (
//           <div className="relative w-[10rem] cursor-pointer group">
//             <Button 
//               className="w-full h-[3rem] gap-2 items-center"
//               onClick={() => setIsBotOpen(true)}
//             >
//               <MessageCircle size={30} className="fill-[#1e293b] -rotate-90 stroke-none group-hover:fill-[#1a1a1a]" />
//               <span className="text-2xl">Chat Bot</span>
//             </Button>
//           </div>
//         ) : (
//           <div className="rounded-md w-[20rem] md:w-[25rem] lg:w-[25rem] h-[70vh] bg-slate-900 flex flex-col">
//             {/* Chat Header */}
//             <div className="flex justify-between items-center border-b px-6 h-[12%]">
//               <p className="font-semibold">Chat Bot</p>
//               <Button 
//                 variant="ghost" 
//                 size="icon"
//                 onClick={() => setIsBotOpen(false)}
//               >
//                 <X className="h-4 w-4" />
//               </Button>
//             </div>

//             {/* Chat Messages */}
//             <div className="h-[76%] flex flex-col overflow-y-auto gap-5 px-5 py-2 scroll-container">
//               {messages.map((message, index) => (
//                 <div
//                   key={message.id}
//                   className={`flex ${
//                     message.sender === "user" ? "justify-end" : "justify-start"
//                   }`}
//                 >
//                   <div
//                     className={`max-w-[80%] px-4 py-2 rounded-lg ${
//                       message.sender === "user"
//                         ? "bg-blue-600 text-white"
//                         : "bg-slate-800 text-gray-200"
//                     }`}
//                   >
//                     <p>{message.text}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Chat Input */}
//             <div className="h-[12%] border-t p-2">
//               <Input
//                 className="w-full h-full"
//                 placeholder="write prompt..."
//                 value={inputValue}
//                 onChange={handleChange}
//                 onKeyPress={handleKeyPress}
//               />
//             </div>
//           </div>
//         )}
//       </section>
//     </div>
//   );
// };

// export default Home;





// import React, { useEffect, useState } from 'react';
// import AssetTable from "./AssetTable";
// import StockChart from "./StockChart";
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { Input } from "@/components/ui/input";
// import { MessageCircle, X } from "lucide-react";
// import { useDispatch, useSelector } from "react-redux";
// import { getUser } from "../Action/Action";
// import { getCoinList, getTop50CoinList } from '../Auth/State/Coin/Actrion';

// const Home = () => {

//   const dispatch = useDispatch();
// const {coin}=useSelector(store=>store)
//   // ✅ USER LOAD (VERY IMPORTANT)
//   useEffect(() => {
//     const jwt = localStorage.getItem("jwt");
//     if (jwt) {
//       dispatch(getUser(jwt));
//     }
//   }, [dispatch]);

//   const [category, setCategory] = useState("all");
//   const [isBotOpen, setIsBotOpen] = useState(false);
//   const [inputValue, setInputValue] = useState("");
//   const [messages, setMessages] = useState([
//     { id: 1, text: "Hello 👋", sender: "bot" }
//   ]);

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter" && inputValue.trim()) {

//       const userMsg = {
//         id: Date.now(),
//         text: inputValue,
//         sender: "user"
//       };

//       setMessages(prev => [...prev, userMsg]);

//       setTimeout(() => {
//         const botMsg = {
//           id: Date.now() + 1,
//           text: "I can help with crypto info 🚀",
//           sender: "bot"
//         };
//         setMessages(prev => [...prev, botMsg]);
//       }, 1000);

//       setInputValue("");
//     }
//   };
//  useEffect(()=>
// {
//   dispatch(getTop50CoinList())
// },[category])

//   useEffect(()=>{

//     dispatch(getCoinList(1))
//   },[])
//   return (
//     <div className='relative'>
      
//       <div className='lg:flex'>
        
//         {/* LEFT */}
//         <div className='lg:w-[50%] border-r p-3'>
//           <div className='flex gap-3 mb-5 flex-wrap'>
//             <Button onClick={() => setCategory("all")}>All</Button>
//             <Button onClick={() => setCategory("top50")}>Top 50</Button>
//             <Button onClick={() => setCategory("gainers")}>Gainers</Button>
//              <Button onClick={() => setCategory("Losser")}>Losser</Button>
//           </div>
//           <AssetTable coin={category=="all"?coin.coinList:coin.top50} category={category} />
//         </div>

//         {/* RIGHT */}
//         <div className='lg:w-[50%] p-5'>
//           <StockChart />

//           <div className="flex items-center gap-3 mt-5">
//             <Avatar>
//               <AvatarImage src="https://assets.coingecko.com/coins/images/1/standard/bitcoin.png" />
//             </Avatar>
//             <div>
//               <p className="font-bold">Bitcoin</p>
//               <p className="text-gray-400">BTC</p>
//             </div>
//           </div>
//         </div>

//       </div>

//       {/* CHAT BOT */}
//       <div className="fixed bottom-5 right-5">

//         {!isBotOpen ? (
//           <Button onClick={() => setIsBotOpen(true)}>
//             <MessageCircle />
//           </Button>
//         ) : (
//           <div className="w-80 h-96 bg-black text-white flex flex-col">

//             <div className="flex justify-between p-2 border-b">
//               <p>Chat</p>
//               <X onClick={() => setIsBotOpen(false)} className="cursor-pointer" />
//             </div>

//             <div className="flex-1 overflow-y-auto p-2">
//               {messages.map(msg => (
//                 <div key={msg.id} className={msg.sender === "user" ? "text-right" : ""}>
//                   <p>{msg.text}</p>
//                 </div>
//               ))}
//             </div>

//             <div className="p-2">
//               <Input
//                 value={inputValue}
//                 onChange={(e) => setInputValue(e.target.value)}
//                 onKeyDown={handleKeyPress}
//                 placeholder="Type..."
//               />
//             </div>

//           </div>
//         )}

//       </div>

//     </div>
//   );
// };

// export default Home;








import React, { useEffect, useState } from 'react';
import AssetTable from "./AssetTable";
import StockChart from "./StockChart";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { MessageCircle, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../Action/Action";
import { getCoinList, getTop50CoinList } from '../Auth/State/Coin/Actrion';
// import {
//   Pagination,
//   PaginationContent,
//   PaginationEllipsis,
//   PaginationItem,
//   PaginationLink,
//   PaginationNext,
//   PaginationPrevious,
// } from "@/components/ui/pagination";

const Home = () => {

  const dispatch = useDispatch();
  const { coin } = useSelector(store => store);

  const [category, setCategory] = useState("all");

  // 🔥 USER LOAD
  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      dispatch(getUser(jwt));
    }
  }, [dispatch]);

  // 🔥 CATEGORY BASED API CALL
  useEffect(() => {
    if (category === "all") {
      dispatch(getCoinList(1));
    } else if (category === "top50") {
      dispatch(getTop50CoinList());
    }
  }, [category, dispatch]);

  // 🔥 CHAT BOT STATE
  const [isBotOpen, setIsBotOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello 👋", sender: "bot" }
  ]);

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && inputValue.trim()) {

      const userMsg = {
        id: Date.now(),
        text: inputValue,
        sender: "user"
      };

      setMessages(prev => [...prev, userMsg]);

      setTimeout(() => {
        const botMsg = {
          id: Date.now() + 1,
          text: "I can help with crypto info 🚀",
          sender: "bot"
        };
        setMessages(prev => [...prev, botMsg]);
      }, 1000);

      setInputValue("");
    }
  };

  // 🔥 DATA SELECT LOGIC (IMPORTANT)
  const coinData =
    category === "all"
      ? coin.coinList
      : category === "top50"
      ? coin.top50
      : [];

  return (
    <div className='relative'>

      <div className='lg:flex'>

        {/* LEFT */}
        <div className='lg:w-[50%] border-r p-3'>
{/* 
          <div className='flex gap-3 mb-5 flex-wrap'>
            <Button
              variant={category === "all" ? "default" : "outline"}
              onClick={() => setCategory("all")}
            >
              All
            </Button>

            <Button
              variant={category === "top50" ? "default" : "outline"}
              onClick={() => setCategory("top50")}
            >
              Top 50
            </Button>
                <Button onClick={() => setCategory("gainers")}>Gainers</Button>
           <Button onClick={() => setCategory("Losser")}>Losser</Button>
          </div> */}
          <div className='flex gap-3 mb-5 flex-wrap'>

  <Button
    variant={category === "all" ? "default" : "outline"}
    onClick={() => setCategory("all")}
  >
    All
  </Button>

  <Button
    variant={category === "top50" ? "default" : "outline"}
    onClick={() => setCategory("top50")}
  >
    Top 50
  </Button>

  <Button
    variant={category === "gainers" ? "default" : "outline"}
    onClick={() => setCategory("gainers")}
  >
    Gainers
  </Button>

  <Button
    variant={category === "losers" ? "default" : "outline"}
    onClick={() => setCategory("losers")}
  >
    Losers
  </Button>

</div>

          {/* 🔥 TABLE */}
          <AssetTable coin={coinData} category={category} />
          
          {/* <div>
            <Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>
        2
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">3</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationEllipsis />
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>
          </div> */}
        </div>

        {/* RIGHT */}
        <div className='lg:w-[50%] p-5'>
          <StockChart coinId={"bitcoin"} />

          <div className="flex items-center gap-3 mt-5">
            <Avatar>
              <AvatarImage src="https://assets.coingecko.com/coins/images/1/standard/bitcoin.png" />
            </Avatar>
            <div>
              <p className="font-bold">Bitcoin</p>
              <p className="text-gray-400">BTC</p>
            </div>
          </div>
        </div>

      </div>

      {/* 🔥 CHAT BOT */}
      <div className="fixed bottom-5 right-5">

        {!isBotOpen ? (
          <Button onClick={() => setIsBotOpen(true)}>
            <MessageCircle />
          </Button>
        ) : (
          <div className="w-80 h-96 bg-black text-white flex flex-col rounded-xl shadow-lg">

            <div className="flex justify-between p-2 border-b">
              <p>Chat</p>
              <X onClick={() => setIsBotOpen(false)} className="cursor-pointer" />
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-2">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={msg.sender === "user" ? "text-right" : "text-left"}
                >
                  <p className="inline-block bg-gray-700 px-3 py-1 rounded-lg">
                    {msg.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type..."
              />
            </div>

          </div>
        )}

      </div>

    </div>
  );
};

export default Home;







