import express from 'express';
import { copyFolder } from './fileOps';

const app = express();
app.use(express.json());

app.post('/copy', async (req, res) => {
    const { src, dest } = req.body;

    try {
        await copyFolder(src, dest);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, error: String(err) });
    }
});

export { app };

