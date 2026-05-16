type NavbarProps = {
  darkMode: boolean;
};

const Navbar = ({ darkMode }: NavbarProps) => {

  const logout = () => {

    localStorage.removeItem("token");

    window.location.reload();

  };

  return (
    <div
      className={`px-8 py-4 flex justify-between items-center shadow transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white border-b border-gray-700"
          : "bg-white text-black"
      }`}
    >

      <h1 className="text-3xl font-bold tracking-wide">

        Construction Site Management System

      </h1>

      <div className="flex items-center gap-5">

        <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">

          A

        </div>

        <span className="font-semibold text-lg">
          Admin
        </span>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 transition-all text-white px-5 py-2 rounded-xl shadow"
        >

          Logout

        </button>

      </div>

    </div>
  );
};

export default Navbar;