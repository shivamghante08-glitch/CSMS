import { useState } from "react";

const Login = () => {

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const login = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email,
            password,
          }),

        }
      );

      const data = await response.json();

      if (data.token) {

        localStorage.setItem(
          "token",
          data.token
        );

        alert("Login Successful");

        window.location.reload();

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.log(error);

      alert("Login failed");

    }

  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold mb-6 text-center">

          Admin Login

        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full border p-3 rounded-xl mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full border p-3 rounded-xl mb-4"
        />

        <button
          onClick={login}
          className="w-full bg-blue-600 text-white py-3 rounded-xl"
        >

          Login

        </button>

      </div>

    </div>
  );
};

export default Login;