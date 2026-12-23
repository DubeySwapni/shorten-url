const { nanoid } = require("nanoid");
const Url = require('../models/url');

function isValidHttpUrl(value) {
    try {
        const parsed = new URL(value);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
        return false;
    }
}

async function handleGenerateNewShortURL(req, res) {
    const body = req.body || {};
    if (!body.url) return res.status(400).json({ error: 'URL is required' });
    if (!isValidHttpUrl(body.url)) {
        return res.status(400).json({ error: 'Enter a valid http or https URL' });
    }
    const shortID = nanoid(8);
    await Url.create({
        shortId: shortID,
        redirectURL: body.url,
        visitHistory: [],
    });
    const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
    return res.json({ id: shortID, shortUrl: `${baseUrl}/${shortID}` });
}

async function handleRedirect(req, res) {
    const entry = await Url.findOneAndUpdate(
        { shortId: req.params.shortId },
        { $push: { visitHistory: { timestamp: Date.now() } } }
    );
    if (!entry) return res.status(404).json({ error: 'Short URL not found' });
    return res.redirect(entry.redirectURL);
}

async function handleGetAnalytics(req, res) {
    const entry = await Url.findOne({ shortId: req.params.shortId });
    if (!entry) return res.status(404).json({ error: 'Short URL not found' });
    return res.json({
        totalClicks: entry.visitHistory.length,
        redirectURL: entry.redirectURL,
        createdAt: entry.createdAt,
        analytics: entry.visitHistory,
    });
}

module.exports = {
    handleGenerateNewShortURL,
    handleRedirect,
    handleGetAnalytics,
}