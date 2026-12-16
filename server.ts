import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');
const PORT = Number(process.env.PORT || 3000);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Chave de assinatura de sessão em memória se SESSION_SECRET não estiver definida no ambiente
const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

interface ArticleRecord {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
}

interface AdminCredentialRecord {
  username: string;
  salt: string;
  hash: string;
  claimedAt: string;
}

interface StoreData {
  adminCredential: AdminCredentialRecord | null;
  articles: ArticleRecord[];
}

const DEFAULT_ARTICLES: ArticleRecord[] = [
  {
    id: 'art-implante-guiado-3d',
    title: 'Cirurgia Guiada por Computador: O Novo Padrão em Implantodontia',
    category: 'Implantodontia',
    summary:
      'Como o planejamento tomográfico 3D elimina incisões extensas, aumenta a precisão do posicionamento do implante e favorece uma recuperação mais serena.',
    content:
      'A evolução da implantodontia contemporânea permitiu substituir abordagens cirúrgicas exploratórias por protocolos digitais altamente previsíveis. Antes mesmo de o paciente entrar em sala operatória, exames de tomografia computadorizada de feixe cônico e escaneamento intraoral são sobrepostos em ambiente tridimensional.\n\nA partir dessa fusão digital, desenha-se um guia cirúrgico personalizado que transfere com precisão milimétrica a angulação, a profundidade e a posição ideal de cada implante, respeitando estruturas anatômicas nobres e o volume ósseo disponível.\n\nNa prática clínica, o benefício direto traduz-se em cirurgias menos invasivas, menor edema pós-operatório e possibilidade de reabilitação protética com carga imediata em casos criteriosamente selecionados.',
    readTime: '4 min de leitura',
    publishedAt: '2026-11-18T10:00:00.000Z',
    updatedAt: '2026-11-18T10:00:00.000Z',
    author: 'Dra. Vanessa Paixão',
  },
  {
    id: 'art-harmonizacao-orofacial-anatomia',
    title: 'Harmonização Orofacial Conservadora: Equilíbrio sem Exageros',
    category: 'Harmonização Orofacial',
    summary:
      'Entenda por que o respeito às proporções anatômicas individuais é fundamental para alcançar rejuvenescimento facial natural e conforto funcional.',
    content:
      'A harmonização orofacial nasceu da compreensão de que o sorriso não existe isolado do restante da face. Lábios, musculatura mastigatória, suporte malar e contorno mandibular atuam em conjunto na expressão e na função oral.\n\nProtocolos atuais priorizam intervenções graduais e reversíveis, utilizando bioestimuladores de colágeno, ácido hialurônico de reologia específica e toxina botulínica tanto para fins estéticos quanto terapêuticos — como no controle do bruxismo e da hipertrofia massetérica.\n\nO critério clínico mais importante continua sendo a moderação: preservar a identidade facial do paciente, evitando volumes artificiais e garantindo naturalidade em repouso e em movimento.',
    readTime: '5 min de leitura',
    publishedAt: '2026-11-28T14:30:00.000Z',
    updatedAt: '2026-11-28T14:30:00.000Z',
    author: 'Dra. Vanessa Paixão',
  },
  {
    id: 'art-proteses-ceramicas-oclusao',
    title: 'Próteses em Cerâmica Pura e Estabilidade Oclusal a Longo Prazo',
    category: 'Prótese Dentária',
    summary:
      'A escolha adequada entre dissilicato de lítio e zircônia garante resistência mastigatória, adaptação gengival saudável e mimetismo óptico do esmalte.',
    content:
      'Uma reabilitação protética bem-sucedida exige muito mais do que cor agradável: demanda equilíbrio oclusal, vedamento marginal preciso e compatibilidade biológica com os tecidos periodontais ou peri-implantares.\n\nAs cerâmicas livres de metal — como o dissilicato de lítio e a zircônia multicamadas — oferecem propriedades ópticas que reproduzem a fluorescência e a opalescência do dente natural, aliadas a elevada resistência à fratura.\n\nCom o auxílio do fluxo digital por escaneamento intraoral, alcançamos coroas e protocolos fixos com ajuste confortável, preservando a longevidade das articulações temporomandibulares.',
    readTime: '4 min de leitura',
    publishedAt: '2026-12-06T09:15:00.000Z',
    updatedAt: '2026-12-06T09:15:00.000Z',
    author: 'Dra. Vanessa Paixão',
  },
];

function ensureStore(): StoreData {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: StoreData = {
      adminCredential: null,
      articles: DEFAULT_ARTICLES,
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      adminCredential: parsed.adminCredential ?? null,
      articles: Array.isArray(parsed.articles) ? parsed.articles : DEFAULT_ARTICLES,
    };
  } catch {
    return {
      adminCredential: null,
      articles: DEFAULT_ARTICLES,
    };
  }
}

function saveStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpPath = path.resolve(DATA_DIR, `store.${process.pid}.tmp.json`);
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, STORE_PATH);
}

function sha256Equal(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function hashPasswordScrypt(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

function verifyScryptPassword(password: string, salt: string, storedHex: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const stored = Buffer.from(storedHex, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

function signToken(username: string): string {
  const payload = {
    sub: username,
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 8,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

function verifyToken(token: string): { sub: string } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');

  const bufA = Buffer.from(providedSig, 'utf-8');
  const bufB = Buffer.from(expectedSig, 'utf-8');
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf-8')
    ) as { sub?: string; exp?: number };
    if (!parsed.sub || typeof parsed.exp !== 'number' || parsed.exp < Date.now()) {
      return null;
    }
    return { sub: parsed.sub };
  } catch {
    return null;
  }
}

function getEnvAdminCredentials(): { username: string; password: string } | null {
  const envPass = (process.env.ADMIN_PASSWORD || '').trim();
  if (!envPass) return null;
  const envUser = (process.env.ADMIN_USERNAME || 'vanessa').trim().toLowerCase();
  return { username: envUser, password: envPass };
}

// Limitador simples de tentativas de login em memória
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function checkLoginRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt < now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 15) {
    return false;
  }
  entry.count += 1;
  return true;
}

interface AuthenticatedRequest extends Request {
  editorUser?: string;
}

function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Autenticação necessária para editar artigos.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  const verified = verifyToken(token);
  if (!verified) {
    res.status(401).json({ error: 'Sessão inválida ou expirada. Faça login novamente.' });
    return;
  }
  req.editorUser = verified.sub;
  next();
}

function sanitizeArticlePayload(body: unknown): {
  valid: boolean;
  error?: string;
  data?: {
    title: string;
    category: string;
    summary: string;
    content: string;
    readTime: string;
  };
} {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Dados do artigo inválidos.' };
  }
  const raw = body as Record<string, unknown>;
  const title = typeof raw.title === 'string' ? raw.title.trim() : '';
  const category = typeof raw.category === 'string' ? raw.category.trim() : '';
  const summary = typeof raw.summary === 'string' ? raw.summary.trim() : '';
  const content = typeof raw.content === 'string' ? raw.content.trim() : '';
  const readTime =
    typeof raw.readTime === 'string' && raw.readTime.trim()
      ? raw.readTime.trim()
      : '4 min de leitura';

  if (title.length < 4 || title.length > 160) {
    return { valid: false, error: 'O título deve ter entre 4 e 160 caracteres.' };
  }
  if (category.length < 2 || category.length > 60) {
    return { valid: false, error: 'Informe uma categoria válida (2 a 60 caracteres).' };
  }
  if (summary.length < 15 || summary.length > 420) {
    return { valid: false, error: 'O resumo deve ter entre 15 e 420 caracteres.' };
  }
  if (content.length < 30 || content.length > 15000) {
    return { valid: false, error: 'O conteúdo do artigo deve ter entre 30 e 15.000 caracteres.' };
  }
  if (readTime.length > 35) {
    return { valid: false, error: 'Tempo de leitura excede o limite permitido.' };
  }

  return {
    valid: true,
    data: { title, category, summary, content, readTime },
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '150kb' }));

  // Estado inicial do repositório local
  ensureStore();

  // Status da configuração editorial (sem expor segredos)
  app.get('/api/auth/status', (_req: Request, res: Response) => {
    const envCreds = getEnvAdminCredentials();
    const store = ensureStore();
    const configured = Boolean(envCreds || store.adminCredential);
    res.json({
      configured,
      source: envCreds ? 'env' : store.adminCredential ? 'claimed' : 'unconfigured',
    });
  });

  // Verificação de sessão ativa
  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    res.json({ authenticated: true, username: req.editorUser });
  });

  // Configuração única de primeiro acesso (quando ADMIN_PASSWORD não está no ambiente)
  app.post('/api/auth/claim', (req: Request, res: Response) => {
    const envCreds = getEnvAdminCredentials();
    const store = ensureStore();

    if (envCreds || store.adminCredential) {
      res.status(409).json({
        error: 'O acesso editorial já está configurado. Utilize a tela de login.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const username =
      typeof body?.username === 'string' ? body.username.trim().toLowerCase() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
      res.status(400).json({
        error: 'O usuário deve conter de 3 a 40 caracteres (letras, números, ponto ou hífen).',
      });
      return;
    }
    if (password.length < 6 || password.length > 128) {
      res.status(400).json({
        error: 'A senha deve conter entre 6 e 128 caracteres.',
      });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPasswordScrypt(password, salt);

    store.adminCredential = {
      username,
      salt,
      hash,
      claimedAt: new Date().toISOString(),
    };
    saveStore(store);

    const token = signToken(username);
    res.status(201).json({ token, username });
  });

  // Autenticação editorial
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkLoginRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Muitas tentativas de acesso. Aguarde alguns minutos e tente novamente.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    const username =
      typeof body?.username === 'string' ? body.username.trim().toLowerCase() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!username || !password) {
      res.status(400).json({ error: 'Informe usuário e senha.' });
      return;
    }

    const envCreds = getEnvAdminCredentials();
    const store = ensureStore();

    if (envCreds) {
      const userOk = sha256Equal(username, envCreds.username);
      const passOk = sha256Equal(password, envCreds.password);
      if (!userOk || !passOk) {
        res.status(401).json({ error: 'Usuário ou senha incorretos.' });
        return;
      }
      const token = signToken(envCreds.username);
      res.json({ token, username: envCreds.username });
      return;
    }

    if (!store.adminCredential) {
      res.status(409).json({
        error: 'Credenciais editoriais ainda não configuradas neste ambiente.',
      });
      return;
    }

    const userOk = sha256Equal(username, store.adminCredential.username);
    const passOk = verifyScryptPassword(
      password,
      store.adminCredential.salt,
      store.adminCredential.hash
    );

    if (!userOk || !passOk) {
      res.status(401).json({ error: 'Usuário ou senha incorretos.' });
      return;
    }

    const token = signToken(store.adminCredential.username);
    res.json({ token, username: store.adminCredential.username });
  });

  // Leitura pública dos artigos
  app.get('/api/articles', (_req: Request, res: Response) => {
    const store = ensureStore();
    const sorted = [...store.articles].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
    res.json({ articles: sorted });
  });

  // Criação de artigo (somente autenticado)
  app.post('/api/articles', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const check = sanitizeArticlePayload(req.body);
    if (!check.valid || !check.data) {
      res.status(400).json({ error: check.error });
      return;
    }

    const now = new Date().toISOString();
    const newArticle: ArticleRecord = {
      id: `art-${crypto.randomUUID().slice(0, 8)}`,
      ...check.data,
      publishedAt: now,
      updatedAt: now,
      author: 'Dra. Vanessa Paixão',
    };

    const store = ensureStore();
    store.articles.unshift(newArticle);
    saveStore(store);

    res.status(201).json({ article: newArticle });
  });

  // Edição de artigo (somente autenticado)
  app.put('/api/articles/:id', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    if (!id) {
      res.status(400).json({ error: 'Identificador do artigo ausente.' });
      return;
    }

    const check = sanitizeArticlePayload(req.body);
    if (!check.valid || !check.data) {
      res.status(400).json({ error: check.error });
      return;
    }

    const store = ensureStore();
    const idx = store.articles.findIndex((item) => item.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Artigo não encontrado.' });
      return;
    }

    const updated: ArticleRecord = {
      ...store.articles[idx],
      ...check.data,
      updatedAt: new Date().toISOString(),
    };
    store.articles[idx] = updated;
    saveStore(store);

    res.json({ article: updated });
  });

  // Exclusão de artigo (somente autenticado)
  app.delete('/api/articles/:id', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';
    const store = ensureStore();
    const next = store.articles.filter((item) => item.id !== id);

    if (next.length === store.articles.length) {
      res.status(404).json({ error: 'Artigo não encontrado.' });
      return;
    }

    store.articles = next;
    saveStore(store);
    res.json({ deleted: true, id });
  });

  // Tratamento de JSON malformado
  app.use((err: Error, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError) {
      res.status(400).json({ error: 'Formato JSON inválido na requisição.' });
      return;
    }
    next(err);
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor rodando em http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Erro ao iniciar servidor:', error);
  process.exit(1);
});
