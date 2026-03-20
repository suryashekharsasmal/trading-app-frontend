


import React from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useDispatch } from "react-redux"
import { register } from "../Action/Action"

const SingupFrom = () => {

const dispatch = useDispatch()

const [formData,setFormData] = React.useState({
fullName:"",
email:"",
age:"",
password:""
})

const handleChange = (e) => {
const {name,value} = e.target

setFormData({
...formData,
[name]:value
})
}

const handleSubmit = (e) => {
e.preventDefault()

if(Number(formData.age) <= 15){
alert("Age must be above 15")
return
}

dispatch(register(formData))

console.log("Signup Data :",formData)
}

return (

<form onSubmit={handleSubmit} className="space-y-5 w-full">

<h2 className="text-2xl font-bold text-center text-white mb-4">
Create Account
</h2>

<div className="space-y-2">
<Label>Full Name</Label>
<Input
name="fullName"
placeholder="Enter your full name"
value={formData.fullName}
onChange={handleChange}
className="py-6"
/>
</div>

<div className="space-y-2">
<Label>Email</Label>
<Input
type="email"
name="email"
placeholder="Enter your email"
value={formData.email}
onChange={handleChange}
className="py-6"
/>
</div>

<div className="space-y-2">
<Label>Age</Label>
<Input
type="number"
name="age"
placeholder="Enter your age"
value={formData.age}
onChange={handleChange}
className="py-6"
/>
</div>

<div className="space-y-2">
<Label>Password</Label>
<Input
type="password"
name="password"
placeholder="Enter password"
value={formData.password}
onChange={handleChange}
className="py-6"
/>
</div>

<Button
type="submit"
className="w-full py-6 text-lg font-semibold mt-3"
>
Create Account
</Button>

</form>

)
}

export default SingupFrom