import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const bloodRe = /^(A|B|AB|O)[+-]$/i;

function SignUp(){
  const [form, setForm] = useState({role:'donor', email:'', name:'', age:'', bloodGroup:'', city:''});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  function validateField(name, value){
    switch(name){
      case 'email': return !value ? 'Email is required' : (emailRe.test(value) ? '' : 'Invalid email');
      case 'name': return !value ? 'Name is required' : '';
      case 'age': return value && (!Number.isInteger(Number(value)) || Number(value) < 0 || Number(value) > 120) ? 'Enter a valid age' : '';
      case 'bloodGroup': return value && !bloodRe.test(value) ? 'Use format O+, A-, AB+' : '';
      case 'city': return '';
      default: return '';
    }
  }

  const handle = (e) =>{
    const { name, value } = e.target;
    setForm(f => ({...f, [name]: value}));
    setErrors(errs => ({...errs, [name]: validateField(name, value)}));
  };

  // pure check (no state updates) used during render
  const checkValid = () => {
    const required = ['role','email','name'];
    const next = {};
    required.forEach(k => { next[k] = validateField(k, form[k]) });
    ['age','bloodGroup','city'].forEach(k => next[k] = validateField(k, form[k]));
    return Object.values(next).every(v => !v);
  };

  // validate and update error state (used on submit)
  const validateAll = () => {
    const required = ['role','email','name'];
    const next = {};
    required.forEach(k => { next[k] = validateField(k, form[k]) });
    ['age','bloodGroup','city'].forEach(k => next[k] = validateField(k, form[k]));
    setErrors(next);
    return Object.values(next).every(v => !v);
  };

  const submit = async (e) =>{
    e.preventDefault();
    if (!validateAll()) return;
    setSubmitting(true);
    try{
      const payload = { role: form.role, email: form.email, name: form.name, age: form.age ? parseInt(form.age,10):null, blood_group: form.bloodGroup, city: form.city };
      const res = await api.registerUser(payload);
      setSuccess(res.data?.message || 'Registered');
      if (res.data?.emailPreview) {
        setSuccess(<span>Registered — preview email <a href={res.data.emailPreview} target="_blank" rel="noreferrer">here</a></span>);
      }
      setForm({role:'donor', email:'', name:'', age:'', bloodGroup:'', city:''});
      setTimeout(()=> navigate('/signin'), 1200);
    }catch(err){
      console.error(err);
      const msg = err.response?.data?.error || err.message || 'Failed to register';
      setErrors({form: msg});
    } finally { setSubmitting(false); }
  }

  return (
    <div className="form-card">
      <h2>Sign Up</h2>
      {success && <div className="success-note">{success}</div>}
      {errors.form && <div className="field-error">{errors.form}</div>}
      <form onSubmit={submit} noValidate>
        <div className="form-row">
          <label>Role</label>
          <select name="role" value={form.role} onChange={handle}>
            <option value="donor">Donor</option>
            <option value="patient">Patient</option>
          </select>
        </div>

        <div className="form-row">
          <label>Email</label>
          <input name="email" value={form.email} onChange={handle} />
          {errors.email && <div className="field-error">{errors.email}</div>}
        </div>

        <div className="form-row">
          <label>Name</label>
          <input name="name" value={form.name} onChange={handle} />
          {errors.name && <div className="field-error">{errors.name}</div>}
        </div>

        <div className="form-row inline">
          <div style={{flex:1}}>
            <label>Age</label>
            <input name="age" value={form.age} onChange={handle} />
            {errors.age && <div className="field-error">{errors.age}</div>}
          </div>
          <div style={{flex:1}}>
            <label>Blood Group</label>
            <input name="bloodGroup" value={form.bloodGroup} onChange={handle} placeholder="e.g. O+" />
            {errors.bloodGroup && <div className="field-error">{errors.bloodGroup}</div>}
          </div>
        </div>

        <div className="form-row">
          <label>City</label>
          <input name="city" value={form.city} onChange={handle} />
        </div>

        <div className="form-actions">
          <button type="submit" className={`btn-primary ${submitting || !checkValid() ? 'btn-disabled':''}`} disabled={submitting}>{submitting ? 'Signing up...' : 'Sign Up'}</button>
        </div>
      </form>
    </div>
  )
}

export default SignUp;
