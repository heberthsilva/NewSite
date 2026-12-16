import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-primary mb-4 text-6xl font-bold">404</h1>
        <h2 className="text-foreground mb-4 text-2xl font-semibold">Página não encontrada</h2>
        <p className="text-muted-foreground mb-8">
          Desculpe, não conseguimos encontrar a página que você procura.
        </p>
        <Link
          href="/pt"
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-6 py-3 font-semibold transition-colors"
        >
          Voltar ao Início
        </Link>
      </div>
    </div>
  );
}
