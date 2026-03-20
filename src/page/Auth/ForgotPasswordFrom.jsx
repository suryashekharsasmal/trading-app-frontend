// import React from 'react'

// const ForgotPasswordFrom = () => {
//   return (
//     <div>ForgotPasswordFrom</div>
//   )
// }

// export default ForgotPasswordFrom;




import React from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

const ForgotPasswordFrom = () => {

const [email,setEmail]=React.useState("")

const handleSubmit=(e)=>{
e.preventDefault()
console.log("Reset link sent to:",email)
}

return (

<form onSubmit={handleSubmit} className="space-y-5 w-full">

<h2 className="text-2xl font-bold text-center text-white mb-4">
Forgot Password
</h2>

<div className="space-y-2">
<Label>Email Address</Label>
<Input
type="email"
placeholder="Enter your email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="py-6"
/>
</div>

<Button
type="submit"
className="w-full py-6 text-lg font-semibold mt-3"
>
Submit
</Button>

</form>

)
}

export default ForgotPasswordFrom