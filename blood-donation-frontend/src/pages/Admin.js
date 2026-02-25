import { useEffect, useState } from 'react';
import api from '../services/api';

function Admin(){
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(()=>{
    let mounted = true;
    setLoading(true);
    Promise.all([api.getAllDonors(), api.getAllRequests()])
      .then(([dRes, rRes])=>{
        if (!mounted) return;
        setDonors(dRes.data || []);
        setRequests(rRes.data || []);
      })
      .catch(err=>{
        console.error(err);
        setError('Failed to load data');
      })
      .finally(()=> mounted && setLoading(false));
    return ()=> mounted = false;
  },[]);

  if (loading) return <div style={{padding:20}}>Loading admin data...</div>;
  if (error) return <div style={{padding:20,color:'red'}}>{error}</div>;

  return (
    <div style={{padding:20}}>
      <h2>Admin Dashboard</h2>

      <section style={{marginTop:20}}>
        <h3>Donors ({donors.length})</h3>
        <div style={{overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Name</th>
                <th style={th}>Email</th>
                <th style={th}>Blood Group</th>
                <th style={th}>Location</th>
                <th style={th}>Last Donation</th>
              </tr>
            </thead>
            <tbody>
              {donors.map(d=> (
                <tr key={d.id}>
                  <td style={td}>{d.id}</td>
                  <td style={td}>{d.name}</td>
                  <td style={td}>{d.email || '-'}</td>
                  <td style={td}>{d.blood_group || '-'}</td>
                  <td style={td}>{d.location || d.city || '-'}</td>
                  <td style={td}>{d.last_donation || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section style={{marginTop:40}}>
        <h3>Blood Requests ({requests.length})</h3>
        <div style={{overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead>
              <tr>
                <th style={th}>ID</th>
                <th style={th}>Patient Name</th>
                <th style={th}>Blood Group</th>
                <th style={th}>Location</th>
                <th style={th}>Units</th>
                <th style={th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(r=> (
                <tr key={r.id}>
                  <td style={td}>{r.id}</td>
                  <td style={td}>{r.patient_name || r.name || '-'}</td>
                  <td style={td}>{r.blood_group || '-'}</td>
                  <td style={td}>{r.location || r.city || '-'}</td>
                  <td style={td}>{r.units || '-'}</td>
                  <td style={td}>{r.status || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

const th = {textAlign:'left',borderBottom:'1px solid #ddd',padding:'8px'};
const td = {padding:'8px',borderBottom:'1px solid #f1f1f1'};

export default Admin;
