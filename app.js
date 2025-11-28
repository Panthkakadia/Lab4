const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Middleware setup
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

// Home route
app.get('/', (req, res) => {
    res.render('index', { title: 'CPAN 212 Lab 4' });
});

// Generate Image Routes
app.get('/generate-image', (req, res) => {
    res.render('generate-image', { 
        title: 'Generate Image',
        imageUrl: null 
    });
});

app.post('/generate-image', (req, res) => {
    const { width, height, blur, grayscale } = req.body;
    
    // Build the Picsum URL
    let imageUrl = `https://picsum.photos/${width || 200}/${height || 300}`;
    
    // Add query parameters if blur or grayscale are selected
    const params = [];
    if (grayscale === 'on') {
        params.push('grayscale');
    }
    if (blur && blur > 0) {
        params.push(`blur=${blur}`);
    }
    
    if (params.length > 0) {
        imageUrl += '?' + params.join('&');
    }
    
    res.render('generate-image', { 
        title: 'Generate Image',
        imageUrl: imageUrl,
        formData: req.body 
    });
});

// Generate QR Code Routes
app.get('/generate-qr-code', (req, res) => {
    res.render('generate-qr-code', { 
        title: 'Generate QR Code',
        qrCodeUrl: null 
    });
});

app.post('/generate-qr-code', (req, res) => {
    const { width, height, value } = req.body;
    
    // Build the QR code URL
    const size = `${width || 150}x${height || 150}`;
    const encodedValue = encodeURIComponent(value || 'Hello World');
    const qrCodeUrl = `https://image-charts.com/chart?chs=${size}&cht=qr&chl=${encodedValue}`;
    
    res.render('generate-qr-code', { 
        title: 'Generate QR Code',
        qrCodeUrl: qrCodeUrl,
        formData: req.body 
    });
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});