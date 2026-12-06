const Footer = () => {
  return (
    <footer className="bg-accent w-full border-t">
      <div className="desktop-container flex items-center justify-between py-8">
        <div className="space-y-1">
          <p className="text-sm font-semibold">© 2025 Copyright BEWEAR</p>
          <p className="text-muted-foreground text-sm font-medium">
            Todos os direitos reservados.
          </p>
        </div>
        <p className="text-muted-foreground text-sm font-medium">
          Leve uma vida com estilo
        </p>
      </div>
    </footer>
  );
};

export default Footer;
