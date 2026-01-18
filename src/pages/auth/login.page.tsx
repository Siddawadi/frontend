const LoginPage = () => {
  return (
    <main className="h-screen w-full flex justify-center items-center bg-purple-200">
      <div className="border border-white text-black min-h-80 min-w-[320px] rounded-2xl p-4 bg-white">
        <h1 className="text-3xl text-black py-2">Login Page</h1>
        <h2 className="text-black text-sm mb-4">
          Please provide all the necessary data
        </h2>

        <form className="text-black flex flex-col gap-3">
          <div className="flex flex-col items-start">
            <label>Email</label>
            <input
              className="w-full px-3 py-1 border rounded-md"
              placeholder="enter your email here"
            />
          </div>

          <div className="flex flex-col items-start">
            <label>Password</label>
            <input
              type="password"
              className="w-full px-3 py-1 border rounded-md"
              placeholder="enter your password here"
            />
          </div>

          <button className="bg-black text-white py-1 rounded-md hover:bg-gray-800">
            Submit
          </button>
        </form>
      </div>
    </main>
  )
}

export default LoginPage
