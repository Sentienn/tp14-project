import { useEffect, useState } from 'react';
import { fetchStatus } from './lib/api';

function App() {
  const [status, setStatus] = useState('Memuat...');

  useEffect(() => {
    fetchStatus()
      .then((data) => setStatus(data.message))
      .catch(() => setStatus('Gagal terhubung ke backend'));
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>TP14 - Ahmad Fadhil (103022400027)</h1>
      <p>Status Backend: {status}</p>
    </div>
  );
}

export default App;
