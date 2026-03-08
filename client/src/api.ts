// // client/src/api.ts
// export async function copyFile(src: string, dest: string) {
//     const resp = await fetch('http://localhost:4000/copy-file', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ src, dest })
//     });
//     return resp.json();
// }

// export async function copyFolder(src: string, dest: string) {
//     const resp = await fetch('http://localhost:4000/copy-folder', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ src, dest })
//     });
//     return resp.json();
// }
export async function fetchFolderContents(path: string) {
    const resp = await fetch(`http://localhost:4000/list-folder`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path })
    });
    return resp.json();
}

export async function copyFile(src: string, dest: string) {
    const resp = await fetch('http://localhost:4000/copy-file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ src, dest })
    });
    return resp.json();
}

export async function copyFolder(src: string, dest: string) {
    const resp = await fetch('http://localhost:4000/copy-folder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ src, dest })
    });
    return resp.json();
}