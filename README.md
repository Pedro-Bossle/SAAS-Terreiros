# SaaS Terreiros

Plataforma de gestão para casas de religião de matriz africana, pensada para associações de terreiros. Cada casa tem a sua área restrita, os filhos de santo acompanham tudo por um link público, e a associação controla o cadastro e a liberação das casas.

É baseada no sistema que o **Ilê Sàngó Òsun** já usa no dia a dia, adaptada para atender várias casas ao mesmo tempo.

**Protótipo navegável:** https://pedro-bossle.github.io/SAAS-Terreiros/

> O protótipo roda inteiro no navegador, com dados fictícios. O que você altera fica salvo só no seu aparelho, e o botão **Restaurar** volta ao exemplo.

## Perfis

| Perfil | O que faz | O que vê |
| --- | --- | --- |
| **Associação** | Cadastra as casas, libera o acesso, acompanha a situação e a faixa de plano | Ficha, plano e situação de cada casa (não vê o financeiro das casas) |
| **Dirigente** | Usa a área restrita da própria casa | Agenda, membros, mensalidades, caixa, clientes, catálogo, portal |
| **Filho de santo** | Não tem login: abre o link da casa | Comunicados, calendário e, pelo CPF, os próprios débitos e agendamentos |

## Funcionalidades

### Área da associação
- Visão geral com casas aguardando liberação e testes grátis perto do fim
- Lista de terreiros com busca e filtro por situação
- Cadastro de terreiro: nome, logo, linhas trabalhadas, dirigente, Pix, endereço e número de filhos
- Ciclo da casa: **Aguardando liberação → Em teste (30 dias grátis) → Ativa**, com opção de suspender e reativar
- Planos por faixa de filhos (1–25, 26–50, 51+), com valores a definir
- Acessos da diretoria da associação

### Área restrita da casa (dirigente)
- **Visão geral:** próximo compromisso e evento, saldo do mês, valores em aberto, membros, clientes, aniversariantes e catálogo
- **Agenda:** eventos (com opção de aparecer no portal) e compromissos internos
- **Membros:** ficha com CPF, nascimento, telefone, orixás, débitos e cobrança por WhatsApp
- **Mensalidades e Atrasados:** grade anual por filho; dar baixa lança no caixa automaticamente
- **Cobranças:** valores avulsos ou parcelados (feituras, obrigações etc.)
- **Fluxo de caixa:** entradas e saídas, com lançamentos automáticos das baixas
- **Clientes:** histórico de atendimentos e recibo com o Pix da casa
- **Catálogo:** itens e serviços com preço
- **Portal do membro:** endereço público, link com código, comunicados e horários abertos para agendamento
- **Configurações:** dados da casa, orixás e qualidades, e acessos de admin com permissão por tela

### Portal do membro (link público)
- Endereço com o nome da casa (`/nome-da-casa`) ou link com código mascarado
- Comunicados e calendário de atividades
- Entrada com CPF e data de nascimento para ver débitos, agendar horários e conferir os próprios dados

## Como usar o protótipo

1. Abra o link acima (ou o `index.html` direto no navegador).
2. O **Guia** abre na primeira visita com um roteiro de demonstração.
3. Troque de perfil e de casa pela barra escura no topo.
4. Cada tela tem uma caixa **Como funciona**; o botão **Explicações** liga ou desliga todas.

Funciona no celular e no computador.

## Stack prevista para a versão real

- **Front-end:** React, reaproveitando a estrutura de telas e permissões do sistema do Ilê
- **Banco e autenticação:** Supabase (Postgres com isolamento por casa)
- **Hospedagem:** Cloudflare

## Status

Protótipo de apresentação. Os dados são fictícios e não há back-end conectado.

---

Desenvolvido por [devbossle](https://github.com/Pedro-Bossle).
