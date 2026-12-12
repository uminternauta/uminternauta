import { notFound } from "next/navigation";

// Qualquer endereço desconhecido dentro de um idioma mostra a página 404 do site.
export default function Resto() {
  notFound();
}
