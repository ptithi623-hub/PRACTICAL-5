import PasswordInput from  "./components/PasswordInput";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-md">
        <h1 className="mb-4 text-2xl font-bold text-gray-800">
          Login
        </h1>

        <PasswordInput />
      </div>
    </div>
  );
}

export default App;