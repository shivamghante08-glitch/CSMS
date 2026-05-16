const LoginForm = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-[400px]">

        <h1 className="text-4xl font-bold text-center mb-2">
          CSMS
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Construction Site Management System
        </p>

        <div className="space-y-5">

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="w-full border p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">

            Login

          </button>

        </div>

      </div>

    </div>
  );
};

export default LoginForm;