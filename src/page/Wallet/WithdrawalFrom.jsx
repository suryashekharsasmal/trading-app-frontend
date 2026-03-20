// import React from 'react'

// const WithdrawalFrom=()=> {

//      const [amount, setAmount] = useState('');
//       const [paymentMethod, setPaymentMethod] = useState("RAZORPAY");
    
//       // ২. ইনপুট চেঞ্জ হ্যান্ডলার
//       const handleAmountChange = (e) => {
//         setAmount(e.target.value);
//         console.log("Current Amount:", e.target.value); // কনসোলে ভ্যালু আসবে
//       };
    
//       const handlePaymentMethodChange = (value) => {
//         setPaymentMethod(value);
//         console.log("Selected Method:", value);
//       };
    
//       const handleSubmit = () => {
//         console.log("Final Data to Submit:", { amount, paymentMethod });
//       };
//   return (
//     <div>WithdrawalFrom</div>
//   )
// }

// export default WithdrawalFrom;




// import React, { useState } from 'react'
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Label } from "@/components/ui/label"
// import { withdrawalRequest } from '../Auth/State/Withdrawal/Action';
// import { useSelector } from 'react-redux';

// function WithdrawalForm() {
//   const dispatch= useDispatch();
//     const {wallet, withdrawal}=useSelector(store=>store)
//   const [formData, setFormData] = useState({
//     amount: '',
//     bankAccountNumber: '',
//     ifscCode: '',
//     bankName: ''
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//     console.log(`Typing ${name}:`, value); // ইউটিউব স্টাইলে কনসোল লগ
//   };

//   const handleSubmit = () => {
//     dispatch(withdrawalRequest({amount,jwt:localStorage.getItem("jwt")}))
//     console.log("Withdrawal Request Sent:", formData);
//     // এখানে তোর ব্যাকএন্ডের API কল হবে
//   };

//   return (
//     <div className="pt-10 space-y-6">
//       {/* Amount Input */}
//       <div className="space-y-2">
//         <Label htmlFor="amount" className="text-gray-400">Withdraw Amount</Label>
//         <Input
//           name="amount"
//           id="amount"
//           onChange={handleChange}
//           value={formData.amount}
//           className="py-7 bg-[#1a1a1a] border-gray-800 text-white focus:ring-blue-500 text-lg [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
//           placeholder="$ Enter Amount"
//           type="number"
//         />
//       </div>

//       {/* Bank Account Number */}
//       <div className="space-y-2">
//         <Label htmlFor="bankAccountNumber" className="text-gray-400">{withdrawal.paymentDetails?bankAccountNumber}</Label>
//   
//         <Input
//           name="bankAccountNumber"
//           id="bankAccountNumber"
//           onChange={handleChange}
//           value={formData.bankAccountNumber}
//           className="py-7 bg-[#1a1a1a] border-gray-800 text-white focus:ring-blue-500"
//           placeholder="XXXX XXXX XXXX"
//         />
//       </div>

//       {/* IFSC Code */}
//       <div className="space-y-2">
//         <Label htmlFor="ifscCode" className="text-gray-400">IFSC Code</Label>
//         <Input
//           name="ifscCode"
//           id="ifscCode"
//           onChange={handleChange}
//           value={formData.ifscCode}
//           className="py-7 bg-[#1a1a1a] border-gray-800 text-white focus:ring-blue-500"
//           placeholder="SBIN0001234"
//         />
//       </div>

//       {/* Submit Button */}
//       <Button 
//         onClick={handleSubmit} 
//         className="w-full py-7 bg-white text-black hover:bg-gray-200 font-bold text-lg"
//       >
//         Withdraw Now
//       </Button>
//     </div>
//   )
// }

// export default WithdrawalForm; 






import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useDispatch, useSelector } from 'react-redux'; // মিসিং ছিল
import { withdrawalRequest } from '../Auth/State/Withdrawal/Action';

function WithdrawalForm() {
  const dispatch = useDispatch();
  const { wallet, withdrawal } = useSelector(store => store);
  
  const [formData, setFormData] = useState({
    amount: '',
    bankAccountNumber: '',
    ifscCode: '',
    bankName: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    console.log(`Typing ${name}:`, value); 
  };

  const handleSubmit = () => {
    // formData থেকে amount নিতে হবে
    dispatch(withdrawalRequest({
      amount: formData.amount, 
      jwt: localStorage.getItem("jwt")
    }));
    
    console.log("Withdrawal Request Sent ✅:", formData);
  };

  return (
    <div className="pt-10 space-y-6">
      {/* Wallet Balance Display (ইউটিউব স্টাইলে অ্যাড করলাম) */}
      <div className='flex justify-between items-center text-sm'>
         <p>Available Balance</p>
         <p className='font-bold'>${wallet.userWallet?.balance}</p>
      </div>

      {/* Amount Input */}
      <div className="space-y-2">
        <Label htmlFor="amount" className="text-gray-400">Withdraw Amount</Label>
        <Input
          name="amount"
          id="amount"
          onChange={handleChange}
          value={formData.amount}
          className="py-7 bg-[#1a1a1a] border-gray-800 text-white focus:ring-blue-500 text-lg"
          placeholder="$ Enter Amount"
          type="number"
        />
      </div>

      {/* Bank Account Number */}
      <div className="space-y-2">
        <Label htmlFor="bankAccountNumber" className="text-gray-400">
          {/* যদি রিডাক্সে ব্যাংক ডিটেইলস থাকে তবে সেটা দেখাবে */}
          Bank Account Number {withdrawal.paymentDetails && `(Saved: ${withdrawal.paymentDetails.accountNumber})`}
        </Label>
  
        <Input
          name="bankAccountNumber"
          id="bankAccountNumber"
          onChange={handleChange}
          value={formData.bankAccountNumber}
          className="py-7 bg-[#1a1a1a] border-gray-800 text-white focus:ring-blue-500"
          placeholder="XXXX XXXX XXXX"
        />
      </div>

      {/* IFSC Code */}
      <div className="space-y-2">
        <Label htmlFor="ifscCode" className="text-gray-400">IFSC Code</Label>
        <Input
          name="ifscCode"
          id="ifscCode"
          onChange={handleChange}
          value={formData.ifscCode}
          className="py-7 bg-[#1a1a1a] border-gray-800 text-white focus:ring-blue-500"
          placeholder="SBIN0001234"
        />
      </div>

      {/* Submit Button */}
      <Button 
        onClick={handleSubmit} 
        className="w-full py-7 bg-white text-black hover:bg-gray-200 font-bold text-lg"
      >
        Withdraw Now
      </Button>
    </div>
  );
}

export default WithdrawalForm;