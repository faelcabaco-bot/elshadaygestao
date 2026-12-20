# EL Shaday Gestão

Sistema web em desenvolvimento para organização de funcionários e escalas do Supermercado EL Shaday, em Magé/RJ.

## Tecnologias
- React + Vite
- CSS responsivo
- Supabase JS (conexão preparada; requer configuração)
- Deploy planejado na Vercel

## Rodar localmente
```bash
npm install
npm run dev
```

## Variáveis de ambiente
Crie um arquivo `.env.local` com:
```env
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SUA_CHAVE_PUBLISHABLE_OU_ANON
```

Nunca use a chave `service_role` ou a senha do banco em variáveis `VITE_` ou no navegador.

## Estado desta primeira versão
- Painel inicial e navegação.
- Cadastro, edição, remoção, busca e exportação CSV de funcionários.
- Setores e equipe inicial informada.
- Visão inicial de escalas sem geração automática.
- Tela de conformidade indicando parâmetros pendentes.
- Preparação da conexão Supabase.

Os dados de funcionários desta primeira versão ficam no armazenamento local do navegador. O banco Supabase, autenticação, políticas RLS, persistência compartilhada, gerador automático, regras de jornada e fluxo de aprovação ainda precisam ser implementados e testados.

## Dados de equipe cadastrados inicialmente
- Açougue: Daniel, Renata.
- Padaria: Geovana, Valquiria, Cidilene.
- Balcão: Felipe, Marcela.
- Escritório: Tatila, Amanda.
- Caixa: Deisiele, Rayane, Mariane, Sandra, Katia, Raphael.
- Apoio geral: Amadeu.

Habilidades de substituição iniciais: Felipe no açougue; Raphael no açougue e na padaria; Amadeu com atuação polivalente, sujeita à configuração e validação das atividades autorizadas.

## Próximas etapas
1. Criar esquema do banco Supabase e políticas RLS.
2. Implementar autenticação e perfis de acesso.
3. Configurar jornadas, disponibilidade, funcionamento da loja e cobertura mínima.
4. Implementar gerador e validador de escalas com regras legais e CCT confirmadas.
5. Implementar revisão, aprovação, publicação e auditoria.

Não usar a escala como substituto de sistema de controle de ponto.