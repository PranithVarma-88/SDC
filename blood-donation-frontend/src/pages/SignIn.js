import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function SignIn(){
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const submit = async (e)=>{
    e.preventDefault();
    setError('');
    if (!email) return setError('Email is required');
    if (!emailRe.test(email)) return setError('Invalid email');
    setSubmitting(true);
    try{
      const res = await api.signinUser({ email });
      // persist simple auth state (backend returns user object)
      if (res.data && res.data.user) {
        localStorage.setItem('user', JSON.stringify(res.data.user));
      }
      navigate('/dashboard');
    }catch(err){
      console.error(err);
      setError(err.response?.data?.error || err.message || 'Sign in failed');
    }finally{ setSubmitting(false); }
  }

  return (
    <div className="form-card">
      <h2>Sign In</h2>
      {error && <div className="field-error">{error}</div>}
      <form onSubmit={submit}>
        <div className="form-row">
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div className="form-actions">
          <button type="submit" className={`btn-primary ${submitting ? 'btn-disabled':''}`} disabled={submitting}>{submitting ? 'Signing in...' : 'Sign In'}</button>
        </div>
      </form>
    </div>
  )
}

export default SignIn;
