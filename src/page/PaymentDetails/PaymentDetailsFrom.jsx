// import React from 'react'

// function PaymentDetailsFrom() {
//   return (
//     <div>PaymentDetailsFrom</div>
//   )
// }






// import React from 'react'
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Label } from "@/components/ui/label"
// import { Dialog} from '@/components/ui/dialog'

// const PaymentDetailsFrom = () => {
//     const [formData, setFormData] = React.useState({
//         accountHolderName: "",
//         ifsc: "",
//         accountNumber: "",
//         confirmAccountNumber: "",
//         bankName: ""
//     })

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({ ...formData, [name]: value });
//         // ইউটিউব ভিডিওর মতো কনসোল প্রিন্ট
//         console.log(name, " : ", value);
//     }

//     const handleSubmit = (e) => {
//         // e.preventDefault(); // ভিডিওতে থাকলে দিবি
//         console.log("Form Submitted: ", formData);
//     }

//     return (
//         <div className='px-2 space-y-3'>
//             <div className='space-y-2'>
//                 <Label htmlFor="accountHolderName">Account Holder Name</Label>
//                 <Input
//                     name="accountHolderName"
//                     onChange={handleChange}
//                     value={formData.accountHolderName}
//                     placeholder="Enter account holder name"
//                     className="py-5"
//                 />
//             </div>
//             <div className='space-y-2'>
//                 <Label htmlFor="ifsc">IFSC Code</Label>
//                 <Input
//                     name="ifsc"
//                     onChange={handleChange}
//                     value={formData.ifsc}
//                     placeholder="IFSC Code"
//                     className="py-5"
//                 />
//             </div>
//             <div className='space-y-2'>
//                 <Label htmlFor="accountNumber">Account Number</Label>
//                 <Input
//                     name="accountNumber"
//                     onChange={handleChange}
//                     value={formData.accountNumber}
//                     placeholder="Account Number"
//                     className="py-5"
//                 />
//             </div>
//             <div className='space-y-2'>
//                 <Label htmlFor="confirmAccountNumber">Confirm Account Number</Label>
//                 <Input
//                     name="confirmAccountNumber"
//                     onChange={handleChange}
//                     value={formData.confirmAccountNumber}
//                     placeholder="Confirm Account Number"
//                     className="py-5"
//                 />
//             </div>
//             <div className='space-y-2'>
//                 <Label htmlFor="bankName">Bank Name</Label>
//                 <Input
//                     name="bankName"
//                     onChange={handleChange}
//                     value={formData.bankName}
//                     placeholder="Bank Name"
//                     className="py-5"
//                 />
//             </div>
//             {/* <DialogClose className="w-full">
//    <Button 
//                 onClick={handleSubmit}
//                 className="w-full py-6 text-xl font-bold mt-5"
//             >
//                 Submit
//             </Button>
//             </DialogClose> */}

//             <Dialog.Close asChild>
//   <Button onClick={handleSubmit} className="w-full py-6 text-xl font-bold mt-5">
//     submit
//   </Button>
// </Dialog.Close>
         
//         </div>
//     )
// }

// export default PaymentDetailsFrom;











// import React, { useState } from 'react'
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Label } from "@/components/ui/label"
// import { DialogClose } from "@/components/ui/dialog"
// import { useDispatch } from 'react-redux'
// import { addPaymentDetails } from '../Auth/State/Withdrawal/Action'

// const PaymentDetailsFrom = () => {
//   const dispatch=useDispatch();
//   const [formData, setFormData] = useState({
//     accountHolderName: "",
//     ifsc: "",
//     accountNumber: "",
//     confirmAccountNumber: "",
//     bankName: ""
//   });

//   // 🔥 handle input change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   // 🔥 handle submit
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // basic validation
//     if (formData.accountNumber !== formData.confirmAccountNumber) {
//       alert("Account number does not match ❌");
//       return;
//     }

//     console.log("Form Submitted ✅:", formData);
//   };

//   const onSubmit=(data)=>{
//     dispatch(addPaymentDetails({
//       paymentDetails:data,
//       jwt:localStorage.getItem("jwt")
//     }))
//     console.log(data);
//   };
//   return (
//     <div className='px-2 space-y-3'>

//       <div className='space-y-2'>
//         <Label>Account Holder Name</Label>
//         <Input
//           name="accountHolderName"
//           value={formData.accountHolderName}
//           onChange={handleChange}
//           placeholder="Enter account holder name"
//           className="py-5"
//         />
//       </div>

//       <div className='space-y-2'>
//         <Label>IFSC Code</Label>
//         <Input
//           name="ifsc"
//           value={formData.ifsc}
//           onChange={handleChange}
//           placeholder="Enter IFSC Code"
//           className="py-5"
//         />
//       </div>

//       <div className='space-y-2'>
//         <Label>Account Number</Label>
//         <Input
//           name="accountNumber"
//           value={formData.accountNumber}
//           onChange={handleChange}
//           placeholder="Enter Account Number"
//           className="py-5"
//         />
//       </div>

//       <div className='space-y-2'>
//         <Label>Confirm Account Number</Label>
//         <Input
//           name="confirmAccountNumber"
//           value={formData.confirmAccountNumber}
//           onChange={handleChange}
//           placeholder="Confirm Account Number"
//           className="py-5"
//         />
//       </div>

//       <div className='space-y-2'>
//         <Label>Bank Name</Label>
//         <Input
//           name="bankName"
//           value={formData.bankName}
//           onChange={handleChange}
//           placeholder="Enter Bank Name"
//           className="py-5"
//         />
//       </div>

//       {/* 🔥 Submit Button */}
//       <DialogClose asChild>
//         <Button
//           onClick={handleSubmit}
//           className="w-full py-6 text-lg font-semibold mt-5"
//         >
//           Submit
//         </Button>
//       </DialogClose>

//     </div>
//   );
// };

// export default PaymentDetailsFrom;








import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { DialogClose } from "@/components/ui/dialog";
import { useDispatch } from 'react-redux';
import { addPaymentDetails } from '../Auth/State/Withdrawal/Action';

const PaymentDetailsFrom = () => {
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        accountHolderName: "",
        ifsc: "",
        accountNumber: "",
        confirmAccountNumber: "",
        bankName: ""
    });

    // input change handle করা
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // সাবমিট লজিক (Redux Action Call)
    const handleSubmit = () => {
        // Basic Validation
        if (formData.accountNumber !== formData.confirmAccountNumber) {
            alert("Account number does not match ❌");
            return;
        }

        console.log("Submitting Payment Details ✅:", formData);

        // অ্যাকশন ডিসপ্যাচ করা
        dispatch(addPaymentDetails({
            paymentDetails: formData,
            jwt: localStorage.getItem("jwt")
        }));
    };

    return (
        <div className='px-2 space-y-3'>
            <div className='space-y-2'>
                <Label>Account Holder Name</Label>
                <Input
                    name="accountHolderName"
                    value={formData.accountHolderName}
                    onChange={handleChange}
                    placeholder="Enter account holder name"
                    className="py-5 bg-[#1a1a1a] border-gray-800 text-white"
                />
            </div>

            <div className='space-y-2'>
                <Label>IFSC Code</Label>
                <Input
                    name="ifsc"
                    value={formData.ifsc}
                    onChange={handleChange}
                    placeholder="Enter IFSC Code"
                    className="py-5 bg-[#1a1a1a] border-gray-800 text-white"
                />
            </div>

            <div className='space-y-2'>
                <Label>Account Number</Label>
                <Input
                    name="accountNumber"
                    value={formData.accountNumber}
                    onChange={handleChange}
                    placeholder="Enter Account Number"
                    className="py-5 bg-[#1a1a1a] border-gray-800 text-white"
                />
            </div>

            <div className='space-y-2'>
                <Label>Confirm Account Number</Label>
                <Input
                    name="confirmAccountNumber"
                    value={formData.confirmAccountNumber}
                    onChange={handleChange}
                    placeholder="Confirm Account Number"
                    className="py-5 bg-[#1a1a1a] border-gray-800 text-white"
                />
            </div>

            <div className='space-y-2'>
                <Label>Bank Name</Label>
                <Input
                    name="bankName"
                    value={formData.bankName}
                    onChange={handleChange}
                    placeholder="Enter Bank Name"
                    className="py-5 bg-[#1a1a1a] border-gray-800 text-white"
                />
            </div>

            {/* DialogClose বাটনে handleSubmit কানেক্ট করা হয়েছে */}
            <DialogClose asChild>
                <Button
                    onClick={handleSubmit}
                    className="w-full py-6 text-lg font-semibold mt-5 bg-white text-black hover:bg-gray-200"
                >
                    Submit
                </Button>
            </DialogClose>
        </div>
    );
};

export default PaymentDetailsFrom;

// import React, { useState } from 'react'
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Label } from "@/components/ui/label"

// const PaymentDetailsForm = () => {  // Fixed typo: From -> Form
//     const [formData, setFormData] = useState({
//         accountHolderName: "",
//         ifsc: "",
//         accountNumber: "",
//         confirmAccountNumber: "",
//         bankName: ""
//     })

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData({ ...formData, [name]: value });
//         console.log(name + " : ", value);
//     }

//     const handleSubmit = (e) => {
//         e.preventDefault(); // Add this to prevent page reload
//         console.log("Final Submitted Data: ", formData);
//     }

//     return (
//         <form onSubmit={handleSubmit} className='px-2 space-y-3'> {/* Change div to form */}
//             <div className='space-y-2'>
//                 <Label>Account Holder Name</Label>
//                 <Input
//                     name="accountHolderName"
//                     onChange={handleChange}
//                     value={formData.accountHolderName}
//                     placeholder="Enter account holder name"
//                     className="py-5 bg-[#1a1a1a] border-gray-800 text-white"
//                 />
//             </div>
//             <div className='space-y-2'>
//                 <Label>IFSC Code</Label>
//                 <Input
//                     name="ifsc"
//                     onChange={handleChange}
//                     value={formData.ifsc}
//                     placeholder="IFSC Code"
//                     className="py-5 bg-[#1a1a1a] border-gray-800 text-white"
//                 />
//             </div>
//             <div className='space-y-2'>
//                 <Label>Account Number</Label>
//                 <Input
//                     name="accountNumber"
//                     onChange={handleChange}
//                     value={formData.accountNumber}
//                     placeholder="Account Number"
//                     className="py-5 bg-[#1a1a1a] border-gray-800 text-white"
//                 />
//             </div>
//             <div className='space-y-2'>
//                 <Label>Confirm Account Number</Label>
//                 <Input
//                     name="confirmAccountNumber"
//                     onChange={handleChange}
//                     value={formData.confirmAccountNumber}
//                     placeholder="Confirm Account Number"
//                     className="py-5 bg-[#1a1a1a] border-gray-800 text-white"
//                 />
//             </div>
//             <div className='space-y-2'>
//                 <Label>Bank Name</Label>
//                 <Input
//                     name="bankName"
//                     onChange={handleChange}
//                     value={formData.bankName}
//                     placeholder="Bank Name"
//                     className="py-5 bg-[#1a1a1a] border-gray-800 text-white"
//                 />
//             </div>
//             <Button 
//                 type="submit" // Add type="submit"
//                 className="w-full py-6 text-xl font-bold mt-5 bg-white text-black hover:bg-gray-200"
//             >
//                 Submit
//             </Button>
//         </form> // Close form tag
//     )
// }

// export default PaymentDetailsForm; // Fixed typo in export