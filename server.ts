import 'dotenv/config';
import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Enable CORS headers for API endpoints
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    if (req.method === 'OPTIONS') {
      res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH');
      return res.status(200).json({});
    }
    next();
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Server-side Gemini API route for Scenario Analysis
  app.post('/api/analyze-scenario', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY variable missing' });
      }

      const { scenarioName, avgFA, avgFO, totalFOQ, activeHelis, efficiencyRatio } = req.body;

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Você é um consultor especialista em aviação e eficiência de frota de helicópteros (BI Power BI / MicroStrategy).
Analise os seguintes indicadores operacionais de um cenário da frota de helicópteros em 2024:
- Nome do Cenário: ${scenarioName}
- Disponibilidade Média (FA): ${avgFA}% (Meta: 50%)
- Fator Operacional (FO): ${avgFO}% (Meta: 75%)
- Total de Horas Voadas (FOQ): ${totalFOQ} horas
- Aeronaves Ativas: ${activeHelis} de 6
- Razão de Eficiência FO/FA: ${efficiencyRatio}x

Forneça uma análise executiva em português (máximo 3 parágrafos curtos) com:
1. Diagnóstico do cenário atual.
2. Análise de eficiência e gargalos operacionais.
3. Recomendação estratégica direta para a gerência de operações de voo.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const analysisText = response.text || 'Análise indisponível no momento.';
      res.json({ analysis: analysisText });
    } catch (err: any) {
      console.error('Error generating AI analysis:', err);
      res.status(500).json({ error: 'Falha ao gerar análise Gemini', details: err.message });
    }
  });

  // Vite middleware setup for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
