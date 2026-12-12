import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";

/**
 * Política de segurança de conteúdo (CSP).
 * Tudo vem do próprio domínio: fontes, áudios, mapa e animações.
 * 'unsafe-inline' em script-src é necessário porque as páginas são geradas estáticas
 * (nonce exigiria renderização dinâmica). O site não tem formulários nem conteúdo enviado
 * por usuários, o que reduz muito o risco de XSS. Ver docs/SEGURANCA.md.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const cabecalhosSeguranca = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

const PAISES = "argentina|chile|italia|peru";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Fixa a raiz do projeto nesta pasta (há um package-lock.json solto na pasta do usuário do Windows).
  turbopack: { root: process.cwd() },

  async headers() {
    return [
      { source: "/:caminho*", headers: cabecalhosSeguranca },
      {
        source: "/audio/:arquivo*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      {
        source: "/lottie/:arquivo*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },

  async redirects() {
    // Endereços do site antigo (HTML estático) para a nova estrutura, sem quebrar links já compartilhados.
    return [
      { source: "/", destination: "/pt", permanent: false },
      { source: "/index.html", destination: "/pt", permanent: true },
      { source: "/en.html", destination: "/en", permanent: true },
      { source: "/es.html", destination: "/es", permanent: true },
      { source: "/paginas/acervo.html", destination: "/pt/acervo", permanent: true },
      { source: "/paginas/sobre.html", destination: "/pt/sobre", permanent: true },
      { source: "/paginas/canal.html", destination: "/pt", permanent: true },
      { source: "/paginas/memoria-politica.html", destination: "/pt/paises", permanent: true },
      { source: "/paginas/paginas/eleicoes-1989.html", destination: "/pt/paises/brasil", permanent: true },
      { source: "/paginas/jingles/index.html", destination: "/pt/paises", permanent: true },
      { source: "/paginas/jingles/italia/index.html", destination: "/pt/paises/italia", permanent: true },
      { source: "/paginas/jingles/chile/1999e2000.html", destination: "/pt/paises/chile/1999-2000", permanent: true },
      {
        source: `/paginas/jingles/:pais(${PAISES}|brasil)\\.html`,
        destination: "/pt/paises/:pais",
        permanent: true,
      },
      {
        source: `/paginas/jingles/:pais(${PAISES})/:ano(\\d{4})\\.html`,
        destination: "/pt/paises/:pais/:ano",
        permanent: true,
      },
      // A pasta antiga do Peru tinha acento ("perú").
      { source: "/paginas/jingles/per%C3%BA/:ano(\\d{4})\\.html", destination: "/pt/paises/peru/:ano", permanent: true },
    ];
  },
};

export default nextConfig;
