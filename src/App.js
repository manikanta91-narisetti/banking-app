import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  // USER STATES
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);
  const [section, setSection] = useState("dashboard");
  const [showBalance, setShowBalance] = useState(true);

  // CAPTCHA
  const generateCaptcha = () => {
    const chars =
      "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    let result = "";

    for (let i = 0; i < 6; i++) {
      result += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    return result;
  };

  const [captcha, setCaptcha] =
    useState(generateCaptcha());

  const [captchaInput, setCaptchaInput] =
    useState("");

  const [signupCaptcha, setSignupCaptcha] =
    useState(generateCaptcha());

  const [signupCaptchaInput,
    setSignupCaptchaInput] =
    useState("");

  // DEFAULT USERS
  const defaultUsers = [

    // BANK HEAD
    {
      name: "Bank Head",
      username: "Bankhead@123",
      password: "9091",
      account: "12345678",
      balance: 150000,
      role: "admin",
    },

    // USERS
    {
      name: "Manikanta",
      username: "Mani@123",
      password: "200505",
      account: "8074813907",
      balance: 85000,
      role: "user",
    },

    {
      name: "Sasi Bhusan",
      username: "Sasi@123",
      password: "12345",
      account: "9849210911",
      balance: 120000,
      role: "user",
    },

    {
      name: "Nagababu",
      username: "Babu@123",
      password: "198080",
      account: "9247744146",
      balance: 45000,
      role: "user",
    },

    // CHINTU USER
    {
      name: "Chintu",
      username: "Chintu@123",
      password: "1519",
      account: "7093215692",
      balance: 25000,
      role: "user",
    },
  ];

  // USERS STATE
  const [users, setUsers] = useState(() => {

    const savedUsers =
      JSON.parse(localStorage.getItem("users"));

    if (!savedUsers || savedUsers.length === 0) {

      localStorage.setItem(
        "users",
        JSON.stringify(defaultUsers)
      );

      return defaultUsers;
    }

    const bankHeadExists = savedUsers.find(
      (u) =>
        u.username === "Bankhead@123"
    );

    if (!bankHeadExists) {

      savedUsers.unshift(defaultUsers[0]);

      localStorage.setItem(
        "users",
        JSON.stringify(savedUsers)
      );
    }

    return savedUsers;
  });

  // TRANSACTIONS
  const [transactions, setTransactions] =
    useState(
      JSON.parse(
        localStorage.getItem("transactions")
      ) || []
    );

  // LOGIN
  const [login, setLogin] = useState({
    username: "",
    password: "",
  });

  // SIGNUP
  const [signup, setSignup] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
  });

  // SEND MONEY
  const [send, setSend] = useState({
    acc: "",
    amount: "",
    pass: "",
  });

  // SAVE STORAGE
  useEffect(() => {

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );

  }, [users, transactions]);

  // SAMPLE TRANSACTIONS
  useEffect(() => {

    if (transactions.length === 0) {

      const sample = [

        {
          id: "TXN1001",
          from: "Salary",
          to: "Manikanta",
          amount: 25000,
          date: new Date().toLocaleString(),
        },

        {
          id: "TXN1002",
          from: "Chintu",
          to: "Amazon",
          amount: 1500,
          date: new Date().toLocaleString(),
        },

      ];

      setTransactions(sample);
    }

  }, []);

  // LOGIN FUNCTION
  const handleLogin = () => {

    const found = users.find(
      (u) =>
        u.username === login.username &&
        u.password === login.password
    );

    if (!found) {

      alert("Invalid Username or Password");

      return;
    }

    if (captchaInput !== captcha) {

      alert("Invalid Captcha");

      setCaptcha(generateCaptcha());

      return;
    }

    setUser(found);

    setCaptcha(generateCaptcha());

    setCaptchaInput("");
  };

  // SIGNUP FUNCTION
  const handleSignup = () => {

    if (!signup.email.includes("@gmail.com")) {

      alert("Enter Valid Gmail");

      return;
    }

    // PASSWORD ONLY NUMBERS
    const onlyNumbers =
      /^[0-9]+$/.test(signup.password);

    if (
      !onlyNumbers ||
      signup.password.length < 4
    ) {

      alert(
        "Password must contain only numbers and minimum 4 digits"
      );

      return;
    }

    // CAPTCHA
    if (
      signupCaptchaInput !== signupCaptcha
    ) {

      alert("Invalid Signup Captcha");

      setSignupCaptcha(
        generateCaptcha()
      );

      return;
    }

    // USERNAME CHECK
    const existingUser = users.find(
      (u) => u.username === signup.username
    );

    if (existingUser) {

      alert("Username already exists");

      return;
    }

    // CREATE USER
    const newUser = {

      name: signup.name,

      username: signup.username,

      password: signup.password,

      account: Math.floor(
        1000000000 +
        Math.random() * 9000000000
      ).toString(),

      balance: 5000,

      role: "user",
    };

    setUsers([...users, newUser]);

    setUser(newUser);

    alert("Account Created Successfully");

    setSignupCaptcha(generateCaptcha());

    setSignupCaptchaInput("");
  };

  // SEND MONEY
  const sendMoney = () => {

    const sender = user;

    const receiver = users.find(
      (u) => u.account === send.acc
    );

    if (!receiver) {

      alert("Receiver Account Not Found");

      return;
    }

    if (send.pass !== sender.password) {

      alert("Incorrect Password");

      return;
    }

    if (
      Number(send.amount) <= 0 ||
      sender.balance <
      Number(send.amount)
    ) {

      alert("Insufficient Balance");

      return;
    }

    sender.balance -= Number(send.amount);

    receiver.balance += Number(send.amount);

    const txn = {

      id: "TXN" + Date.now(),

      from: sender.name,

      to: receiver.name,

      amount: Number(send.amount),

      date: new Date().toLocaleString(),
    };

    setTransactions([txn, ...transactions]);

    setUsers([...users]);

    setUser({ ...sender });

    alert("Money Sent Successfully");

    setSend({
      acc: "",
      amount: "",
      pass: "",
    });

    setSection("transactions");
  };

  // USER TRANSACTIONS
  const userTransactions =
    transactions.filter(
      (t) =>
        t.from === user?.name ||
        t.to === user?.name
    );

  return (

    <div className="app-container">

      {!user ? (

        <div className="auth-card">

          <div className="logo-section">

            <h1>SecureBank</h1>

            <p>
              Professional Digital Banking System
            </p>

          </div>

          <div className="toggle-buttons">

            <button
              onClick={() =>
                setShowSignup(false)
              }
            >
              Sign In
            </button>

            <button
              onClick={() =>
                setShowSignup(true)
              }
            >
              Sign Up
            </button>

          </div>

          {!showSignup ? (

            <>
              <h2>Secure Login</h2>

              <input
                type="text"
                placeholder="Username"
                value={login.username}

                onChange={(e) =>
                  setLogin({
                    ...login,
                    username: e.target.value,
                  })
                }
              />

              <input
                type="password"
                placeholder="Password"
                value={login.password}

                onChange={(e) =>
                  setLogin({
                    ...login,
                    password: e.target.value,
                  })
                }
              />

              {/* CAPTCHA */}
              <div className="captcha-box">

                <span>{captcha}</span>

                <button
                  className="refresh-btn"

                  onClick={() =>
                    setCaptcha(
                      generateCaptcha()
                    )
                  }
                >
                  ↻
                </button>

              </div>

              <input
                type="text"
                placeholder="Enter Captcha"

                value={captchaInput}

                onChange={(e) =>
                  setCaptchaInput(
                    e.target.value
                  )
                }
              />

              <button
                className="primary-btn"
                onClick={handleLogin}
              >
                Login
              </button>

            </>

          ) : (

            <>
              <h2>Create Account</h2>

              <input
                type="text"
                placeholder="Full Name"

                onChange={(e) =>
                  setSignup({
                    ...signup,
                    name: e.target.value,
                  })
                }
              />

              <input
                type="email"
                placeholder="Gmail"

                onChange={(e) =>
                  setSignup({
                    ...signup,
                    email: e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Create Username"

                onChange={(e) =>
                  setSignup({
                    ...signup,
                    username: e.target.value,
                  })
                }
              />

              <input
                type="password"
                placeholder="Password (Only Numbers)"

                onChange={(e) =>
                  setSignup({
                    ...signup,
                    password: e.target.value,
                  })
                }
              />

              {/* SIGNUP CAPTCHA */}
              <div className="captcha-box">

                <span>{signupCaptcha}</span>

                <button
                  className="refresh-btn"

                  onClick={() =>
                    setSignupCaptcha(
                      generateCaptcha()
                    )
                  }
                >
                  ↻
                </button>

              </div>

              <input
                type="text"
                placeholder="Enter Signup Captcha"

                value={signupCaptchaInput}

                onChange={(e) =>
                  setSignupCaptchaInput(
                    e.target.value
                  )
                }
              />

              <button
                className="primary-btn"
                onClick={handleSignup}
              >
                Register
              </button>

            </>
          )}

        </div>

      ) : (

        <div className="dashboard-container">

          {/* TOPBAR */}
          <div className="topbar">

            <div>

              <h1>
                {user.role === "admin"
                  ? "Bank Head Dashboard"
                  : "SecureBank Dashboard"}
              </h1>

              <p>
                Welcome back, {user.name}
              </p>

            </div>

            <button
              className="logout-btn"

              onClick={() => {

                setUser(null);

                setCaptcha(
                  generateCaptcha()
                );

                setCaptchaInput("");

              }}
            >
              Logout
            </button>

          </div>

          {/* BALANCE */}
          <div className="balance-card">

            <div>

              <h3>
                Available Balance
              </h3>

              <h1>
                {showBalance
                  ? `₹ ${user.balance}`
                  : "••••••••"}
              </h1>

            </div>

            <div className="account-section">

              <p>Account Number</p>

              <h3>
                {showBalance
                  ? user.account
                  : "••••••••••"}
              </h3>

              <button
                className="eye-btn"

                onClick={() =>
                  setShowBalance(
                    !showBalance
                  )
                }
              >
                {showBalance
                  ? "🙈 Hide"
                  : "👁 Show"}
              </button>

            </div>

          </div>

          {/* ADMIN PANEL */}
          {user.role === "admin" && (

            <div className="admin-panel">

              <h2>
                All Bank Users
              </h2>

              {users.map((u, index) => (

                <div
                  className="admin-user-card"
                  key={index}
                >

                  <div>

                    <h3>{u.name}</h3>

                    <p>
                      Username:
                      {" "}
                      {u.username}
                    </p>

                    <p>
                      Password:
                      {" "}
                      {u.password}
                    </p>

                    <p>
                      Account:
                      {" "}
                      {u.account}
                    </p>

                  </div>

                  <div>

                    <h2>
                      ₹ {u.balance}
                    </h2>

                  </div>

                </div>
              ))}

            </div>
          )}

          {/* USER PANEL */}
          {user.role !== "admin" && (

            <>
              <div className="menu-grid">

                <button
                  onClick={() =>
                    setSection("dashboard")
                  }
                >
                  Dashboard
                </button>

                <button
                  onClick={() =>
                    setSection("transactions")
                  }
                >
                  Transactions
                </button>

                <button
                  onClick={() =>
                    setSection("send")
                  }
                >
                  Send Money
                </button>

                <button
                  onClick={() =>
                    setSection("profile")
                  }
                >
                  Profile
                </button>

              </div>

              {/* TRANSACTIONS */}
              {section === "transactions" && (

                <div className="transaction-box">

                  <h2>
                    Recent Transactions
                  </h2>

                  {userTransactions.map((t) => (

                    <div
                      className="transaction-item"
                      key={t.id}
                    >

                      <div>

                        <h4>
                          {t.from === user.name
                            ? `Sent to ${t.to}`
                            : `Received from ${t.from}`}
                        </h4>

                        <p>{t.date}</p>

                      </div>

                      <h3>
                        ₹ {t.amount}
                      </h3>

                    </div>
                  ))}

                </div>
              )}

              {/* PROFILE */}
              {section === "profile" && (

                <div className="profile-card">

                  <h2>User Profile</h2>

                  <p>
                    <strong>Name:</strong>
                    {" "}
                    {user.name}
                  </p>

                  <p>
                    <strong>Username:</strong>
                    {" "}
                    {user.username}
                  </p>

                  <p>
                    <strong>Account:</strong>
                    {" "}
                    {user.account}
                  </p>

                </div>
              )}

              {/* SEND MONEY */}
              {section === "send" && (

                <div className="send-money-box">

                  <h2>
                    Transfer Money
                  </h2>

                  <input
                    type="text"
                    placeholder="Receiver Account Number"

                    value={send.acc}

                    onChange={(e) =>
                      setSend({
                        ...send,
                        acc: e.target.value,
                      })
                    }
                  />

                  <input
                    type="number"
                    placeholder="Enter Amount"

                    value={send.amount}

                    onChange={(e) =>
                      setSend({
                        ...send,
                        amount: e.target.value,
                      })
                    }
                  />

                  <input
                    type="password"
                    placeholder="Confirm Password"

                    value={send.pass}

                    onChange={(e) =>
                      setSend({
                        ...send,
                        pass: e.target.value,
                      })
                    }
                  />

                  <button
                    className="send-btn"
                    onClick={sendMoney}
                  >
                    Send Money
                  </button>

                </div>
              )}
            </>
          )}

        </div>
      )}

    </div>
  );
}

export default App;