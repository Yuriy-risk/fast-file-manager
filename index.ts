import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';

// Проверка директорий перед импортом
console.log("Current working directory:", process.cwd());
console.log("__dirname:", __dirname);

const fileOpsPath = path.join(__dirname, 'fileOps.ts');
console.log("Checking fileOps path:", fileOpsPath);
console.log("fileOps.ts exists?", fs.existsSync(fileOpsPath));

// После проверки импортируем функции
import { copyFile, copyFileFast, copyFolder, copyFolderFast } from './fileOps';

const app = express();

// Разрешаем CORS для фронтенда
app.use(cors());
app.use(express.json());

// API для копирования файла
app.post('/copy-file', async (req, res) => {
    const { src, dest } = req.body;
    if (!src || !dest) {
        return res.status(400).json({ success: false, error: 'Source and destination required' });
    }
    try {
        const result = await copyFileFast(src, dest);
        res.json(result);
    } catch (err) {
        res.status(500).json({ success: false, error: String(err) });
    }
});

// API для копирования папки
app.post('/copy-folder', async (req, res) => {
    const { src, dest } = req.body;
    if (!src || !dest) {
        return res.status(400).json({ success: false, error: 'Source and destination required' });
    }
    try {
        const result = await copyFolderFast(src, dest);
        res.json(result);
    } catch (err) {
        res.status(500).json({ success: false, error: String(err) });
    }
});

// Запуск сервера
const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Fast File Manager backend running on port ${PORT}`);
});