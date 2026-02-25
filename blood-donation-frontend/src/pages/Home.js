import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from '../services/api';
function isAuthenticated() {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    return !!user;
  } catch {
    return false;
  }
}

function Home() {
  const navigate = useNavigate();
  const [showSignup, setShowSignup] = useState(false);
  const [showSignin, setShowSignin] = useState(false);
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '' });
  const [signinData, setSigninData] = useState({ email: '', password: '' });
  const [signupResult, setSignupResult] = useState(null);
  const [signinResult, setSigninResult] = useState(null);

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleSignup = async (e) => {
    e.preventDefault();
    setSignupResult(null);
    try {
      setSignupResult('Sign up successful!');
      setShowSignup(false);
    } catch (err) {
      setSignupResult('Sign up failed: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleSignin = async (e) => {
    e.preventDefault();
    setSigninResult(null);
    try {
      const res = await api.signinUser({ email: signinData.email, password: signinData.password });
      setSigninResult('Sign in successful!');
      setShowSignin(false);
      // Optionally, store user info and redirect
      if (res.data && res.data.user) {
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/dashboard');
      }
    } catch (err) {
      setSigninResult('Sign in failed: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="app-root">
      <div className="container">
        <div className="hero card">
          <div>
            <h1>Join and Save Lives ❤</h1>
            <p>Sign up to become a donor or sign in to find blood donors near you.</p>

            <div className="auth-cards" style={{marginTop:18}}>
              <div className="auth-card">
                <h3>Sign Up</h3>
                <button className="btn-primary" style={{display:'inline-block',textAlign:'center',padding:'10px 12px',textDecoration:'none'}} onClick={() => { setShowSignup(!showSignup); setShowSignin(false); }}>Sign Up</button>
                {showSignup && (
                  <form style={{marginTop:12, display:'flex', flexDirection:'column', gap:8}} onSubmit={handleSignup}>
                    <input placeholder="Full Name" value={signupData.name} onChange={e => setSignupData({ ...signupData, name: e.target.value })} required />
                    <input placeholder="Email" type="email" value={signupData.email} onChange={e => setSignupData({ ...signupData, email: e.target.value })} required />
                    <input placeholder="Password" type="password" value={signupData.password} onChange={e => setSignupData({ ...signupData, password: e.target.value })} required />
                    <button type="submit" className="btn-primary">Get Started</button>
                  </form>
                )}
                {signupResult && <div style={{marginTop:8, color: signupResult.includes('successful') ? 'green' : 'red'}}>{signupResult}</div>}
              </div>
              <div className="auth-card">
                <h3>Sign In</h3>
                <button className="btn-primary" style={{display:'inline-block',textAlign:'center',padding:'10px 12px',textDecoration:'none'}} onClick={() => { setShowSignin(!showSignin); setShowSignup(false); }}>Sign In</button>
                {showSignin && (
                  <form style={{marginTop:12, display:'flex', flexDirection:'column', gap:8}} onSubmit={handleSignin}>
                    <input placeholder="Email" type="email" value={signinData.email} onChange={e => setSigninData({ ...signinData, email: e.target.value })} required />
                    <input placeholder="Password" type="password" value={signinData.password} onChange={e => setSigninData({ ...signinData, password: e.target.value })} required />
                    <button type="submit" className="btn-primary">Log In</button>
                  </form>
                )}
                {signinResult && <div style={{marginTop:8, color: signinResult.includes('successful') ? 'green' : 'red'}}>{signinResult}</div>}
              </div>
            </div>
          </div>

          <div style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
            <div style={{width:320,height:320,background:'linear-gradient(180deg,#fff,#ffecec)',borderRadius:20,display:'flex',alignItems:'center',justifyContent:'center',color:'#b91c1c',fontWeight:800}}>Illustration</div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Home;
