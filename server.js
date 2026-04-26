import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;

import whatsappRoutes from './src/api/whatsapp.js';
import talentRoutes from './src/api/talent.js';
import coreRoutes from './src/api/routes.js';
import skillshowRoutes from './src/api/skillshow.js';


dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic route
app.get('/health', (req, res) => {
    res.json({ status: 'ok', msg: 'TalentMap AI API is running' });
});

// Setup routes
app.use('/v1/api/whatsapp', whatsappRoutes);
app.use('/v1/api/talent', talentRoutes);
app.use('/v1/api/skillshow', skillshowRoutes);
app.use('/v1/api', coreRoutes);

app.use((err, req, res, next) => {
    console.error("Global API Error Caught:", err);
    res.status(500).json({ error: err.message, trace: err.stack });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
