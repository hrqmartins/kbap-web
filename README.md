# K-BAP · Landing page (kbapchicken.vercel.app)

Página de apresentação do K-BAP Korean Fried Chicken. Vende o produto e leva o cliente para o
**pedido online** do app de pedidos (`kbap-crm`).

**O que tem na página**

- **Herói:** foto do K-Balde Gochujang, a promessa ("O verdadeiro frango frito coreano"), o botão
  **Fazer meu pedido** e a contagem até o fechamento das encomendas.
- **Como funciona:** escolha, encomende até sexta às 19h, receba no sábado das 18h às 19h.
- **A crocância:** marinada asiática e dupla fritura, com a foto do K-Balde Karaage.
- **Cardápio** com os preços de hoje, **Área de entrega** (taxa e retirada), **Instagram** e **contato**.
- No celular, depois do herói, o botão de pedido fica preso na parte de baixo da tela.
- SEO local: título e descrição com Freguesia do Ó, dados estruturados de restaurante (`Restaurant`),
  imagem de compartilhamento (Open Graph) com o logo, `robots.txt` e `sitemap.xml`.
- `/?origem=truck` (QR code do food truck) continua mostrando "Faça seu pedido diretamente no caixa ou pelo WhatsApp".

## De onde vêm os preços e os horários

Do banco do app de pedidos, pelo endereço `https://SEU-APP/api/publico/cardapio`. Assim a página nunca
mostra preço velho: mudou no app, muda aqui em até alguns minutos. Também vêm de lá a data e o prazo
das encomendas, a pausa ("encomendas pausadas"), o "esgotou", a taxa de entrega, a retirada, as formas
de pagamento, o WhatsApp e o Instagram da loja.

Se o app estiver fora do ar, a página continua de pé: o cardápio aparece **sem preços** ("Tamanhos e preços
na hora do pedido") e a contagem usa a agenda de sempre (sexta 19h · sábado das 18h às 19h).

## Colocar no ar (uma vez)

1. **No projeto `kbap-crm` da Vercel** (o app de pedidos), confira a variável `LANDING_ORIGEM`. Ela diz quais
   sites podem ler o cardápio. O padrão já é `https://kbapchicken.vercel.app`; se a landing ganhar outro
   endereço (um domínio próprio, por exemplo), coloque os dois separados por vírgula e faça **Redeploy**.
2. **No projeto `kbapchicken` da Vercel** (esta página), em **Settings → Environment Variables**, crie:

   | Nome | Valor |
   |---|---|
   | `VITE_PEDIDOS_URL` | endereço do app de pedidos, sem barra no fim (ex.: `https://kbap-crm.vercel.app`) |

3. Envie estes arquivos para o repositório `hrqmartins/kbap-web` (o Henrique faz o envio). A Vercel publica
   sozinha. Se a variável foi criada depois do último envio, faça **Redeploy**.

Sem `VITE_PEDIDOS_URL`, o botão **Fazer meu pedido** abre o WhatsApp, como no site antigo.

> **Domínio próprio:** os endereços `https://kbapchicken.vercel.app` que aparecem no `index.html`
> (canonical, Open Graph e dados estruturados), no `public/robots.txt` e no `public/sitemap.xml` precisam
> ser trocados pelo domínio novo.

## Fotos e marca

- Só fotos reais do K-BAP. As dos baldes estão em `public/fotos/` em WebP, em 3 larguras (480, 800 e 1200 px),
  geradas a partir de `src/assets/Balde-Gochujang.png` e `src/assets/Balde-Karaage.png` (cerca de 50 a 180 KB
  cada, em vez de 4 MB). Para trocar uma foto, gere de novo as três larguras com o mesmo nome.
- No cardápio, a foto de cada produto é a que a equipe enviou no app. Sem foto no app, os baldes Gochujang e
  Karaage usam as fotos daqui; outros produtos mostram o galo.
- Logo, galo e a estampa de ondas ficam em `public/marca/`. Ícones e a imagem de compartilhamento
  (`og-image.png`) ficam em `public/`. O ideal é ter o logotipo em alta resolução para refazer esses arquivos.
- Cores: vermelho `#A41A16`, azul-marinho `#193256`, creme `#FDF5E7`, grafite `#202020`
  (`tailwind.config.js`). Títulos de marca em Montserrat; o resto em Inter.

## Desenvolvimento

```bash
npm install
cp .env.example .env.local   # ajuste VITE_PEDIDOS_URL
npm run dev                  # http://localhost:5173
npm run build                # confere os tipos e gera a pasta dist
```

Para ler o cardápio de um app rodando no seu computador, inclua `http://localhost:5173` na `LANDING_ORIGEM`
do `.env.local` do app de pedidos.

```
src/
  pages/Inicio.tsx        a página (ordem das seções)
  components/             Cabecalho, Heroi, Contagem, FaixaMarca, ComoFunciona, Crocancia,
                          Cardapio, AreaEntrega, Contato, BarraPedido, BotaoPedir, Footer
  lib/cardapio.ts         busca e confere o cardápio do app (uma vez para a página toda)
  lib/formatos.ts         reais, horários e prazos no fuso de São Paulo
  config/contact.ts       WhatsApp, Instagram e o endereço do app de pedidos
public/                   fotos, marca, ícones, robots.txt e sitemap.xml
```

Nesta versão saíram os arquivos do cardápio antigo (`pages/Menu.tsx`, `components/Header.tsx`,
`components/CategoryNav.tsx`, `components/ProductCard.tsx` e `utils/whatsapp.ts`): os preços deixaram de
ficar fixos no código.
