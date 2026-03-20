// import { Card,CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"
// import PaymentDetailsFrom from "./PaymentDetailsFrom";
// import { Button } from "@/components/ui/button";
// const PaymentDetails = () => {
//   return (
//     <div className="px-20">
//       <h1 className="text-3xl font-blod py-10">Payment Details</h1>
     
//     {true?<Card>
//       <CardHeader>
//         <CardTitle>
//           SBI Bank
//         </CardTitle>
//         <CardDescription>
//           A/C NO:
//           ************4078
//         </CardDescription>
//       </CardHeader>
//       <CardContent>
//         <div className="flex items-center">

//           <p className="w-32">A/C Holder</p>
//           <p className="text-gray-400">Surya</p>

//         </div>
//         <div className="flex items-center">
//         <p className="w-32">IFSC</p>

//         <p className="text-gray-400">:SBIB0000090</p>
//         </div>
//       </CardContent>
//      </Card>: <Dialog>
//         <DialogTrigger asChild>
//           <Button className="py-6 bg-white text-black hover:bg-gray-200 font-bold">
//             Add Payment Details
//           </Button>
//         </DialogTrigger>
//         <DialogContent className="bg-[#1a1a1a] border-gray-800 text-white">
//           <DialogHeader>
//             <DialogTitle className="text-xl">Add Bank Details</DialogTitle>
//           </DialogHeader>
          
//           {/* এখানে তোর পেমেন্ট ডিটেইলস ফর্মটা বসবে */}
//            <PaymentDetailsFrom/>
//         </DialogContent>
//       </Dialog>}

//      {/* <Dialog>
//   <DialogTrigger>Open</DialogTrigger>
//   <DialogContent>
//     <DialogHeader>
//       <DialogTitle>Are you absolutely sure?</DialogTitle>
//       <DialogDescription>
        
//       </DialogDescription>
//     </DialogHeader>
//   </DialogContent>
// </Dialog> */}

// {/* <Dialog>
//         <DialogTrigger asChild>
//           <Button className="py-6 bg-white text-black hover:bg-gray-200 font-bold">
//             Add Payment Details
//           </Button>
//         </DialogTrigger>
//         <DialogContent className="bg-[#1a1a1a] border-gray-800 text-white">
//           <DialogHeader>
//             <DialogTitle className="text-xl">Add Bank Details</DialogTitle>
//           </DialogHeader>
          
//           {/* এখানে তোর পেমেন্ট ডিটেইলস ফর্মটা বসবে */}
//            <PaymentDetailsFrom/>
//         </div></DialogContent>
//      // </Dialog> */}
//     </div>
//   )
// }

// // এই লাইনটা ছাড়া এরর কোনোদিন যাবে না
// export default PaymentDetails;


















// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"
// import PaymentDetailsFrom from "./PaymentDetailsFrom";
// import { Button } from "@/components/ui/button";
// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { getPaymentDetails } from "../Auth/State/Withdrawal/Action";

// const PaymentDetails = () => {
//   const {withdrawal}=useSelector(store=>store);
//   const dispatch=useDispatch();
//   // এই ভ্যালুটা true থাকলে কার্ড দেখাবে, false থাকলে 'Add Payment Details' বাটন দেখাবে
//   //const hasPaymentDetails = false; 
//    useEffect(()=>{
//     dispatch(getPaymentDetails({jwt:localStorage.getItem("jwt")}))
//    },[])
//   return (
//     <div className="px-20">
//       <h1 className="text-3xl font-bold py-10">Payment Details</h1>
      
//       {/* কন্ডিশন শুরু */}
//       {withdrawal.PaymentDetails ? (
//         <Card className="bg-[#1a1a1a] border-gray-800 text-white">
//           <CardHeader>
//             <CardTitle>SBI Bank</CardTitle>
//             <CardDescription className="text-gray-400">
//               A/C NO:{withdrawal.PaymentDetails?.accountNumber}
//             </CardDescription>
//           </CardHeader>
//           <CardContent className="space-y-2">
//             <div className="flex items-center">
//               <p className="w-32 text-gray-400">{withdrawal.PaymentDetails?.accountHolderName}</p>
//               <p>: Surya</p>
//             </div>
//             <div className="flex items-center">
//               <p className="w-32 text-gray-400">IFSC</p>
//               <p>{withdrawal.PaymentDetails?.bankName}</p>
//             </div>
//           </CardContent>
//         </Card>
//       ) : (
//         <Dialog>
//           <DialogTrigger asChild>
//             <Button className="py-6 bg-white text-black hover:bg-gray-200 font-bold">
//               Add Payment Details
//             </Button>
//           </DialogTrigger>
//           <DialogContent className="bg-[#1a1a1a] border-gray-800 text-white">
//             <DialogHeader>
//               <DialogTitle className="text-xl">Add Bank Details</DialogTitle>
//             </DialogHeader>
            
//             {/* পেমেন্ট ডিটেইলস ফর্ম */}
//             <PaymentDetailsFrom />



            
//           </DialogContent>
//         </Dialog>
//       )}
//       {/* কন্ডিশন শেষ */}
//     </div>
//   )
// }

// export default PaymentDetails;






import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import PaymentDetailsFrom from "./PaymentDetailsFrom";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPaymentDetails } from "../Auth/State/Withdrawal/Action";

const PaymentDetails = () => {
  const { withdrawal } = useSelector(store => store);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getPaymentDetails({ jwt: localStorage.getItem("jwt") }));
  }, [dispatch]);

  // Reducer থেকে ডাটা নেওয়া (p ছোট হাতের হবে)
  const paymentData = withdrawal.paymentDetails; 

  return (
    <div className="px-20">
      <h1 className="text-3xl font-bold py-10">Payment Details</h1>
      
      {/* যদি ডাটা থাকে তবে কার্ড দেখাবে */}
      {paymentData ? (
        <Card className="bg-[#1a1a1a] border-gray-800 text-white">
          <CardHeader>
            <CardTitle>{paymentData.bankName}</CardTitle>
            <CardDescription className="text-gray-400">
              A/C NO : {paymentData.accountNumber}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center">
              <p className="w-32 text-gray-400">A/C Holder</p>
              <p>: {paymentData.accountHolderName}</p>
            </div>
            <div className="flex items-center">
              <p className="w-32 text-gray-400">IFSC</p>
              <p>: {paymentData.ifsc}</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Dialog>
          <DialogTrigger asChild>
            <Button className="py-6 bg-white text-black hover:bg-gray-200 font-bold">
              Add Payment Details
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#1a1a1a] border-gray-800 text-white">
            <DialogHeader>
              <DialogTitle className="text-xl">Add Bank Details</DialogTitle>
            </DialogHeader>
            
            {/* পেমেন্ট ডিটেইলস ফর্ম */}
            <PaymentDetailsFrom />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default PaymentDetails;