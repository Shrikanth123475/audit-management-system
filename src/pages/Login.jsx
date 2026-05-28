import "../styles/Login.css";
function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Audit Management System</h1>

        <input
          type="text"
          placeholder="Enter Username"
        />

        <input
          type="password"
          placeholder="Enter Password"
        />

        <button>Login</button>
      </div>
    </div>
  );
}

export default Login;