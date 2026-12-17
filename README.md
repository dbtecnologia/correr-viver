# Correr Viver — Assessoria Esportiva

Site institucional responsivo para a Correr Viver, com landing page editorial, navegação suave, preloader, ScrollTrigger, galeria com lightbox, SEO técnico, FAQ, botão flutuante e formulário que abre uma conversa personalizada no WhatsApp.

## Rodando localmente

```bash
pnpm install
pnpm dev
```

## Configuração

Os conteúdos editáveis ficam em [`src/config/site-config.ts`](src/config/site-config.ts): contato, redes sociais, serviços, planos, locais, horários, eventos, depoimentos, livro e FAQ. O logo oficial está em `public/brand/correr-viver-logo.png` e a galeria enviada pela equipe em `public/gallery/`.

Horários, eventos, depoimentos e benefícios comerciais estão vazios ou sinalizados como confirmação pendente até aprovação do treinador. As imagens da equipe usadas no site foram fornecidas pelo cliente. O sitemap e o robots.txt ficam em `public/`.

## Validação antes da publicação

1. Substituir o lockup provisório pelo logotipo oficial.
2. Inserir fotos autorizadas, horários, eventos, depoimentos e link oficial do livro.
3. Confirmar o domínio informado e revisar textos com o responsável.
4. Executar `pnpm build` e `pnpm test`.
