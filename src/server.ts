import express from 'express';
import cors from 'cors';
import sampleRoutes from './routes/sampleRoute'


const app = express();
app.use(cors());
app.use(express.json());
// app.use(express.json({limit: "10mb"}))
// app.use(express.urlencoded({limit: "10mb", extended: true, parameterLimit: 50000}))


app.use('/sample', sampleRoutes);

app.get('/', (req, res) => res.json({ ok: true, api:
  [
    'GET /sample/:id'
    , 'POST /sample/updateUser'
  ] }));

app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'internal_error' });
});
 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
