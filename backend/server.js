require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const issueRoutes = require('./routes/issueRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

connectDB();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: 'issueflow' });
});

app.use('/api/issues', issueRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`IssueFlow API running on port ${PORT}`));
