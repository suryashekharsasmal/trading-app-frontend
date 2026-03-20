
// // // import React from 'react'
// // // import { CardHeader } from 'tradingfrontend/src/components/ui/card';

// // // function Profile() {
// // //   return (
// // //     <div className='flex flex-col items-center mb-5'>

// // //       <div className='pt-10 w-full lg:w-[60%]'>

// // //         <Card>
// // //           <CardHeader className="pb-9">

// // //           </CardHeader>
// // //         </Card>
// // //       </div>

// // //     </div>
// // //   )
// // // }

// // // export default Profile;





// import React from 'react'
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { VerifiedIcon } from 'lucide-react'
// import { Dialog } from 'radix-ui'
// import { DialogContent, DialogHeader, DialogTitle, DialogTrigger } from 'tradingfrontend/src/components/ui/dialog'
// import { Button } from 'tradingfrontend/src/components/ui/button'
// import AccountVarificationFrom from './AccountVarificationFrom'
// // import { Button } from "@/components/ui/button"


// const Profile = () => {
//   const handleEnableTwoStepVerification=()=>{
//     console.log("two step varification")
//   }
//   return (
//     <div className='flex flex-col items-center mb-5 p-5'>
//       <div className='pt-10 w-full lg:w-[60%] space-y-6'>
        
//         {/* 1. Your Information Card */}
//         <Card className="bg-[#1a1a1a] border-gray-800 text-white">
//           <CardHeader>
//             <CardTitle className="text-xl">Your Information</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className='grid grid-cols-1 md:grid-cols-2 gap-y-7 gap-x-10'>
//               <div className='flex items-center gap-2'>
//                 <p className='w-[9rem] text-gray-400'>Email :</p>
//                 <p>surya@example.com</p>
//               </div>
//               <div className='flex items-center gap-2'>
//                 <p className='w-[9rem] text-gray-400'>Full Name :</p>
//                 <p>Surya Shekhar Sasmal</p>
//               </div>
//               <div className='flex items-center gap-2'>
//                 <p className='w-[9rem] text-gray-400'>Date Of Birth :</p>
//                 <p>25/12/2000</p>
//               </div>
//               <div className='flex items-center gap-2'>
//                 <p className='w-[9rem] text-gray-400'>Nationality :</p>
//                 <p>Indian</p>
//               </div>
//               <div className='flex items-center gap-2'>
//                 <p className='w-[9rem] text-gray-400'>Address :</p>
//                 <p>Haldia</p>
//               </div>
//               <div className='flex items-center gap-2'>
//                 <p className='w-[9rem] text-gray-400'>City :</p>
//                 <p>Purba Medinipur</p>
//               </div>
//               <div className='flex items-center gap-2'>
//                 <p className='w-[9rem] text-gray-400'>Postcode :</p>
//                 <p>721602</p>
//               </div>
//               <div className='flex items-center gap-2'>
//                 <p className='w-[9rem] text-gray-400'>Country :</p>
//                 <p>India</p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         <div className="mt-6">

//         <Card className="bg-[#1a1a1a] border-gray-800 text-white">
//   <CardHeader>
//     <div className='flex items-center gap-3'>
//       <CardTitle className="text-xl font-bold">2 Step Verification</CardTitle>
      
//       {/* লজিক: ভিডিও অনুযায়ী enabled false থাকলে orange ব্যাজ */}
//       {false ? (
//         <Badge className="bg-green-500/10 text-green-500 border-none px-3">
//           <VerifiedIcon/>
//           Enabled
//         </Badge>
//       ) : (
//         <Badge className="bg-orange-500/10 text-orange-500 border-none px-3">
//           Disabled
//         </Badge>
//       )}
//     </div>
//   </CardHeader>

//   <CardContent>
//   <div>
//     <Dialog>
//       <DialogTrigger>
//         <Button>Enable two step verification</Button>
//       </DialogTrigger>
//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Verifiy your acount</DialogTitle>
//         </DialogHeader>
//         <AccountVarificationFrom HandleSubmit={handleEnableTwoStepVerification}/>
//       </DialogContent>
//     </Dialog>
//   </div>
//   </CardContent>
//   </Card>
//         </div>
//         </div>

//       </div>
    
//   )
// }

// export default Profile;




import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { VerifiedIcon } from 'lucide-react'
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import AccountVarificationFrom from './AccountVarificationFrom'
import { useSelector } from 'react-redux'
import { store } from '../Auth/State/Store'

const Profile = () => {
  const {auth}=useSelector(store=>store)
  const handleEnableTwoStepVerification = () => {
    console.log("two step verification")
  }

  return (
    <div className='flex flex-col items-center mb-5 p-5'>
      <div className='pt-10 w-full lg:w-[60%] space-y-6'>
        
        {/* 1. Your Information Card */}
        <Card className="bg-[#1a1a1a] border-gray-800 text-white">
          <CardHeader>
            <CardTitle className="text-xl font-bold">Your Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-y-7 gap-x-10'>
              <div className='flex items-center gap-2'>
                <p className='w-[9rem] text-gray-400'>Email :</p>
                <p>
                  {auth.user?.email}
                </p>
              </div>
              <div className='flex items-center gap-2'>
                <p className='w-[9rem] text-gray-400'>Full Name :</p>
                <p>{auth.user?.fullName}</p>
              </div>
              <div className='flex items-center gap-2'>
                <p className='w-[9rem] text-gray-400'>Date Of Birth :</p>
                <p>25/12/2000</p>
              </div>
              <div className='flex items-center gap-2'>
                <p className='w-[9rem] text-gray-400'>Nationality :</p>
                <p>Indian</p>
              </div>
              <div className='flex items-center gap-2'>
                <p className='w-[9rem] text-gray-400'>Address :</p>
                <p>Haldia</p>
              </div>
              <div className='flex items-center gap-2'>
                <p className='w-[9rem] text-gray-400'>City :</p>
                <p>Purba Medinipur</p>
              </div>
              <div className='flex items-center gap-2'>
                <p className='w-[9rem] text-gray-400'>Postcode :</p>
                <p>721602</p>
              </div>
              <div className='flex items-center gap-2'>
                <p className='w-[9rem] text-gray-400'>Country :</p>
                <p>India</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 2. 2 Step Verification Card */}
        <Card className="bg-[#1a1a1a] border-gray-800 text-white">
          <CardHeader>
            <div className='flex items-center gap-3'>
              <CardTitle className="text-xl font-bold">2 Step Verification</CardTitle>
              
              {/* Conditional Badge */}
              {false ? (
                <Badge className="flex items-center gap-1 bg-green-500/10 text-green-500 border-none px-3">
                  <VerifiedIcon className="h-4 w-4"/>
                  Enabled
                </Badge>
              ) : (
                <Badge className="bg-orange-500/10 text-orange-500 border-none px-3">
                  Disabled
                </Badge>
              )}
            </div>
          </CardHeader>

          <CardContent>
            <div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-white text-black hover:bg-gray-200">
                    Enable two step verification
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#1a1a1a] border-gray-800 text-white">
                  <DialogHeader>
                    <DialogTitle className="text-center text-xl font-bold">Verify your account</DialogTitle>
                  </DialogHeader>
                  {/* ফর্ম কম্পোনেন্ট */}
                  <AccountVarificationFrom HandleSubmit={handleEnableTwoStepVerification}/>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}

export default Profile;