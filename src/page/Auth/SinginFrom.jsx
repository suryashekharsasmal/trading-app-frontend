// // import React from 'react'

// // function SinginFrom() {
// //   return (
// //     <div>SinginFrom</div>
// //   )
// // }

// // export default SinginFrom

// // import React from "react"
// // import { Input } from "@/components/ui/input"
// // import { Button } from "@/components/ui/button"
// // import { Label } from "@/components/ui/label"

// // function SinginFrom() {

// // const [formData,setFormData]=React.useState({
// // name:"",
// // email:"",
// // age:""
// // })

// // const handleChange=(e)=>{
// // const {name,value}=e.target
// // setFormData({...formData,[name]:value})
// // }

// // const handleSubmit=(e)=>{
// // e.preventDefault()

// // if(Number(formData.age) <= 15){
// // alert("Age must be above 15 to signin")
// // return
// // }

// // console.log("Signin Success :",formData)
// // }

// // return (

// // <form onSubmit={handleSubmit} className="space-y-5 w-full">

// // <h2 className="text-2xl font-bold text-center text-white mb-4">
// // Sign In
// // </h2>

// // <div className="space-y-2">
// // <Label>Full Name</Label>
// // <Input
// // name="name"
// // placeholder="Enter your name"
// // value={formData.name}
// // onChange={handleChange}
// // className="py-6"
// // />
// // </div>

// // <div className="space-y-2">
// // <Label>Email</Label>
// // <Input
// // type="email"
// // name="email"
// // placeholder="Enter your email"
// // value={formData.email}
// // onChange={handleChange}
// // className="py-6"
// // />
// // </div>

// // <div className="space-y-2">
// // <Label>Age</Label>
// // <Input
// // type="number"
// // name="age"
// // placeholder="Enter your age"
// // value={formData.age}
// // onChange={handleChange}
// // className="py-6"
// // />
// // </div>

// // <Button
// // type="submit"
// // className="w-full py-6 text-lg font-semibold mt-3"
// // >
// // Sign In
// // </Button>

// // </form>

// // )
// // }

// // export default SinginFrom








// import React from "react"
// import { Input } from "@/components/ui/input"
// import { Button } from "@/components/ui/button"
// import { Label } from "@/components/ui/label"
// import { useDispatch } from "react-redux"
// import { login } from "../Action/Action"

// function SinginFrom() {
// const dispatch=useDispatch()
// const [formData,setFormData]=React.useState({
// email:"",
// password:""
// })

// const handleChange=(e)=>{
// const {name,value}=e.target
// setFormData({...formData,[name]:value})
// }

// const handleSubmit=(e)=>{
// e.preventDefault()
// dispatch(login(data))
// console.log("Signin Success :",formData)
// }

// return (

// <form onSubmit={handleSubmit} className="space-y-5 w-full">

// <h2 className="text-2xl font-bold text-center text-white mb-4">
// Sign In
// </h2>

// <div className="space-y-2">
// <Label>Email</Label>
// <Input
// type="email"
// name="email"
// placeholder="Enter your email"
// value={formData.email}
// onChange={handleChange}
// className="py-6"
// />
// </div>

// <div className="space-y-2">
// <Label>Password</Label>
// <Input
// type="password"
// name="password"
// placeholder="Enter password"
// value={formData.password}
// onChange={handleChange}
// className="py-6"
// />
// </div>

// <Button
// type="submit"
// className="w-full py-6 text-lg font-semibold mt-3"
// >
// Sign In
// </Button>

// </form>

// )
// }

// export default SinginFrom



import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useDispatch } from "react-redux";
import  {login} from "../Action/Action";
import { useNavigate } from "react-router-dom";

function SinginFrom() {
  const dispatch = useDispatch();
  const navigate=useNavigate();
  const [formData, setFormData] = React.useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(login(formData,navigate)); // fixed
    console.log("Signin Success:", formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 w-full">
      
      <h2 className="text-2xl font-bold text-center text-white mb-4">
        Sign In
      </h2>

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
        Sign In
      </Button>

    </form>
  );
}

export default SinginFrom;