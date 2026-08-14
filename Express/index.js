const express =  require('express');
const app = express();
app.get('/',(req, res) => {
    res.end('Welcome to my server');
});

app.get('/contact-us',(req, res) => {
    res.end('Sure, Email: contact@myserver.com');
});

app.get('/tweet',(req, res) => {
    res.end('Here are your tweets: Tweet1 \n Tweet2 \n Tweet3');
});
app.post('/tweet',(req, res) => {
    res.status(201).end('Thanks for your tweet');
});

app.listen(8000, () => console.log('Express server is running on port 8000'));