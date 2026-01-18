

const RegisterPage = ()=>{

    return(
       <main className="h-screen w-full flex justify-center items-center bg-purple-200">

        <div className="border border-white min-h-110 min-w-80 rounded-2xl text-black bg-white">
            <h1 className="p-3 text-3xl">Register Page</h1>
            <h2>Sign up here </h2>
            <form  >
                <div className="flex justify-start items-start gap-x-1 px-8">
            <label  className="px-2">  first Name</label>
            <label  className="px-7">   last Name</label>
                </div>
                
                
                <div className=" px-5 flex gap-x-5   justify-start items-end-safe"  >
                
                <input className="border p-2 py-1 w-32 rounded-md" placeholder="   first name "/>
                <input className="border p-2 py-1 w-32  rounded-md" placeholder="   first name "/>
                 

                </div>
                
                <div className="p-1 px-5 flex flex-col justify-start items-start"  >
                <label  className="px-2">Email</label>
                <input className="border p-2 py-1 w-70 rounded-md" placeholder="  enter your email here"/>


                </div>
                <div className="p-1 px-5 flex flex-col justify-start items-start"  >
                <label  className="px-2">Password</label>
                <input className="border p-2  py-1 w-70 rounded-md" placeholder="  enter your password here " type="Password"/>

             </div>
                <div className="p-1 px-5 flex flex-col justify-start items-start"  >
                <label  className="px-2">Phone</label>
                <input className="p-2 px-2 border  py-1 w-70 rounded-md" placeholder="  enter your password here " type="number"/>
                </div>
                <div className="p-2.5 ">
                    <button className="border py-1 bg-black text-white w-70 rounded-md"> Submit</button>
                </div>
            </form>
        </div>
        
       </main>


    )
    
}
export default RegisterPage
