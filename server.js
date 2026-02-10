
import express from 'express';
import cors from 'cors';
import axios from 'axios';
import * as cheerio from 'cheerio';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/analyze', async (req, res) => {
    const { url } = req.query;

    if (!url) {
        return res.status(400).json({ error: 'URL is required' });
    }

    try {
        const targetUrl = url.startsWith('http') ? url : `https://${url}`;
        const start = Date.now();

        const response = await axios.get(targetUrl, {
            timeout: 10000,
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            },
            validateStatus: () => true // Resolve promise for all status codes
        });

        const duration = Date.now() - start;
        const html = response.data;
        const $ = cheerio.load(typeof html === 'string' ? html : '');

        // Extract basic signals
        const title = $('title').text();
        const metaDescription = $('meta[name="description"]').attr('content');
        const generator = $('meta[name="generator"]').attr('content');
        const bodyText = $('body').text().substring(0, 1000); // Sample for keyword analysis
        const isHttps = response.request.res.responseUrl.startsWith('https');

        res.json({
            status: response.status,
            duration,
            headers: response.headers,
            content: {
                title,
                description: metaDescription,
                generator,
                bodySample: bodyText
            },
            isHttps
        });

    } catch (error) {
        console.error('Analysis error:', error.message);
        res.status(500).json({
            error: 'Failed to analyze URL',
            details: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Proxy server running on http://localhost:${PORT}`);
});
