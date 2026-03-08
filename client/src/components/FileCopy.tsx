import React, { useState } from 'react';

export const FileCopy: React.FC = () => {
  const [src, setSrc] = useState('');
  const [dest, setDest] = useState('');
  const [status, setStatus] = useState('');

  const handleCopy = async () => {
    setStatus('Copying...');
    try {
      const res = await fetch('/copy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ src, dest }),
      });
      const data = await res.json();
      if (data.success) setStatus('Copy finished successfully!');
      else setStatus(`Error: ${data.error}`);
    } catch (err) {
      setStatus(`Error: ${err}`);
    }
  };

  return (
    <div>
      <h2>File Copy</h2>
      <input
        type="text"
        placeholder="Source folder"
        value={src}
        onChange={(e) => setSrc(e.target.value)}
      />
      <input
        type="text"
        placeholder="Destination folder"
        value={dest}
        onChange={(e) => setDest(e.target.value)}
      />
      <button onClick={handleCopy}>Copy</button>
      <p>{status}</p>
    </div>
  );
};