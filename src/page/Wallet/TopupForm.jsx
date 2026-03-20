// // // import React from 'react'

// // // function TopupForm() {
// // //   return (
// // //     <div>TopupForm</div>
// // //   )
// // // }

// // // export default TopupForm;





// // import React, { useState } from 'react'
// // import { Input } from "@/components/ui/input"
// // import { Button } from "@/components/ui/button"
// // import { Label } from "@/components/ui/label"
// // import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
// // import { DotFilledIcon } from '@radix-ui/react-icons'
// // import { useDispatch } from 'react-redux'


// // function TopupForm() {
// //   const [amount, setAmount] = useState('');
// //   const [paymentMethod, setPaymentMethod] = useState("RAZORPAY");
// //   const dispatch=  useDispatch();
// //   const handlePaymentMethodChange = (value) => {
// //     setPaymentMethod(value);
// //   }

// //   const handleAmountChange = (e) => {
// //     setAmount(e.target.value);
// //   };
// // // const handleSubmit = (e) => {
// // //     e.preventDefault();
// // //     if (!amount) return alert("Please enter amount");

// // //     // এখন আর ডামি লিঙ্ক না, এই অ্যাকশনটা কল হবে
// // //     dispatch(createPayment({
// // //         jwt: localStorage.getItem("jwt"),
// // //         amount: amount,
// // //         paymentMethod: paymentMethod // এটা "STRIPE" পাঠাবে
// // //     }));
// // // };
// //   // const handleSubmit = () => {
// //   //   console.log(amount, paymentMethod);
// //   //   dispatch(paymentMethod({jwt:localStorage.getItem("jwt"),
// //   //     paymentMethod,
// //   //     amount
// //   //   }))
// //   //   // এখানে তোর পেমেন্ট গেটওয়ে ইন্টিগ্রেশন হবে
// //   // };
// // //   const handleSubmit = (e) => {
// // //     e.preventDefault();
// // //     console.log(amount, paymentMethod); // এখানে "RAZORPAY" দেখাবে

// // //     // ভুল ছিল: paymentMethod({ amount })
    
// // //     // সঠিক লজিক:
// // //     if (paymentMethod === "RAZORPAY") {
// // //         // যদি রেজোরপে হয়, তবে রেজোরপে-র অ্যাকশন কল হবে
// // //         // সাধারণত এখানে পেমেন্ট গেটওয়ে ওপেন করার লজিক থাকে
// // //         console.log("Processing Razorpay...");
        
// // //         // ভিডিও অনুযায়ী এখানে হয়তো তোর dispatch(topUpWallet(...)) বা অন্য কিছু আছে
// // //     } else {
// // //         console.log("Processing Stripe or other...");
// // //     }
// // // };
// // // const handleSubmit = (e) => {
// // //     e.preventDefault();
    
// // //     if (paymentMethod === "RAZORPAY") {
// // //         // এটা একটা ডামি লিঙ্ক, তুই তোর নিজের কোনো পেমেন্ট পেজের লিঙ্ক দিতে পারিস
// // //         window.location.href = "https://rzp.io/l/your_dummy_link"; 
// // //     } else {
// // //         window.location.href = "https://buy.stripe.com/test_dummy_link";
// // //     }
// // // };


// //   return (
// //     <div className="pt-10 space-y-5">
// //       <div className="space-y-2">
// //         <Label htmlFor="amount" className="text-gray-400">Enter Amount</Label>
// //  <Input
// //           id="amount"
// //           onChange={handleAmountChange}
// //           value={amount}
// //           // আপ-ডাউন অ্যারো সরানোর সিএসএস এবং প্রিমিয়াম লুক
// //           className="py-7 bg-[#1a1a1a] border-gray-800 text-white focus:ring-blue-500 text-lg [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
// //           placeholder="$ Enter Amount"
// //           type="number"
// //         />
// //       </div>

// //       <div className="space-y-2">
// //         <Label className="text-gray-400">Select Payment Method</Label>
// //         <RadioGroup 
// //           onValueChange={handlePaymentMethodChange}
// //           defaultValue="RAZORPAY" 
// //           className="flex flex-col gap-3"
// //         >
// //           {/* Razorpay Option */}
// //           <div className="flex items-center space-x-3 border border-gray-800 p-4 rounded-md bg-[#0b0b0b]">
// //             <RadioGroupItem value="RAZORPAY" id="r1" className="border-gray-400" />
// //             <Label htmlFor="r1" className="flex items-center gap-2 cursor-pointer">
// //               <span className="font-semibold">Razorpay</span>
// //               <DotFilledIcon className="text-blue-500 w-5 h-5" />
// //             </Label>
// //           </div>

// //           {/* Stripe Option */}
// //           <div className="flex items-center space-x-3 border border-gray-800 p-4 rounded-md bg-[#0b0b0b]">
// //             <RadioGroupItem value="STRIPE" id="r2" className="border-gray-400" />
// //             <Label htmlFor="r2" className="flex items-center gap-2 cursor-pointer">
// //               <span className="font-semibold">Stripe</span>
// //               <DotFilledIcon className="text-purple-500 w-5 h-5" />
// //             </Label>
// //           </div>
// //         </RadioGroup>
// //       </div>

// //       <Button 
// //         onClick={handleSubmit} 
// //         className="w-full py-7 bg-white text-black hover:bg-gray-200 font-bold text-lg mt-5"
// //       >
// //         Submit
// //       </Button>
// //     </div>
// //   )
// // }

// // export default TopupForm;



// // import React from 'react'

// // function TopupForm() {
// //   return (
// //     <div>TopupForm</div>
// //   )
// // }

// // export default TopupForm;





// import React, { useState } from 'react'
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Label } from "@/components/ui/label"
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
// import { DotFilledIcon } from '@radix-ui/react-icons'
// import { useDispatch } from 'react-redux'


// function TopupForm() {
//   const [amount, setAmount] = useState('');
//   const [paymentMethod, setPaymentMethod] = useState("RAZORPAY");
//   const dispatch=  useDispatch();
//   const handlePaymentMethodChange = (value) => {
//     setPaymentMethod(value);
//   }

//   const handleAmountChange = (e) => {
//     setAmount(e.target.value);
//   };
// // const handleSubmit = (e) => {
// //     e.preventDefault();
// //     if (!amount) return alert("Please enter amount");

// //     // এখন আর ডামি লিঙ্ক না, এই অ্যাকশনটা কল হবে
// //     dispatch(createPayment({
// //         jwt: localStorage.getItem("jwt"),
// //         amount: amount,
// //         paymentMethod: paymentMethod // এটা "STRIPE" পাঠাবে
// //     }));
// // };
//   // const handleSubmit = () => {
//   //   console.log(amount, paymentMethod);
//   //   dispatch(paymentMethod({jwt:localStorage.getItem("jwt"),
//   //     paymentMethod,
//   //     amount
//   //   }))
//   //   // এখানে তোর পেমেন্ট গেটওয়ে ইন্টিগ্রেশন হবে
//   // };
// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     console.log(amount, paymentMethod); // এখানে "RAZORPAY" দেখাবে

// //     // ভুল ছিল: paymentMethod({ amount })
    
// //     // সঠিক লজিক:
// //     if (paymentMethod === "RAZORPAY") {
// //         // যদি রেজোরপে হয়, তবে রেজোরপে-র অ্যাকশন কল হবে
// //         // সাধারণত এখানে পেমেন্ট গেটওয়ে ওপেন করার লজিক থাকে
// //         console.log("Processing Razorpay...");
        
// //         // ভিডিও অনুযায়ী এখানে হয়তো তোর dispatch(topUpWallet(...)) বা অন্য কিছু আছে
// //     } else {
// //         console.log("Processing Stripe or other...");
// //     }
// // };
// // const handleSubmit = (e) => {
// //     e.preventDefault();
    
// //     if (paymentMethod === "RAZORPAY") {
// //         // এটা একটা ডামি লিঙ্ক, তুই তোর নিজের কোনো পেমেন্ট পেজের লিঙ্ক দিতে পারিস
// //         window.location.href = "https://rzp.io/l/your_dummy_link"; 
// //     } else {
// //         window.location.href = "https://buy.stripe.com/test_dummy_link";
// //     }
// // };


//   return (
//     <div className="pt-10 space-y-5">
//       <div className="space-y-2">
//         <Label htmlFor="amount" className="text-gray-400">Enter Amount</Label>
//  <Input
//           id="amount"
//           onChange={handleAmountChange}
//           value={amount}
//           // আপ-ডাউন অ্যারো সরানোর সিএসএস এবং প্রিমিয়াম লুক
//           className="py-7 bg-[#1a1a1a] border-gray-800 text-white focus:ring-blue-500 text-lg [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
//           placeholder="$ Enter Amount"
//           type="number"
//         />
//       </div>

//       <div className="space-y-2">
//         <Label className="text-gray-400">Select Payment Method</Label>
//         <RadioGroup 
//           onValueChange={handlePaymentMethodChange}
//           defaultValue="RAZORPAY" 
//           className="flex flex-col gap-3"
//         >
//           {/* Razorpay Option */}
//           <div className="flex items-center space-x-3 border border-gray-800 p-4 rounded-md bg-[#0b0b0b]">
//             <RadioGroupItem value="RAZORPAY" id="r1" className="border-gray-400" />
//             <Label htmlFor="r1" className="flex items-center gap-2 cursor-pointer">
//               <span className="font-semibold">Razorpay</span>
//               <DotFilledIcon className="text-blue-500 w-5 h-5" />
//             </Label>
//           </div>

//           {/* Stripe Option */}
//           <div className="flex items-center space-x-3 border border-gray-800 p-4 rounded-md bg-[#0b0b0b]">
//             <RadioGroupItem value="STRIPE" id="r2" className="border-gray-400" />
//             <Label htmlFor="r2" className="flex items-center gap-2 cursor-pointer">
//               <span className="font-semibold">Stripe</span>
//               <DotFilledIcon className="text-purple-500 w-5 h-5" />
//             </Label>
//           </div>
//         </RadioGroup>
//       </div>

//       <Button 
//         onClick={handleSubmit} 
//         className="w-full py-7 bg-white text-black hover:bg-gray-200 font-bold text-lg mt-5"
//       >
//         Submit
//       </Button>
//     </div>
//   )
// }

// export default TopupForm;














import React, { useState } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { DotFilledIcon } from '@radix-ui/react-icons'

function TopupForm() {
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState("RAZORPAY");

  const handlePaymentMethodChange = (value) => {
    setPaymentMethod(value);
  }

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
    
  //   if (!amount) {
  //       alert("Please enter an amount");
  //       return;
  //   }

  //   // ডামি লিঙ্ক লজিক
  //   if (paymentMethod === "RAZORPAY") {
  //       // এটা রেজোরপে-র ডামি পেমেন্ট পেজ
  //       window.location.href = "https://rzp.io/l/test_payment_link"; 
  //   } else {
  //       // এটা স্ট্রাইপের ডামি পেমেন্ট পেজ
  //       window.location.href = "https://checkout.stripe.com/c/pay/test_session_example";
  //   }
  // };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount) return alert("Please enter amount");

    // অ্যামাউন্টটা সেভ করে রাখ যাতে ফিরে এসে ওয়ালেটে অ্যাড করা যায়
    localStorage.setItem("pending_amount", amount);

    if (paymentMethod === "RAZORPAY") {
        // ডামি সাকসেস দেখানোর জন্য আমরা ইউআরএল-এ একটা আইডি পাঠিয়ে দেব
        window.location.href = `https://rzp.io/l/test_link?order_id=fake_order_${Date.now()}`; 
    } else {
        window.location.href = `https://checkout.stripe.com/c/pay/test?order_id=fake_order_${Date.now()}`;
    }
};
  return (
    <div className="pt-10 space-y-5">
      <div className="space-y-2">
        <Label htmlFor="amount" className="text-gray-400">Enter Amount</Label>
        <Input
          id="amount"
          onChange={handleAmountChange}
          value={amount}
          className="py-7 bg-[#1a1a1a] border-gray-800 text-white focus:ring-blue-500 text-lg [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          placeholder="$ Enter Amount"
          type="number"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-gray-400">Select Payment Method</Label>
        <RadioGroup 
          onValueChange={handlePaymentMethodChange}
          defaultValue="RAZORPAY" 
          className="flex flex-col gap-3"
        >
          {/* Razorpay Option */}
          <div className="flex items-center space-x-3 border border-gray-800 p-4 rounded-md bg-[#0b0b0b]">
            <RadioGroupItem value="RAZORPAY" id="r1" className="border-gray-400" />
            <Label htmlFor="r1" className="flex items-center gap-2 cursor-pointer">
              <span className="font-semibold">Razorpay</span>
              <DotFilledIcon className="text-blue-500 w-5 h-5" />
            </Label>
          </div>

          {/* Stripe Option */}
          <div className="flex items-center space-x-3 border border-gray-800 p-4 rounded-md bg-[#0b0b0b]">
            <RadioGroupItem value="STRIPE" id="r2" className="border-gray-400" />
            <Label htmlFor="r2" className="flex items-center gap-2 cursor-pointer">
              <span className="font-semibold">Stripe</span>
              <DotFilledIcon className="text-purple-500 w-5 h-5" />
            </Label>
          </div>
        </RadioGroup>
      </div>

      <Button 
        onClick={handleSubmit} 
        className="w-full py-7 bg-white text-black hover:bg-gray-200 font-bold text-lg mt-5"
      >
        Submit
      </Button>
    </div>
  )
}

export default TopupForm;


// import React, { useState } from 'react';
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Label } from "@/components/ui/label";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { DotFilledIcon } from '@radix-ui/react-icons';

// function TopupForm() {
//     const [amount, setAmount] = useState('');
//     const [paymentMethod, setPaymentMethod] = useState("RAZORPAY");

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         if (!amount) return alert("Please enter amount");

//         // অ্যামাউন্ট সেভ করে রাখা যাতে পেমেন্ট সাকসেস হলে ওয়ালেটে যোগ করা যায়
//         localStorage.setItem("pending_amount", amount);

//         if (paymentMethod === "RAZORPAY") {
//             window.location.href = `https://rzp.io/l/test_link?order_id=fake_order_${Date.now()}&payment_id=pay_${Date.now()}`; 
//         } else {
//             window.location.href = `https://checkout.stripe.com/c/pay/test?order_id=fake_order_${Date.now()}&payment_id=pay_${Date.now()}`;
//         }
//     };

//     return (
//         <div className="pt-10 space-y-5">
//             <div className="space-y-2">
//                 <Label htmlFor="amount" className="text-gray-400">Enter Amount</Label>
//                 <Input
//                     id="amount"
//                     onChange={(e) => setAmount(e.target.value)}
//                     value={amount}
//                     className="py-7 bg-[#1a1a1a] border-gray-800 text-white text-lg"
//                     placeholder="$ Enter Amount"
//                     type="number"
//                 />
//             </div>

//             <div className="space-y-2">
//                 <Label className="text-gray-400">Select Payment Method</Label>
//                 <RadioGroup onValueChange={setPaymentMethod} defaultValue="RAZORPAY" className="flex flex-col gap-3">
//                     <div className="flex items-center space-x-3 border border-gray-800 p-4 rounded-md bg-[#0b0b0b]">
//                         <RadioGroupItem value="RAZORPAY" id="r1" />
//                         <Label htmlFor="r1" className="flex items-center gap-2 cursor-pointer">
//                             <span className="font-semibold">Razorpay</span>
//                             <DotFilledIcon className="text-blue-500 w-5 h-5" />
//                         </Label>
//                     </div>
//                     <div className="flex items-center space-x-3 border border-gray-800 p-4 rounded-md bg-[#0b0b0b]">
//                         <RadioGroupItem value="STRIPE" id="r2" />
//                         <Label htmlFor="r2" className="flex items-center gap-2 cursor-pointer">
//                             <span className="font-semibold">Stripe</span>
//                             <DotFilledIcon className="text-purple-500 w-5 h-5" />
//                         </Label>
//                     </div>
//                 </RadioGroup>
//             </div>

//             <Button onClick={handleSubmit} className="w-full py-7 bg-white text-black hover:bg-gray-200 font-bold text-lg">
//                 Submit
//             </Button>
//         </div>
//     );
// }

// export default TopupForm;