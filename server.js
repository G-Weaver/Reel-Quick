const express = require('express');
const app = express();
const PORT = 3000;
const API_KEY = '24353739a490eff7ba82915267fd3cf6';

app.use(express.static('public'));

app.get('/api/now-playing', async (req, res) => {
    const page = req.query.page || 1;
    const url = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&page=${page}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        data.results.forEach(movie => {
            movie.formatted_date = movie.release_date
                ? new Date(movie.release_date).toLocaleDateString()
                : 'Unknown';
        });

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch movies' });
    }
});

app.get('/api/search', async (req, res) => {
    const { query, page = 1 } = req.query;
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        data.results.forEach(movie => {
            movie.formatted_date = movie.release_date
                ? new Date(movie.release_date).toLocaleDateString()
                : 'Unknown';
        });

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Search failed' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});