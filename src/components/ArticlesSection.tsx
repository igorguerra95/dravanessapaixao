import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { ArticleItem } from '../types';

interface ArticlesSectionProps {
  onContactClick: (topic?: string) => void;
}

interface AuthStatus {
  configured: boolean;
  source: 'env' | 'claimed' | 'unconfigured';
}

function formatDatePtBr(isoString: string): string {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(isoString));
  } catch {
    return '';
  }
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({
  onContactClick,
}) => {
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Token mantido exclusivamente em memória (nunca em localStorage/sessionStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [editorUsername, setEditorUsername] = useState<string | null>(null);

  // Modais
  const [readingArticle, setReadingArticle] = useState<ArticleItem | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authStatus, setAuthStatus] = useState<AuthStatus | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loginUser, setLoginUser] = useState('vanessa');
  const [loginPass, setLoginPass] = useState('');

  // Editor de artigo (criar/editar)
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Implantodontia');
  const [formReadTime, setFormReadTime] = useState('4 min de leitura');
  const [formSummary, setFormSummary] = useState('');
  const [formContent, setFormContent] = useState('');
  const [savingArticle, setSavingArticle] = useState(false);
  const [editorError, setEditorError] = useState<string | null>(null);

  // Confirmação inline de exclusão (sem window.confirm)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const fetchArticles = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError(null);
      const response = await fetch('/api/articles');
      if (!response.ok) {
        throw new Error('Não foi possível carregar os artigos no momento.');
      }
      const data = (await response.json()) as { articles?: ArticleItem[] };
      setArticles(Array.isArray(data.articles) ? data.articles : []);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Erro ao carregar os artigos publicados.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const openAuthModal = async () => {
    setAuthError(null);
    setLoginPass('');
    setAuthModalOpen(true);
    try {
      const res = await fetch('/api/auth/status');
      if (res.ok) {
        const status = (await res.json()) as AuthStatus;
        setAuthStatus(status);
      }
    } catch {
      setAuthStatus({ configured: true, source: 'env' });
    }
  };

  const handleAuthSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setAuthError(null);
    setAuthLoading(true);

    const endpoint =
      authStatus && !authStatus.configured
        ? '/api/auth/claim'
        : '/api/auth/login';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUser.trim(),
          password: loginPass,
        }),
      });

      const data = (await response.json()) as {
        token?: string;
        username?: string;
        error?: string;
      };

      if (!response.ok || !data.token) {
        setAuthError(data.error || 'Falha na autenticação.');
        return;
      }

      setAuthToken(data.token);
      setEditorUsername(data.username || loginUser.trim());
      setAuthModalOpen(false);
      setLoginPass('');
    } catch {
      setAuthError('Não foi possível conectar ao servidor de autenticação.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    setEditorUsername(null);
    setEditorOpen(false);
    setConfirmDeleteId(null);
  };

  const openNewArticleEditor = () => {
    setEditingId(null);
    setFormTitle('');
    setFormCategory('Implantodontia');
    setFormReadTime('4 min de leitura');
    setFormSummary('');
    setFormContent('');
    setEditorError(null);
    setEditorOpen(true);
  };

  const openEditArticleEditor = (article: ArticleItem) => {
    setEditingId(article.id);
    setFormTitle(article.title);
    setFormCategory(article.category);
    setFormReadTime(article.readTime);
    setFormSummary(article.summary);
    setFormContent(article.content);
    setEditorError(null);
    setEditorOpen(true);
  };

  const handleSaveArticle = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!authToken) {
      setEditorError('Sessão expirada. Entre novamente como editora.');
      return;
    }

    setSavingArticle(true);
    setEditorError(null);

    try {
      const url = editingId ? `/api/articles/${editingId}` : '/api/articles';
      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          title: formTitle,
          category: formCategory,
          readTime: formReadTime,
          summary: formSummary,
          content: formContent,
        }),
      });

      const data = (await response.json()) as {
        article?: ArticleItem;
        error?: string;
      };

      if (response.status === 401) {
        handleLogout();
        setAuthError('Sessão expirada. Faça login novamente.');
        setAuthModalOpen(true);
        return;
      }

      if (!response.ok || !data.article) {
        setEditorError(data.error || 'Não foi possível salvar o artigo.');
        return;
      }

      await fetchArticles();
      setEditorOpen(false);
    } catch {
      setEditorError('Erro de conexão ao salvar o artigo.');
    } finally {
      setSavingArticle(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    if (!authToken) return;
    try {
      const response = await fetch(`/api/articles/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });
      if (response.status === 401) {
        handleLogout();
        return;
      }
      if (response.ok) {
        setArticles((prev) => prev.filter((item) => item.id !== id));
        setConfirmDeleteId(null);
        if (readingArticle?.id === id) {
          setReadingArticle(null);
        }
      }
    } catch {
      // Silencioso; mantém estado atual se falhar rede
    }
  };

  return (
    <section
      id="artigos"
      className="border-b border-hairline bg-canvas py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-gold-ink">
              Artigos e Publicações
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-ink text-balance">
              Conhecimento clínico para decisões conscientes.
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-ink">
              Conteúdos técnicos elaborados pela Dra. Vanessa Paixão sobre
              implantodontia, reabilitação protética, otoplastia e harmonização
              orofacial.
            </p>
          </div>

          {/* Controle Editorial */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {authToken ? (
              <>
                <span className="text-xs font-medium text-muted-ink">
                  Editora conectada:{' '}
                  <strong className="font-semibold text-ink">
                    {editorUsername}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={openNewArticleEditor}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-cta px-4 text-xs font-bold text-cta-ink shadow-gold-glow transition-transform hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} />
                  <span>Novo artigo</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-hairline bg-surface px-3.5 text-xs font-semibold text-muted-ink transition-colors hover:text-ink whitespace-nowrap cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Sair</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={openAuthModal}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-hairline bg-surface px-4 text-xs font-semibold text-muted-ink transition-colors hover:border-gold-hairline hover:text-ink whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--gold))]"
              >
                <Lock className="h-3.5 w-3.5 text-gold-ink" strokeWidth={1.75} />
                <span>Área editorial</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Estado de Carregamento / Erro / Lista */}
        {loading ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="h-64 rounded-xl border border-hairline bg-surface p-7 animate-pulse"
              >
                <div className="h-3 w-36 rounded bg-surface-subtle" />
                <div className="mt-5 h-6 w-4/5 rounded bg-surface-subtle" />
                <div className="mt-3 h-4 w-full rounded bg-surface-subtle" />
                <div className="mt-2 h-4 w-2/3 rounded bg-surface-subtle" />
              </div>
            ))}
          </div>
        ) : loadError ? (
          <div className="mt-10 rounded-xl border border-hairline bg-surface p-6 text-sm text-[hsl(var(--error))] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{loadError}</span>
            </div>
            <button
              type="button"
              onClick={fetchArticles}
              className="rounded-lg border border-hairline px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-surface-subtle cursor-pointer"
            >
              Tentar novamente
            </button>
          </div>
        ) : articles.length === 0 ? (
          <div className="mt-10 rounded-xl border border-hairline bg-surface p-10 text-center">
            <p className="text-sm font-semibold text-ink">
              Nenhum artigo publicado no momento.
            </p>
            {authToken && (
              <button
                type="button"
                onClick={openNewArticleEditor}
                className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg bg-cta px-4 text-xs font-bold text-cta-ink cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Publicar primeiro artigo</span>
              </button>
            )}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, idx) => {
              const isFullWidthTail =
                articles.length % 3 === 1 && idx === articles.length - 1;
              return (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.6,
                    delay: Math.min(idx * 0.06, 0.24),
                    ease: 'easeOut',
                  }}
                  className={`group flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 sm:p-7 shadow-card-subtle transition-all duration-200 hover:-translate-y-1 hover:border-gold-hairline hover:shadow-card-elegant ${
                    isFullWidthTail ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div>
                    {/* Metadados sem pílulas, com separador tipográfico */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-subtle-ink">
                      <span className="font-semibold text-gold-ink">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-figures">
                        {formatDatePtBr(article.publishedAt)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="mt-4 text-lg sm:text-xl font-bold tracking-tight text-ink leading-snug">
                      {article.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-hairline pt-4 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setReadingArticle(article)}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-ink transition-colors group-hover:text-gold-ink cursor-pointer whitespace-nowrap"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-gold-ink" strokeWidth={1.75} />
                      <span>Ler artigo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </button>

                    {authToken && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditArticleEditor(article)}
                          aria-label={`Editar artigo ${article.title}`}
                          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-hairline px-2.5 text-xs font-medium text-ink transition-colors hover:border-gold-hairline hover:bg-surface-subtle cursor-pointer"
                        >
                          <Pencil className="h-3 w-3 text-gold-ink" />
                          <span>Editar</span>
                        </button>

                        {confirmDeleteId === article.id ? (
                          <button
                            type="button"
                            onClick={() => handleDeleteArticle(article.id)}
                            className="inline-flex h-8 items-center gap-1 rounded-md bg-[hsl(var(--error-bg))] px-2.5 text-xs font-semibold text-[hsl(var(--error))] cursor-pointer"
                          >
                            <Check className="h-3 w-3" />
                            <span>Confirmar</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(article.id)}
                            aria-label={`Excluir artigo ${article.title}`}
                            className="inline-flex h-8 items-center gap-1 rounded-md border border-hairline px-2.5 text-xs font-medium text-muted-ink transition-colors hover:text-[hsl(var(--error))] cursor-pointer"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Excluir</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal de Leitura Completa do Artigo */}
      <AnimatePresence>
        {readingArticle && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={readingArticle.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setReadingArticle(null)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-hairline bg-surface p-6 sm:p-10 shadow-card-elevated"
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-subtle-ink">
                    <span className="font-semibold text-gold-ink">
                      {readingArticle.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-figures">
                      {formatDatePtBr(readingArticle.publishedAt)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{readingArticle.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight">
                    {readingArticle.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-muted-ink">
                    Por {readingArticle.author}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setReadingArticle(null)}
                  aria-label="Fechar leitura do artigo"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-canvas text-ink hover:bg-surface-subtle cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-4 text-sm sm:text-base leading-[1.75] text-muted-ink max-w-prose">
                {readingArticle.content
                  .split(/\n\s*\n/)
                  .map((paragraph, i) => (
                    <p key={i}>{paragraph.trim()}</p>
                  ))}
              </div>

              <div className="mt-8 border-t border-hairline pt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-subtle-ink">
                  Deseja uma avaliação individualizada sobre este tema?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const topic = readingArticle.category;
                    setReadingArticle(null);
                    onContactClick(topic);
                  }}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-cta px-5 text-xs font-bold text-cta-ink shadow-gold-glow cursor-pointer"
                >
                  <span>Entrar em contato</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal de Acesso Editorial (Login / Configuração Inicial) */}
      <AnimatePresence>
        {authModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Acesso Editorial"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAuthModalOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md rounded-xl border border-hairline bg-surface p-6 sm:p-8 shadow-card-elevated"
            >
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-ink">
                    {authStatus && !authStatus.configured
                      ? 'Primeiro Acesso'
                      : 'Acesso Restrito'}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-ink">
                    {authStatus && !authStatus.configured
                      ? 'Definir credenciais editoriais'
                      : 'Área Editorial'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(false)}
                  aria-label="Fechar janela de acesso"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-canvas text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted-ink">
                {authStatus && !authStatus.configured
                  ? 'Nenhuma senha editorial foi cadastrada neste ambiente ainda. Defina abaixo o usuário e a senha que terão permissão exclusiva para publicar e editar artigos.'
                  : 'Identifique-se com o usuário autorizado para criar, editar ou remover artigos.'}
              </p>

              <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="editor-username"
                    className="block text-xs font-semibold text-ink"
                  >
                    Usuário
                  </label>
                  <input
                    id="editor-username"
                    type="text"
                    required
                    autoComplete="username"
                    value={loginUser}
                    onChange={(e) => setLoginUser(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-hairline bg-canvas px-3.5 text-sm text-ink focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="editor-password"
                    className="block text-xs font-semibold text-ink"
                  >
                    Senha
                  </label>
                  <input
                    id="editor-password"
                    type="password"
                    required
                    autoComplete={
                      authStatus && !authStatus.configured
                        ? 'new-password'
                        : 'current-password'
                    }
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="Digite sua senha editorial"
                    className="mt-1.5 h-11 w-full rounded-lg border border-hairline bg-canvas px-3.5 text-sm text-ink focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                  />
                </div>

                {authError && (
                  <div className="rounded-lg bg-[hsl(var(--error-bg))] p-3 text-xs font-medium text-[hsl(var(--error))] flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authLoading}
                  className="flex h-11 w-full items-center justify-center rounded-lg bg-cta text-xs font-bold text-cta-ink shadow-gold-glow transition-opacity disabled:opacity-60 cursor-pointer"
                >
                  {authLoading
                    ? 'Verificando...'
                    : authStatus && !authStatus.configured
                      ? 'Salvar acesso e entrar'
                      : 'Entrar na área editorial'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal de Criação / Edição de Artigo */}
      <AnimatePresence>
        {editorOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={editingId ? 'Editar Artigo' : 'Novo Artigo'}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditorOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-hairline bg-surface p-6 sm:p-8 shadow-card-elevated"
            >
              <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-ink">
                    Publicação Editorial
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-ink">
                    {editingId ? 'Editar artigo' : 'Publicar novo artigo'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  aria-label="Fechar editor"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-hairline bg-canvas text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSaveArticle} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="art-title"
                    className="block text-xs font-semibold text-ink"
                  >
                    Título do artigo *
                  </label>
                  <input
                    id="art-title"
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="Ex.: Cuidados essenciais no pós-operatório de otoplastia"
                    className="mt-1.5 h-11 w-full rounded-lg border border-hairline bg-canvas px-3.5 text-sm text-ink focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="art-category"
                      className="block text-xs font-semibold text-ink"
                    >
                      Categoria *
                    </label>
                    <input
                      id="art-category"
                      type="text"
                      required
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      placeholder="Ex.: Implantodontia, Otoplastia, HOF"
                      className="mt-1.5 h-11 w-full rounded-lg border border-hairline bg-canvas px-3.5 text-sm text-ink focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="art-readtime"
                      className="block text-xs font-semibold text-ink"
                    >
                      Tempo estimado de leitura
                    </label>
                    <input
                      id="art-readtime"
                      type="text"
                      value={formReadTime}
                      onChange={(e) => setFormReadTime(e.target.value)}
                      placeholder="Ex.: 4 min de leitura"
                      className="mt-1.5 h-11 w-full rounded-lg border border-hairline bg-canvas px-3.5 text-sm text-ink focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="art-summary"
                    className="block text-xs font-semibold text-ink"
                  >
                    Resumo (exibido no card) *
                  </label>
                  <textarea
                    id="art-summary"
                    rows={2}
                    required
                    value={formSummary}
                    onChange={(e) => setFormSummary(e.target.value)}
                    placeholder="Breve apresentação do tema abordado no artigo..."
                    className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas p-3.5 text-sm text-ink focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="art-content"
                    className="block text-xs font-semibold text-ink"
                  >
                    Conteúdo completo *
                  </label>
                  <textarea
                    id="art-content"
                    rows={7}
                    required
                    value={formContent}
                    onChange={(e) => setFormContent(e.target.value)}
                    placeholder="Separe os parágrafos com uma linha em branco..."
                    className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas p-3.5 text-sm text-ink leading-relaxed focus:border-[hsl(var(--gold))] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[hsl(var(--gold))]/20"
                  />
                </div>

                {editorError && (
                  <div className="rounded-lg bg-[hsl(var(--error-bg))] p-3 text-xs font-medium text-[hsl(var(--error))] flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{editorError}</span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditorOpen(false)}
                    className="h-11 rounded-lg border border-hairline px-5 text-xs font-semibold text-ink hover:bg-surface-subtle cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={savingArticle}
                    className="h-11 rounded-lg bg-cta px-6 text-xs font-bold text-cta-ink shadow-gold-glow disabled:opacity-60 cursor-pointer"
                  >
                    {savingArticle
                      ? 'Salvando...'
                      : editingId
                        ? 'Salvar alterações'
                        : 'Publicar artigo'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
