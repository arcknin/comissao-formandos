import Link from "next/link";

export default function Notfound() {
  return (
    <div className="not">
      <h1>Pagina 404 nao encontrada</h1>

      <Link className="link" href="/">
        Volta para home
      </Link>
    </div>
  );
}