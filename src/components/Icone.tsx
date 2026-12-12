/** Ícones do player, desenhados em 24×24 e pintados com a cor do texto. */
const caminhos = {
  tocar: "M8 5.5v13l10.5-6.5z",
  pausar: "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z",
  anterior: "M6 5h2.5v14H6zM19 5.5v13L9.5 12z",
  proxima: "M15.5 5H18v14h-2.5zM5 5.5v13L14.5 12z",
  fechar: "M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6 10.6 12 5 6.4z",
  externo: "M14 4h6v6h-2V7.4l-7.3 7.3-1.4-1.4L16.6 6H14zM5 6h6v2H7v9h9v-4h2v6H5z",
} as const;

export function Icone({ nome }: { nome: keyof typeof caminhos }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path d={caminhos[nome]} fill="currentColor" />
    </svg>
  );
}
