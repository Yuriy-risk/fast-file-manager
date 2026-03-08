import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream';
import { promisify } from 'util';

const pipe = promisify(pipeline);

export async function copyFolder(src: string, dest: string) {
    if (!fs.existsSync(src)) throw new Error(`Source folder not found: ${src}`);
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });

    const entries = fs.readdirSync(src, { withFileTypes: true });

    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);

        if (entry.isDirectory()) {
            await copyFolder(srcPath, destPath);
        } else {
            const readStream = fs.createReadStream(srcPath);
            const writeStream = fs.createWriteStream(destPath);
            await pipe(readStream, writeStream);
        }
    }
}

export async function copyFolderFast(src: string, dest: string) {
    if (!fs.existsSync(src)) throw new Error(`Source folder not found: ${src}`);
    await fs.promises.cp(src, dest, { recursive: true, force: true });
    return { success: true, src, dest };
}

export async function copyFile(src: string, dest: string) {
    try {
        await fs.promises.copyFile(src, dest);
        return { success: true, src, dest };
    } catch (err) {
        return { success: false, error: String(err) };
    }
}

export async function copyFileFast(src: string, dest: string) {
    try {
        await fs.promises.cp(src, dest, { force: true });
        return { success: true, src, dest };
    } catch (err) {
        return { success: false, error: String(err) };
    }
}