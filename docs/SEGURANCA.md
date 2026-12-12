# Segurança e LGPD

Revisão feita em 11/12/2026 sobre a versão 2 (Next.js).

## Superfície de ataque

O site é **estático**: não tem login, formulário, banco de dados, API própria, upload nem conteúdo enviado por visitantes. A busca roda no navegador, sobre o acervo já carregado; o texto digitado não vai para a URL nem para servidor nenhum. Isso elimina SQL injection, CSRF, SSRF, upload malicioso e controle de acesso.

## O que está protegido e como

| Risco | Proteção | Onde |
| --- | --- | --- |
| XSS | React escapa todo texto; nenhum `dangerouslySetInnerHTML`, `eval` ou `innerHTML`. CSP limita scripts ao próprio domínio. | `next.config.ts` |
| Clickjacking | `frame-ancestors 'none'` e `X-Frame-Options: DENY`. | `next.config.ts` |
| Vazamento via links externos | `rel="noopener noreferrer"` em todo `target="_blank"`; `Referrer-Policy: strict-origin-when-cross-origin`. | componentes |
| Downgrade para HTTP | HSTS de 2 anos com `preload`; `upgrade-insecure-requests`. | `next.config.ts` |
| MIME sniffing | `X-Content-Type-Options: nosniff`. | `next.config.ts` |
| Uso de câmera, microfone etc. | `Permissions-Policy` desliga tudo o que o site não usa. | `next.config.ts` |
| Hotlink dos áudios em outros sites | `Cross-Origin-Resource-Policy: same-origin`. | `next.config.ts` |
| Segredos no código | O projeto não usa chaves. `.env*` está no `.gitignore`. | `.gitignore` |
| Dependências | 6 pacotes de produção, todos de mantenedores conhecidos. Animações usam a build "light" do lottie-web, que não executa `eval`. | `package.json` |

### Por que `'unsafe-inline'` em `script-src`

O Next.js injeta pequenos scripts inline com os dados de cada página. Para trocar por `nonce`, todas as páginas teriam de ser renderizadas a cada acesso (sem cache estático). Como o site não aceita conteúdo de visitantes, o risco que o nonce cobriria é baixo, e a troca não compensa.

### Previews da Vercel

A CSP bloqueia a barra de comentários da Vercel (vercel.live) nos deploys de preview. Isso não afeta o site em produção.

## LGPD

- **Dados pessoais coletados:** nenhum. Sem cookies, sem analytics, sem pixels, sem fontes do Google carregadas pelo navegador (a fonte é baixada no build e servida pelo próprio site).
- **Armazenamento local:** só o volume do player (`uminternauta:volume:v1`), que não identifica ninguém.
- **Registros da hospedagem:** a Vercel guarda logs técnicos (IP, navegador) por pouco tempo. Isso está dito na página de privacidade.
- **Banner de cookies:** não é necessário, porque não há cookies nem rastreamento.
- **Página de privacidade:** `/pt/privacidade` (também em EN e ES). Ao mudar qualquer coisa acima, atualize o texto e o campo `privacidadeAtualizada` em `src/lib/site.ts`.

## Direitos autorais

Jingles, gravações e cartazes têm autores e titulares. O site informa a finalidade (pesquisa e memória) e oferece um caminho de contato para remoção ou crédito na página Sobre. **Preencha `emailContato` em `src/lib/site.ts`** para que esse caminho seja um e-mail e não só o canal do YouTube. Este texto não é orientação jurídica.

## Recomendações na Vercel

1. Em **Settings → Security**, deixe o Firewall ativo (vem ligado) e, se houver ataque, use o **Attack Challenge Mode**.
2. Ative **Deployment Protection** só para previews, se não quiser que eles fiquem públicos.
3. Depois do primeiro deploy, teste os cabeçalhos em https://securityheaders.com.
