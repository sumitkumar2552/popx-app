import { useState } from "react";

const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Rubik:wght@400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Rubik', sans-serif; background: #E5E5E5; min-height: 100vh; }

  .page-wrapper {
    min-height: 100vh; width: 100%;
    display: flex; align-items: center; justify-content: center;
    background: #E5E5E5; padding: 24px 0;
  }
  .phone {
    width: 375px; min-height: 812px; background: #F7F8F9;
    position: relative; overflow: hidden;
    display: flex; flex-direction: column;
  }

  /* ── Landing ── */
  .landing {
    flex: 1; display: flex; flex-direction: column;
    justify-content: flex-end; padding: 0 20px 60px;
  }
  .landing-title { font-size: 28px; font-weight: 500; color: #1D2226; margin-bottom: 14px; }
  .landing-subtitle {
    font-size: 18px; line-height: 26px;
    color: rgba(29,34,38,0.6); margin-bottom: 40px; white-space: pre-line;
  }
  .btn-primary {
    width: 100%; height: 46px; background: #6C25FF; border: none; border-radius: 6px;
    color: #fff; font-family: Rubik,sans-serif; font-size: 16px; font-weight: 500;
    cursor: pointer; margin-bottom: 14px;
  }
  .btn-primary:hover { opacity: 0.88; }
  .btn-secondary {
    width: 100%; height: 46px; background: #E8D9FF; border: none; border-radius: 6px;
    color: #1D2226; font-family: Rubik,sans-serif; font-size: 16px; font-weight: 500;
    cursor: pointer;
  }
  .btn-secondary:hover { opacity: 0.82; }

  /* ── Form screens ── */
  .form-screen {
    flex: 1; padding: 40px 20px 30px;
    display: flex; flex-direction: column; overflow-y: auto;
  }
  .screen-title {
    font-size: 28px; font-weight: 500; line-height: 36px;
    color: #1D2226; margin-bottom: 10px;
  }
  .screen-title.with-gap { margin-bottom: 24px; }
  .screen-subtitle {
    font-size: 18px; line-height: 26px;
    color: rgba(29,34,38,0.6); margin-bottom: 30px;
  }

  /* Floating label input */
  .field-wrap { position: relative; margin-bottom: 20px; }
  .field-wrap label {
    position: absolute; top: -8px; left: 12px;
    background: #F7F8F9; padding: 0 4px;
    font-size: 13px; color: #6C25FF; pointer-events: none; z-index: 1;
  }
  .field-wrap input {
    width: 100%; height: 40px; border: 1px solid #CBCBCB; border-radius: 6px;
    background: transparent; padding: 0 14px;
    font-family: Rubik,sans-serif; font-size: 14px; color: #1D2226; outline: none;
  }
  .field-wrap input:focus { border-color: #6C25FF; }

  /* Login button */
  .btn-login {
    width: 100%; height: 46px; background: #CBCBCB; border: none; border-radius: 6px;
    color: #fff; font-family: Rubik,sans-serif; font-size: 16px; font-weight: 500;
    cursor: pointer; margin-top: 4px;
  }
  .btn-login.active { background: #6C25FF; }
  .btn-login.active:hover { opacity: 0.88; }

  /* Create Account button (disabled state) */
  .btn-create {
    width: 100%; height: 46px; background: #CBCBCB; border: none; border-radius: 6px;
    color: #fff; font-family: Rubik,sans-serif; font-size: 16px; font-weight: 500;
    cursor: default;
  }
  .btn-create.active { background: #6C25FF; cursor: pointer; }
  .btn-create.active:hover { opacity: 0.88; }

  /* Radio */
  .agency-label { font-size: 13px; color: #1D2226; margin-bottom: 10px; }
  .radio-group { display: flex; gap: 32px; margin-bottom: 40px; }
  .radio-option { display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 14px; color: #1D2226; }
  .radio-dot {
    width: 18px; height: 18px; border-radius: 50%; border: 2px solid #CBCBCB;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .radio-dot.selected { border-color: #6C25FF; }
  .radio-dot.selected::after {
    content: ""; width: 10px; height: 10px;
    border-radius: 50%; background: #6C25FF; display: block;
  }
  .register-footer { margin-top: auto; }

  /* ── Account Settings ── */
  .account { flex: 1; display: flex; flex-direction: column; }
  .account-header {
    width: 100%; height: 68px; background: #fff;
    box-shadow: 0 3px 6px rgba(0,0,0,0.027);
    display: flex; align-items: center; padding: 0 15px;
  }
  .account-header-title { font-size: 18px; font-weight: 400; color: #1D2226; text-transform: capitalize; }
  .account-profile-row {
    display: flex; align-items: center; gap: 20px;
    padding: 20px 20px 16px; border-bottom: 1px dashed #CBCBCB;
  }
  .avatar-wrap { position: relative; width: 76px; height: 76px; flex-shrink: 0; }
  .avatar {
    width: 76px; height: 76px; border-radius: 50%;
    background: linear-gradient(135deg,#C7B8EA,#A985F4);
    display: flex; align-items: center; justify-content: center;
    font-size: 28px; color: #fff; font-weight: 500; user-select: none;
  }
  .avatar-cam {
    position: absolute; bottom: 0; right: 0;
    width: 22px; height: 22px; background: #6C25FF; border-radius: 50%;
    border: 2px solid #F7F8F9;
    display: flex; align-items: center; justify-content: center; cursor: pointer;
  }
  .avatar-cam svg { width: 11px; height: 11px; }
  .profile-info { display: flex; flex-direction: column; gap: 4px; }
  .profile-name { font-size: 15px; font-weight: 500; color: #1D2226; text-transform: capitalize; }
  .profile-email { font-size: 14px; color: #1D2226; }
  .account-bio {
    padding: 18px 20px 0; font-size: 14px; line-height: 22px; color: #1D2226;
  }

  /* Transition */
  @keyframes slideIn {
    from { transform: translateX(30px); opacity: 0; }
    to   { transform: translateX(0);    opacity: 1; }
  }
  .screen-enter { animation: slideIn .22s ease forwards; }
`;

function injectStyles() {
  if (!document.getElementById("popx-styles")) {
    const s = document.createElement("style");
    s.id = "popx-styles";
    s.textContent = GLOBAL_CSS;
    document.head.appendChild(s);
  }
}

function Screen({ children }) {
  injectStyles();
  return (
    <div className="page-wrapper">
      <div className="phone screen-enter">{children}</div>
    </div>
  );
}

/* ════════════════════════════
   Screen 1 — Landing
════════════════════════════ */
function LandingScreen({ onCreateAccount, onLogin }) {
  return (
    <Screen>
      <div className="landing">
        <h1 className="landing-title">Welcome to PopX</h1>
        <p className="landing-subtitle">{"Lorem ipsum dolor sit amet,\nconsectetur adipiscing elit,"}</p>
        <button className="btn-primary" onClick={onCreateAccount}>Create Account</button>
        <button className="btn-secondary" onClick={onLogin}>Already Registered? Login</button>
      </div>
    </Screen>
  );
}

/* ════════════════════════════
   Screen 2 — Login
════════════════════════════ */
function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const active = email.trim() !== "" && password.trim() !== "";

  return (
    <Screen>
      <div className="form-screen">
        <h1 className="screen-title">Signin to your<br />PopX account</h1>
        <p className="screen-subtitle">
          Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
        </p>

        <div className="field-wrap">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>

        <div className="field-wrap">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        <button
          className={`btn-login${active ? " active" : ""}`}
          onClick={active ? () => onLogin(email) : undefined}
        >
          Login
        </button>
      </div>
    </Screen>
  );
}

/* ════════════════════════════
   Screen 3 — Register
════════════════════════════ */
function RegisterScreen({ onCreateAccount }) {
  const [form, setForm] = useState({
    fullName: "", phone: "", email: "",
    password: "", company: "", isAgency: "yes",
  });

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const fields = [
    { key: "fullName",  label: "Full Name",     req: true,  type: "text",     ph: "Enter full name" },
    { key: "phone",     label: "Phone number",  req: true,  type: "tel",      ph: "Enter phone number" },
    { key: "email",     label: "Email address", req: true,  type: "email",    ph: "Enter email address" },
    { key: "password",  label: "Password",      req: true,  type: "password", ph: "Enter password" },
    { key: "company",   label: "Company name",  req: false, type: "text",     ph: "Enter company name" },
  ];

  // Required fields: fullName, phone, email, password
  const isFormValid =
    form.fullName.trim() !== "" &&
    form.phone.trim() !== "" &&
    form.email.trim() !== "" &&
    form.password.trim() !== "";

  return (
    <Screen>
      <div className="form-screen">
        <h1 className="screen-title with-gap">
          Create your<br />PopX account
        </h1>

        {fields.map(({ key, label, req, type, ph }) => (
          <div className="field-wrap" key={key}>
            <label>
              {label}{req && <span style={{ color: "#EE1E47" }}>*</span>}
            </label>
            <input
              type={type}
              placeholder={ph}
              value={form[key]}
              onChange={set(key)}
            />
          </div>
        ))}

        <p className="agency-label">Are you an Agency?*</p>
        <div className="radio-group">
          {["yes", "no"].map(val => (
            <div
              className="radio-option"
              key={val}
              onClick={() => setForm(f => ({ ...f, isAgency: val }))}
            >
              <div className={`radio-dot${form.isAgency === val ? " selected" : ""}`} />
              {val === "yes" ? "Yes" : "No"}
            </div>
          ))}
        </div>

        <div className="register-footer">
          <button
            className={`btn-create${isFormValid ? " active" : ""}`}
            onClick={isFormValid ? () => onCreateAccount(form) : undefined}
          >
            Create Account
          </button>
        </div>
      </div>
    </Screen>
  );
}

/* ════════════════════════════
   Screen 4 — Account Settings
════════════════════════════ */
function AccountScreen({ name, email }) {

  return (
    <Screen>
      <div className="account">
        <div className="account-header">
          <span className="account-header-title">Account Settings</span>
        </div>

        <div className="account-profile-row">
          <div className="avatar-wrap">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              style={{ width: 76, height: 76, borderRadius: "50%", objectFit: "cover" }}
              alt="avatar"
            />
            <div className="avatar-cam">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
                <circle cx="12" cy="13" r="4"/>
              </svg>
            </div>
          </div>

          <div className="profile-info">
            <span className="profile-name">{name || "Marry Doe"}</span>
            <span className="profile-email">{email || "Marry@Gmail.Com"}</span>
          </div>
        </div>

        <p className="account-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </Screen>
  );
}

/* ════════════════════════════
   Root App — State Router
════════════════════════════ */
export default function App() {
  const [screen, setScreen] = useState("landing");
  const [userData, setUserData] = useState({ name: "", email: "" });

  const handleLogin = (email) => {
    setUserData({ name: "", email });
    setScreen("account");
  };

  const handleRegister = (form) => {
    setUserData({ name: form.fullName, email: form.email });
    setScreen("account");
  };

  return (
    <>
      {screen === "landing" && (
        <LandingScreen
          onCreateAccount={() => setScreen("register")}
          onLogin={() => setScreen("login")}
        />
      )}
      {screen === "login" && (
        <LoginScreen onLogin={handleLogin} />
      )}
      {screen === "register" && (
        <RegisterScreen onCreateAccount={handleRegister} />
      )}
      {screen === "account" && (
        <AccountScreen name={userData.name} email={userData.email} />
      )}
    </>
  );
}