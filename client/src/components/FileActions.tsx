import React, { useState } from 'react';
import { copyFile, copyFolder } from '../api';

export const FileActions: React.FC = () => {
    const [src, setSrc] = useState('');
    const [dest, setDest] = useState('');
    const [log, setLog] = useState<string[]>([]);

    const handleCopyFile = async () => {
        const res = await copyFile(src, dest);
        setLog(prev => [...prev, `Copy file: ${JSON.stringify(res)}`]);
    };

    const handleCopyFolder = async () => {
        const res = await copyFolder(src, dest);
        setLog(prev => [...prev, `Copy folder: ${JSON.stringify(res)}`]);
    };

    return (
        <div className="p-4 space-y-2">
            <input placeholder="Source path" value={src} onChange={e => setSrc(e.target.value)} className="border p-1 w-full"/>
            <input placeholder="Destination path" value={dest} onChange={e => setDest(e.target.value)} className="border p-1 w-full"/>
            <button onClick={handleCopyFile} className="bg-blue-500 text-white px-4 py-2 rounded">Copy File</button>
            <button onClick={handleCopyFolder} className="bg-green-500 text-white px-4 py-2 rounded">Copy Folder</button>
            <div className="mt-2">
                <strong>Logs:</strong>
                <pre>{log.join('\n')}</pre>
            </div>
        </div>
    );
};