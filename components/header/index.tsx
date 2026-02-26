import Link from "next/link";

export function Header(){
    return(
         <header className="flex px-2 py-4 bg-zinc-900 text-white">
      <div className="flex items-center justify-between w-full mx-auto max-w-7xl">
        <div className="body">Formatura 2026 EEMDP</div>

        <nav>
          <ul className="flex items-center justify-center gap-2">
          <li className="body">
            <Link href='/'>
            Home
            </Link>
            </li>
           
           <li className="body">
            <Link href='/financeiro'>
            Financeiro
            </Link>
           </li>
           <li className="body">
            <Link href='/comissao'>
            Quem somos?
            </Link>
           </li>

            <li className="body">
            <Link href='/patrocinadores'>
            Patrocinadores
            </Link>
            </li>

            <li className="body">
            <Link href='/dashboard'>
            Dashboard
            </Link>
            </li>
          
          </ul>
        </nav>
      </div>
    </header>
  );
}