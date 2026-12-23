# URL Shortener

A small URL shortener I built with Node.js, Express and MongoDB. You paste in a long link, get back a short one, and every time someone opens the short link it counts the visit.

**Live demo:** https://shorten-url-p99t.onrender.com/

It runs on a free hosting tier, so if nobody has used it for a while, the first request can take up to a minute to wake the server up. After that it's fast.

## What it does

- Turns a long http/https URL into an 8-character short link
- Redirects the short link to the original URL
- Saves a timestamp for every visit, so you can see how many times a link was opened
- Rejects empty or invalid URLs with a clear error message
- Comes with a simple web page for creating links (no frontend framework, just HTML and a bit of JavaScript)

## Built with

- Node.js and Express 5
- MongoDB Atlas, with Mongoose for the schema
- nanoid for generating the short IDs
- Render for hosting

## How it works

When you shorten a URL, the server generates a random ID, saves it with the original URL in MongoDB, and sends back the short link. When someone opens that short link, the server looks up the ID, adds the current time to the link's `visitHistory`, and redirects the browser to the original URL. If the ID doesn't exist, it returns a 404.

## API

**Create a short link**

```
POST /url
Content-Type: application/json

{ "url": "https://example.com/some/very/long/page" }
```

Response:

```json
{ "id": "aB3dE5gH", "shortUrl": "https://shorten-url-p99t.onrender.com/aB3dE5gH" }
```

**Open a short link**

```
GET /:shortId
```

Redirects to the original URL and records the visit.

**See the stats for a link**

```
GET /url/analytics/:shortId
```

Response:

```json
{
  "totalClicks": 3,
  "redirectURL": "https://example.com/some/very/long/page",
  "createdAt": "2026-12-23T04:40:00.000Z",
  "analytics": [{ "timestamp": 1766466000000 }]
}
```

## Running it on your own machine

You'll need Node.js 20.6 or newer and a MongoDB database (a free MongoDB Atlas cluster works fine).

1. Clone the repo and install the packages:

   ```
   git clone https://github.com/DubeySwapni/shorten-url.git
   cd shorten-url
   npm install
   ```

2. Create a `.env` file in the project folder:

   ```
   MONGO_URL=your-mongodb-connection-string
   PORT=8000
   ```

   `BASE_URL` is optional. Set it to your public address if you deploy, so the short links are built with the right domain.

3. Start the server:

   ```
   node --env-file=.env index.js
   ```

4. Open http://localhost:8000 in your browser.

## Project structure

```
connect.js            MongoDB connection
index.js              Express app and routes setup
controllers/url.js    Create, redirect and analytics logic
models/url.js         Mongoose schema
routes/url.js         /url routes
public/index.html     The web page
```

## What I learned

- Setting up MongoDB Atlas and keeping secrets like the connection string out of the code with environment variables
- How Express routes are matched in order, which is why the `/:shortId` route has to come after `/url`
- Deploying a Node app and connecting it to a cloud database

## Things I'd like to add

- Custom short links chosen by the user
- Links that expire after a set time
- Rate limiting, so the create route can't be abused
- Showing the click stats on the web page itself

## Author

Swapni Dubey, CSE student at MANIT Bhopal.
GitHub: [@DubeySwapni](https://github.com/DubeySwapni)