// import React, { useState } from 'react'
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"

// import {
//   InputOTP,
//   InputOTPGroup,
//   InputOTPSeparator,
//   InputOTPSlot,
// } from "@/components/ui/input-otp"
// import { DialogClose } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// function AccountVarificationFrom() {

//     const [value,setValue]=useState("");

//     const handleSubmit=()=>{
//         console.log(value);
//     }
//   return (
//     <div className='flex justify-center'>
//         <div className='space-y-5 mt-10 w-full'>
//             <div className='flex justify-between items-center'>
//                 <p>Email:</p>
//                 <p>suryashekharsasmal@gmail.com</p>
//                 <Dialog>
//   <DialogTrigger>
//     sent OTP
//   </DialogTrigger>
//   <DialogContent>
//     <DialogHeader>
//       <DialogTitle>Enter OTP</DialogTitle>

//     </DialogHeader>
//     <div className='py-6 flex gap-10 justify-center items-center'>
//            <InputOTP
//            value={value}
//            onChange={(value)=>setValue(value)}
//            maxLength={6}>
//   <InputOTPGroup>
//     <InputOTPSlot index={0} />
//     <InputOTPSlot index={1} />
//     <InputOTPSlot index={2} />
//   </InputOTPGroup>
//   <InputOTPSeparator />
//   <InputOTPGroup>
//     <InputOTPSlot index={3} />
//     <InputOTPSlot index={4} />
//     <InputOTPSlot index={5} />
//   </InputOTPGroup>
// </InputOTP>
// <DialogClose>
//     <Button
//     onClick={handleSubmit}
//     className={"w-[5rem]"}>
//         submit
//     </Button>
// </DialogClose>
//     </div>
//   </DialogContent>
// </Dialog>
//             </div>
//         </div>

//     </div>
//   )
// }

// export default AccountVarificationFrom



import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"

import { Button } from '@/components/ui/button';

function AccountVarificationFrom() {

  const [value, setValue] = useState("");

  const handleSubmit = () => {
    console.log(value);
  }

  return (
    <div className='flex justify-center'>
      <div className='space-y-5 mt-10 w-full'>
        <div className='flex justify-between items-center'>
          
          <p>Email:</p>
          <p>suryashekharsasmal@gmail.com</p>

          <Dialog>
            <DialogTrigger>
              sent OTP
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>Enter OTP</DialogTitle>
              </DialogHeader>

              <div className='py-6 flex gap-10 justify-center items-center'>

                <InputOTP
                  value={value}
                  onChange={(value) => setValue(value)}
                  maxLength={6}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>

                  <InputOTPSeparator />

                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>

                {/* ✅ FIX HERE */}
                <Dialog.Close asChild>
                  <Button
                    onClick={handleSubmit}
                    className="w-[5rem]"
                  >
                    submit
                  </Button>
                </Dialog.Close>

              </div>
            </DialogContent>
          </Dialog>

        </div>
      </div>
    </div>
  )
}

export default AccountVarificationFrom;