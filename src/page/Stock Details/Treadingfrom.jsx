// import React from 'react'

// function Treadingfrom() {
//   return (
//     <div></div>
//   )
// }

// export default Treadingfrom



// import React, { useEffect, useState } from 'react'
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Avatar, AvatarImage } from "@/components/ui/avatar"
// import { DotIcon } from 'lucide-react'
// import { useDispatch, useSelector } from 'react-redux'
// import { store } from '../Auth/State/Store'
// import { getUserWallet } from '../Auth/State/Wallet/Action'

// const Treadingfrom=() =>{
//   const [amount, setAmount] = React.useState(0);
//   const [orderType, setOrderType] = React.useState("BUY");
//    const [quantity,setquantity]=useState(0);
//    const {coin,wallet,asset}=useSelector(store=>store);
//    const dispatch=useDispatch();
//   const handleChange = (e) => {
//     const amount=e.target.value
//     setAmount(amount );
//     const volume=calculateByCost(
//       amount,
//       coin.coinDetails.market_data.current_price.usd
//     );
//     setquantity(volume)
//   };

//   const calculateBuyCost=(amount,price)=>{
//    let volume=amount/price
//    let decimalplaces=Math.max(2,price.toString.split(".")[0].length)
//    return volume.toFixed(decimalplaces);
//   };
//  useEffect(()=>{
//   dispatch(getUserWallet(localStorage.getItem("jwt")));
//   dispatch(
//     getAssetDetails({
//       coinId:coin.coinDetails.id,
//       jwt:localStorage.getItem("jwt"),
//     })
//   );
//  },[]);
//   return (
//     <div className='space-y-5 p-5'>
//       {/* ১. অ্যাসেট ইনফো সেকশন */}
//       <div className='flex items-center justify-between'>
//         <div className='flex items-center gap-4'>
//           <Avatar className="h-12 w-12">
//             <AvatarImage src="https://assets.coingecko.com/coins/images/1/standard/bitcoin.png" />
//           </Avatar>
//           <div>
//             <div className='flex items-center gap-2'>
//               <span className='text-xl font-bold'>BTC</span>
//               <DotIcon className='text-gray-400' />
//               <span className='text-gray-400'>Bitcoin</span>
//             </div>
//             <div className='flex items-center gap-2 text-sm'>
//               <span className='text-green-500 font-medium'>${coin.coinDetails?.market_data.current_price.usd}</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ২. ইনপুট সেকশন */}
//       <div className='space-y-2'>
//         <div className='flex items-baseline gap-2 justify-center'>
//           <Input 
//             onChange={handleChange}
//             placeholder="0.00"
//             type="number"
//             name="amount"
//             className="text-3xl text-center border-none focus-visible:ring-0 bg-transparent py-10"
//           />
//         </div>
//         <p className='text-center text-gray-400 text-sm'>
//           ≈ {amount > 0 ? (amount / 65432.10).toFixed(6) : 0} BTC
//         </p>
//       </div>

//       {/* ৩. ওয়ালেট ব্যালেন্স */}
//       <div className='flex items-center justify-between bg-[#1a1a1a] p-3 rounded-lg border border-gray-800'>
//         <p className='text-gray-400'>Wallet Balance</p>
//         <p className='font-bold'>$15,000.00</p>
//       </div>

//       {/* ৪. বাই/সেল বাটন লজিক */}
//       <div className='flex gap-4'>
//         <Button 
//           onClick={() => setOrderType("BUY")}
//           className={`flex-1 py-6 font-bold ${orderType === "BUY" ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-800'}`}
//         >
//           BUY
//         </Button>
//         <Button 
//           onClick={() => setOrderType("SELL")}
//           className={`flex-1 py-6 font-bold ${orderType === "SELL" ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-800'}`}
//         >
//           SELL
//         </Button>
//       </div>

//       {/* ৫. ফাইনাল সাবমিট বাটন */}
//       <Button className="w-full py-7 text-lg font-bold bg-blue-600 hover:bg-blue-700">
//         {orderType} BITCOIN
//       </Button>
//     </div>
//   )
// }

// export default Treadingfrom;




































// import React, { useEffect, useState } from 'react'
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Avatar, AvatarImage } from "@/components/ui/avatar"
// import { DotIcon } from 'lucide-react'
// import { useDispatch, useSelector } from 'react-redux'
// import { getUserWallet } from '../Auth/State/Wallet/Action'
// import { getAssetDetails } from '../Auth/State/Asset/Action' // ইমপোর্ট নিশ্চিত কর
// import { payOrder } from '../Auth/State/Order/Action'

// const Treadingfrom = () => {
//   const [amount, setAmount] = useState("");
//   const [orderType, setOrderType] = useState("BUY");
//   const [quantity, setQuantity] = useState(0);
  
//   const dispatch = useDispatch();
//   // রেডুসার থেকে ডাটা আনা
//   const { coin, wallet, asset } = useSelector(store => store);

//   // ক্যালকুলেশন লজিক
//   const calculateBuyCost = (amount, price) => {
//     if (!amount || !price) return 0;
//     let volume = amount / price;
//     return volume.toFixed(8);
//   };

//   const handleChange = (e) => {
//     const value = e.target.value;
//     setAmount(value);
    
//     const price = coin.coinDetails?.market_data.current_price.usd;
//     if (price) {
//       setQuantity(calculateBuyCost(value, price));
//     }
//   };

//   useEffect(() => {
//     const jwt = localStorage.getItem("jwt");
//     dispatch(getUserWallet(jwt));
//     if (coin.coinDetails?.id) {
//       dispatch(getAssetDetails({
//         coinId: coin.coinDetails.id,
//         jwt: jwt
//       }));
//     }
//   }, [dispatch, coin.coinDetails?.id]);

//   if (!coin.coinDetails) return <div className="p-10 text-center">Loading...</div>;
//  const handleByCrypto=()=>{
//   dispatch(
//     payOrder({
//       jwt:localStorage.getItem("jwt"),
//       amount,
//       orderData:{
//         coinId:coin.coinDetails?.id,
//         quantity,
//         orderType,
//       },
//     })
//   )
//  }
//   return (
//     <div className='space-y-5 p-5'>
//       {/* ১. অ্যাসেট ইনফো */}
//       <div className='flex items-center justify-between'>
//         <div className='flex items-center gap-4'>
//           <Avatar className="h-12 w-12">
//             <AvatarImage src={coin.coinDetails.image.small} />
//           </Avatar>
//           <div>
//             <div className='flex items-center gap-2'>
//               <span className='text-xl font-bold uppercase'>{coin.coinDetails.symbol}</span>
//               <DotIcon className='text-gray-400' />
//               <span className='text-gray-400'>{coin.coinDetails.name}</span>
//             </div>
//             <div className='flex items-center gap-2 text-sm'>
//               <span className='text-green-500 font-medium'>
//                 ${coin.coinDetails.market_data.current_price.usd.toLocaleString()}
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ২. ইনপুট সেকশন */}
//       <div className='space-y-2'>
//         <Input 
//           onChange={handleChange}
//           value={amount}
//           placeholder="0.00"
//           type="number"
//           className="text-3xl text-center border-none focus-visible:ring-0 bg-transparent py-10"
//         />
//         <p className='text-center text-gray-400 text-sm'>
//           ≈ {quantity} {coin.coinDetails.symbol.toUpperCase()}
//         </p>
//       </div>

//       {/* ৩. ওয়ালেট ব্যালেন্স (এখানেই তোর মেইন দরকার ছিল) */}
//       <div className='flex items-center justify-between bg-[#1a1a1a] p-3 rounded-lg border border-gray-800'>
//         <p className='text-gray-400'>
//           {orderType === "BUY" ? "Wallet Balance" : "Available Asset"}
//         </p>
//         <p className='font-bold'>
//           {/* {orderType === "BUY" 
//             ? `$${wallet.userWallet?.balance || 0}` // তোর রেডুসার অনুযায়ী .userWallet.balance
//             : `${asset.assetDetails?.quantity || 0} ${coin.coinDetails.symbol.toUpperCase()}`
//           } */}
     
// {orderType === "BUY" 
//   ? `$${wallet.userWallet?.balance || 0}` 
//   : `${asset?.assetDetails?.quantity || 0} ${coin.coinDetails?.symbol?.toUpperCase()}`
// }
//         </p>
//       </div>

//       {/* ৪. বাই/সেল বাটন */}
//       <div className='flex gap-4'>
       
//         <Button 
//          onclick={handleByCrypto}
//           // onClick={() => setOrderType("BUY")}
//           className={`flex-1 py-6 font-bold ${orderType === "BUY" ? 'bg-green-600' : 'bg-gray-800'}`}
//         >
//           BUY
//         </Button>
//         <Button 
//           onClick={() => setOrderType("SELL")}
//           className={`flex-1 py-6 font-bold ${orderType === "SELL" ? 'bg-red-600' : 'bg-gray-800'}`}
//         >
//           SELL
//         </Button>
//       </div>

//       <Button className="w-full py-7 text-lg font-bold bg-blue-600">
//         {orderType} {coin.coinDetails.name.toUpperCase()}
//       </Button>
//     </div>
//   )
// }

// export default Treadingfrom;

















// লোকেশন: src/components/Trading/Treadingfrom.jsx
// এই ফাইলটা পুরো replace করে দিলাম

import React, { useEffect, useState } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { DotIcon } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { getUserWallet } from '../Auth/State/Wallet/Action'
import { getAssetDetails } from '../Auth/State/Asset/Action'
import { payOrder } from '../Auth/State/Order/Action'
import * as types from '../Auth/State/Order/ActionType'

const Treadingfrom = () => {
  const [amount, setAmount] = useState("");
  const [orderType, setOrderType] = useState("BUY");
  const [quantity, setQuantity] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const dispatch = useDispatch();
  const { coin, wallet, asset } = useSelector(store => store);

  const calculateBuyCost = (amount, price) => {
    if (!amount || !price) return 0;
    let volume = amount / price;
    let decimalPlaces = price.toString().split(".")[0].length <= 2 ? 8 : 2;
    return volume.toFixed(decimalPlaces);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setAmount(value);
    const price = coin.coinDetails?.market_data.current_price.usd;
    if (price) {
      setQuantity(calculateBuyCost(value, price));
    }
  };

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      dispatch(getUserWallet(jwt));
      if (coin.coinDetails?.id) {
        dispatch(getAssetDetails({
          coinId: coin.coinDetails.id,
          jwt: jwt
        }));
      }
    }
  }, [dispatch, coin.coinDetails?.id]);

  const handleByCrypto = async () => {
    // Loading check
    if (isProcessing) return;
    
    // Validation
    if (!amount || amount <= 0) {
      alert("Please enter amount");
      return;
    }
    
    if (!coin.coinDetails?.id) {
      alert("Coin data not loaded");
      return;
    }
    
    const jwt = localStorage.getItem("jwt");
    if (!jwt) {
      alert("Please login first");
      return;
    }
    
    // Check balance for BUY
    if (orderType === "BUY") {
      const walletBalance = wallet.userWallet?.balance || 0;
      if (Number(amount) > walletBalance) {
        alert(`Insufficient balance! Your wallet balance is $${walletBalance}`);
        return;
      }
    }
    
    // Check balance for SELL
    if (orderType === "SELL") {
      const availableAsset = asset?.assetDetails?.quantity || 0;
      if (Number(quantity) > availableAsset) {
        alert(`Insufficient ${coin.coinDetails.symbol.toUpperCase()}! You have ${availableAsset}`);
        return;
      }
    }
    
    setIsProcessing(true);
    
    try {
      const orderData = {
        coinId: coin.coinDetails.id,
        quantity: Number(quantity),
        orderType: orderType,
      };
      
      console.log("Sending order:", orderData);
      
      const result = await dispatch(payOrder({ jwt, orderData }));
      
      if (result?.type === types.PAY_ORDER_SUCCESS) {
        alert(`${orderType} order placed successfully!`);
        setAmount("");
        setQuantity(0);
        
        // Refresh data
        dispatch(getUserWallet(jwt));
        if (coin.coinDetails?.id) {
          dispatch(getAssetDetails({
            coinId: coin.coinDetails.id,
            jwt: jwt
          }));
        }
      }
    } catch (error) {
      console.error("Order failed:", error);
      alert(`Order failed: ${error.response?.data?.message || error.message || "Unknown error"}`);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!coin.coinDetails) return <div className="p-10 text-center text-gray-400">Loading Coin Data...</div>;

  return (
    <div className='space-y-5 p-5'>
      {/* Asset Info */}
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-4'>
          <Avatar className="h-12 w-12">
            <AvatarImage src={coin.coinDetails.image.small} />
          </Avatar>
          <div>
            <div className='flex items-center gap-2'>
              <span className='text-xl font-bold uppercase'>{coin.coinDetails.symbol}</span>
              <DotIcon className='text-gray-400' />
              <span className='text-gray-400'>{coin.coinDetails.name}</span>
            </div>
            <div className='text-sm'>
              <span className='text-green-500 font-medium'>
                ${coin.coinDetails.market_data.current_price.usd.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Input Section */}
      <div className='space-y-2'>
        <Input 
          onChange={handleChange}
          value={amount}
          placeholder="0.00"
          type="number"
          className="text-3xl text-center border-none focus-visible:ring-0 bg-transparent py-10"
        />
        <p className='text-center text-gray-400 text-sm'>
          ≈ {quantity} {coin.coinDetails.symbol.toUpperCase()}
        </p>
      </div>

      {/* Balance Display */}
      <div className='flex items-center justify-between bg-[#1a1a1a] p-3 rounded-lg border border-gray-800'>
        <p className='text-gray-400'>
          {orderType === "BUY" ? "Wallet Balance" : "Available Asset"}
        </p>
        <p className='font-bold'>
          {orderType === "BUY" 
            ? `$${wallet.userWallet?.balance || 0}` 
            : `${asset?.assetDetails?.quantity || 0} ${coin.coinDetails.symbol.toUpperCase()}`
          }
        </p>
      </div>

      {/* BUY/SELL Buttons */}
      <div className='flex gap-4'>
        <Button 
          onClick={() => setOrderType("BUY")}
          className={`flex-1 py-6 font-bold ${orderType === "BUY" ? 'bg-green-600' : 'bg-gray-800'}`}
        >
          BUY
        </Button>
        <Button 
          onClick={() => setOrderType("SELL")}
          className={`flex-1 py-6 font-bold ${orderType === "SELL" ? 'bg-red-600' : 'bg-gray-800'}`}
        >
          SELL
        </Button>
      </div>

      {/* Submit Button */}
      <Button 
        onClick={handleByCrypto}
        disabled={isProcessing}
        className={`w-full py-7 text-lg font-bold ${orderType === "BUY" ? 'bg-green-600' : 'bg-red-600'} ${isProcessing ? 'opacity-50' : ''}`}
      >
        {isProcessing ? "Processing..." : `${orderType} ${coin.coinDetails.name.toUpperCase()}`}
      </Button>
    </div>
  )
}

export default Treadingfrom;
























































// import React, { useEffect, useState } from 'react'
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Avatar, AvatarImage } from "@/components/ui/avatar"
// import { DotIcon } from 'lucide-react'
// import { useDispatch, useSelector } from 'react-redux'
// import { getUserWallet } from '../Auth/State/Wallet/Action'
// import { getAssetDetails } from '../Auth/State/Asset/Action' 
// import { payOrder } from '../Auth/State/Order/Action'

// const Treadingfrom = () => {
//   const [amount, setAmount] = useState("");
//   const [orderType, setOrderType] = useState("BUY");
//   const [quantity, setQuantity] = useState(0);
  
//   const dispatch = useDispatch();
//   const { coin, wallet, asset } = useSelector(store => store);

//   // ১. ক্যালকুলেশন লজিক ঠিক করা হয়েছে (Decimal handling সহ)
//   const calculateBuyCost = (amount, price) => {
//     if (!amount || !price) return 0;
//     let volume = amount / price;
//     let decimalPlaces = price.toString().split(".")[0].length <= 2 ? 8 : 2;
//     return volume.toFixed(decimalPlaces);
//   };

//   const handleChange = (e) => {
//     const value = e.target.value;
//     setAmount(value);
    
//     const price = coin.coinDetails?.market_data.current_price.usd;
//     if (price) {
//       setQuantity(calculateBuyCost(value, price));
//     }
//   };

//   // ২. ইউজার ওয়ালেট আর অ্যাসেট লোড করা
//   useEffect(() => {
//     const jwt = localStorage.getItem("jwt");
//     if (jwt) {
//       dispatch(getUserWallet(jwt));
//       if (coin.coinDetails?.id) {
//         dispatch(getAssetDetails({
//           coinId: coin.coinDetails.id,
//           jwt: jwt
//         }));
//       }
//     }
//   }, [dispatch, coin.coinDetails?.id]);

//   // ৩. বাই/সেল ফাংশন (যেটা তোর কাজ করছিল না)
//   const handleByCrypto = () => {
//     if (!amount || amount <= 0) return alert("Please enter amount");
    
//     dispatch(
//       payOrder({
//         jwt: localStorage.getItem("jwt"),
//         orderData: {
//           coinId: coin.coinDetails?.id,
//           quantity: Number(quantity),
//           orderType: orderType,
//         },
//       })
//     );
//   };

//   if (!coin.coinDetails) return <div className="p-10 text-center text-gray-400">Loading Coin Data...</div>;

//   return (
//     <div className='space-y-5 p-5'>
//       {/* ১. অ্যাসেট ইনফো সেকশন */}
//       <div className='flex items-center justify-between'>
//         <div className='flex items-center gap-4'>
//           <Avatar className="h-12 w-12">
//             <AvatarImage src={coin.coinDetails.image.small} />
//           </Avatar>
//           <div>
//             <div className='flex items-center gap-2'>
//               <span className='text-xl font-bold uppercase'>{coin.coinDetails.symbol}</span>
//               <DotIcon className='text-gray-400' />
//               <span className='text-gray-400'>{coin.coinDetails.name}</span>
//             </div>
//             <div className='text-sm'>
//               <span className='text-green-500 font-medium'>
//                 ${coin.coinDetails.market_data.current_price.usd.toLocaleString()}
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ২. ইনপুট সেকশন */}
//       <div className='space-y-2'>
//         <Input 
//           onChange={handleChange}
//           value={amount}
//           placeholder="0.00"
//           type="number"
//           className="text-3xl text-center border-none focus-visible:ring-0 bg-transparent py-10"
//         />
//         <p className='text-center text-gray-400 text-sm'>
//           ≈ {quantity} {coin.coinDetails.symbol.toUpperCase()}
//         </p>
//       </div>

//       {/* ৩. ওয়ালেট/অ্যাসেট ব্যালেন্স ডিসপ্লে */}
//       <div className='flex items-center justify-between bg-[#1a1a1a] p-3 rounded-lg border border-gray-800'>
//         <p className='text-gray-400'>
//           {orderType === "BUY" ? "Wallet Balance" : "Available Asset"}
//         </p>
//         <p className='font-bold'>
//           {orderType === "BUY" 
//             ? `$${wallet.userWallet?.balance || 0}` 
//             : `${asset?.assetDetails?.quantity || 0} ${coin.coinDetails.symbol.toUpperCase()}`
//           }
//         </p>
//       </div>

//       {/* ৪. বাই/সেল সুইচ বাটন */}
//       <div className='flex gap-4'>
//         <Button 
//           onClick={() => setOrderType("BUY")}
//           className={`flex-1 py-6 font-bold ${orderType === "BUY" ? 'bg-green-600' : 'bg-gray-800'}`}
//         >
//           BUY
//         </Button>
//         <Button 
//           onClick={() => setOrderType("SELL")}
//           className={`flex-1 py-6 font-bold ${orderType === "SELL" ? 'bg-red-600' : 'bg-gray-800'}`}
//         >
//           SELL
//         </Button>
//       </div>

//       {/* ৫. ফাইনাল সাবমিট বাটন (এখানেই তোর মেইন ভুল ছিল) */}
//       <Button 
//         onClick={handleByCrypto}
//         className={`w-full py-7 text-lg font-bold ${orderType === "BUY" ? 'bg-green-600' : 'bg-red-600'}`}
//       >
//         {orderType} {coin.coinDetails.name.toUpperCase()}
//       </Button>
//     </div>
//   )
// }

// export default Treadingfrom;