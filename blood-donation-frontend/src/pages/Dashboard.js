import { useEffect, useState, useCallback } from "react";
import api from "../services/api";

function Dashboard() {
  const [donorCount, setDonorCount] = useState(null);
  const [requestCount, setRequestCount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    Promise.all([api.getAllDonors(), api.getAllRequests()])
      .then(([donorsRes, requestsRes]) => {
        if (!mounted) return;
        setDonorCount(Array.isArray(donorsRes.data) ? donorsRes.data.length : 0);
        setRequestCount(Array.isArray(requestsRes.data) ? requestsRes.data.length : 0);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err.response?.data?.error || err.message);
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    // initial load
    const cleanup = fetchData();

    // refresh when other pages signal data changes
    const handler = () => fetchData();
    window.addEventListener("dataUpdated", handler);

    return () => {
      if (typeof cleanup === "function") cleanup();
      window.removeEventListener("dataUpdated", handler);
    };
  }, [fetchData]);

  return (
    <div className="app-root">
      <div className="container">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <h2>Welcome Back, Admin!</h2>
            <div style={{color:'#9ca3af'}}>Here's an overview of the blood donation system.</div>
          </div>
          <div>
            <button className="btn-primary">+ Add Donor</button>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="stat">
            <div>
              <div className="label">Active Requests</div>
              <div className="value">{loading ? '...' : (requestCount ?? 0)}</div>
            </div>
            <div style={{fontSize:12,color:'#ef4444'}}>
              2 critical
            </div>
          </div>

          <div className="stat">
            <div>
              <div className="label">Total Donors</div>
              <div className="value">{loading ? '...' : (donorCount ?? 0)}</div>
            </div>
            <div style={{fontSize:12,color:'#10b981'}}>+22</div>
          </div>
        </div>

        {error && <div style={{marginTop:12,color:'red'}}>Failed to load: {error}</div>}
      </div>
    </div>
  );
}


export default Dashboard;
