const express = require("express");
const urlRoute = require('./routes/url');
const { handleRedirect } = require('./controllers/url');
const { connectToMongoDB } = require('./connect');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(express.static('public'));
app.use("/url", urlRoute);
app.get('/:shortId', handleRedirect);

connectToMongoDB(process.env.MONGO_URL)
    .then(() => {
        console.log('MongoDB connected');
        app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));
    })
    .catch((err) => {
        console.log('Mongo error:', err.message);
        process.exit(1);
    });