const express = require('express');
const app = express();
const path = require('path');
const port = process.env.PORT || 3000;

// Phục vụ các file tĩnh (HTML, CSS, JS, nhạc) từ thư mục 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Route mặc định trả về file index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
    console.log(`Server đang chạy tại http://localhost:${port}`);
});