// import {Input} from '@/components/ui/input'
// import React, { useState } from 'react'

// const TransferFrom=()=> {
//     const[formData, setFormData]=React.useState({
//         amount:""
//     })
//     const handleChange=(e)=>{

//     }
//   return (
//     <div  className='pt-10 space-y-5' >
//         <div>
//             <h1 className='pt-10'>Enter Amount</h1>
//             <Input  name="amount"
//             onChange={handleChange}
//             value={formData.amount}
//             className="py-7"
//             placeholder="$9999"
//             />
//         </div>


//             <div>
//             <h1 className='pt-10'>Walletid</h1>
//             <Input  name="Walletid"
//             onChange={handleChange}
//             value={formData.Walletid}
//             className="py-7"
//             placeholder="ADER4555"
//             />
//         </div>
        
//             <div>
//             <h1 className='pt-10'>Purpose</h1>
//             <Input  name="Purpose"
//             onChange={handleChange}
//             value={formData.purpose}
//             className="py-7"
//             placeholder="gift for my fd...."
//             />
//         </div>
//     </div>
//   )
// }

// export default TransferFrom;





import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button' // বাটন অ্যাড করা হয়েছে
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { store } from '../Auth/State/Store'
import { transferMoney } from '../Auth/State/Wallet/Action'

const TransferFrom = () => {
    const dispatch= useDispatch();
    // const {wallet}=useSelector(store=>store);
    const wallet = useSelector(state => state.wallet);
    const [formData, setFormData] = React.useState({
        amount: "",
        walletId: "", // নামগুলো ছোট হাতের রাখা ভালো (convention)
        purpose: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        // ইউটিউব ভিডিওর মতো কনসোল প্রিন্ট
        console.log(name + " : ", value);
    }

    // const handleSubmit = () => {
    //     dispatch(transferMoney({
    //         jwt:localStorage.getItem("jwt"),
    //         walletId:formData.walletId,
    //         reqData:{
    //             amount:formData.amount,
    //             purpose:formData.purpose,
    //         }
    //     }))
    //     console.log("Final Transfer Data: ", formData);
    // }
const handleSubmit = () => {
    dispatch(transferMoney({
        jwt: localStorage.getItem("jwt"),
        walletId: Number(formData.walletId),
        amount: Number(formData.amount)
    }))
    console.log("Final Transfer Data: ", formData);
}
    return (
        <div className='pt-10 space-y-5'>
            {/* Amount Section */}
            <div>
                <h1 className='pb-2 text-gray-400'>Enter Amount</h1>
                <Input 
                    name="amount"
                    onChange={handleChange}
                    value={formData.amount}
                    className="py-7 bg-[#1a1a1a] border-gray-800 text-white"
                    placeholder="$9999"
                    type="number"
                />
            </div>

            {/* Wallet ID Section */}
            <div>
                <h1 className='pb-2 text-gray-400'>Wallet Id</h1>
                <Input 
                    name="walletId"
                    onChange={handleChange}
                    value={formData.walletId}
                    className="py-7 bg-[#1a1a1a] border-gray-800 text-white"
                    placeholder="#ADER4555"
                />
            </div>

            {/* Purpose Section */}
            <div>
                <h1 className='pb-2 text-gray-400'>Purpose</h1>
                <Input 
                    name="purpose"
                    onChange={handleChange}
                    value={formData.purpose}
                    className="py-7 bg-[#1a1a1a] border-gray-800 text-white"
                    placeholder="gift for my friend...."
                />
            </div>

            {/* Submit Button - ভিডিওর মতো একদম নিচে */}
            <Button 
                onClick={handleSubmit}
                className="w-full py-7 bg-white text-black hover:bg-gray-200 font-bold text-lg mt-5"
            >
                Send Money
            </Button>
        </div>
    )
}

export default TransferFrom;










