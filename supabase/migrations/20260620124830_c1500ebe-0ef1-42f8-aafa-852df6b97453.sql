
-- Roles enum + table
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL DEFAULT 'user',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

-- Products
CREATE TABLE public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  marca TEXT NOT NULL,
  descricao TEXT NOT NULL DEFAULT '',
  preco NUMERIC(10,2) NOT NULL DEFAULT 0,
  imagem TEXT NOT NULL DEFAULT '',
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  ordem INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.products TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT ALL ON public.products TO service_role;

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active products"
  ON public.products FOR SELECT TO anon, authenticated
  USING (ativo = TRUE OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert products"
  ON public.products FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update products"
  ON public.products FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete products"
  ON public.products FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Seed initial products
INSERT INTO public.products (nome, marca, descricao, preco, imagem, ordem) VALUES
('Submariner Date', 'Rolex', 'Elegância esportiva e acabamento impecável para qualquer ocasião.', 89900.00, '/src/assets/watch-1.jpg', 1),
('Seamaster Aqua Terra', 'Omega', 'Sofisticação atemporal com movimento Master Chronometer.', 54900.00, '/src/assets/watch-2.jpg', 2),
('Carrera Chronograph', 'TAG Heuer', 'Precisão suíça em um cronógrafo icônico de pulseira em couro.', 29900.00, '/src/assets/watch-3.jpg', 3),
('Day-Date President', 'Rolex', 'Ouro 18k maciço — o relógio dos líderes desde 1956.', 189900.00, '/src/assets/watch-4.jpg', 4),
('Royal Oak 41mm', 'Audemars Piguet', 'Bezel octogonal e mostrador Tapisserie azul. Ícone absoluto.', 359900.00, '/src/assets/watch-5.jpg', 5),
('Nautilus 5711', 'Patek Philippe', 'O grail dos relógios esportivos de luxo. Edição rara.', 599900.00, '/src/assets/watch-6.jpg', 6),
('Santos de Cartier', 'Cartier', 'Design quadrado revolucionário com elegância parisiense.', 49900.00, '/src/assets/watch-7.jpg', 7),
('Portugieser Automatic', 'IWC', 'Refinamento clássico em mostrador limpo e pulseira em couro.', 79900.00, '/src/assets/watch-8.jpg', 8);
