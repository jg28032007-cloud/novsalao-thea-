# Salão de Beleza Thea - Sistema Completo

## Visão Geral
Sistema web completo para gestão de salão de beleza, incluindo site público e painel administrativo.

## Estrutura do Projeto

### Site Público (`index.html`)
- **Hero Section**: Apresentação do salão com imagens e call-to-action
- **Serviços**: Exibição dinâmica dos serviços disponíveis
- **Galeria**: Portfólio de trabalhos realizados
- **Avaliações**: Depoimentos aprovados de clientes
- **Formulário de Avaliação**: Sistema completo para clientes avaliarem com estrelas (1-5) e comentário escrito (até 150 caracteres)
- **Formulário de Agendamento**: Sistema de reserva de horários
- **Modal de Contacto**: Informações completas (telefone, email, morada, WhatsApp)

### Painel Administrativo
- **Login** (`admin.html`): Autenticação simples (admin/thea123)
- **Dashboard** (`dashboard.html`): Painel com estatísticas e gestão

## Funcionalidades Admin

### 1. Dashboard Interativo
- Estatísticas em tempo real atualizadas a cada 3 segundos
- Total de serviços ativos
- Total de agendamentos (pendentes e concluídos)
- Avaliação média dos clientes
- Gráfico visual de progresso (agendamentos concluídos vs pendentes)
- Exportação de backup completo em JSON

### 2. Gestão de Galeria
- Adicionar novas fotos (via URL)
- Remover imagens existentes
- Visualização em grade responsiva

### 3. Gestão de Serviços
- Criar novos serviços
- Editar serviços existentes (nome, descrição, preço)
- Remover serviços
- Atualização automática no site público

### 4. Gestão de Agendamentos Avançada
- Sistema de notificações com badge vermelho para novos pedidos
- Visualizar todos os agendamentos com informações completas
- Sistema de aprovação (Aprovado/Pendente) para controlar quais agendamentos são confirmados
- Filtros avançados: por estado (Todos/Pendentes/Concluídos)
- Pesquisa por nome ou serviço
- Filtro por data específica
- Marcar agendamento como concluído
- Remover agendamentos
- Atalhos de comunicação:
  - Ícone WhatsApp com mensagem automática pré-preenchida: "Olá [Nome], aqui é do Salão Thea. Estamos a confirmar o seu agendamento para o dia [Data] às [Hora]. Até breve!"
  - Ícone email para envio rápido
- Exportação de lista de agendamentos em formato texto
- Informações completas: nome, telefone, email, serviço, data, hora, estado

### 5. Gestão de Avaliações
- Aprovar ou rejeitar comentários
- Remover avaliações inadequadas
- Controle de visibilidade no site público

### 6. Perfil do Admin
- Alterar palavra-passe com validação
- Password guardada no localStorage
- Mensagens de confirmação e erro

## Tecnologias
- React 18
- TailwindCSS
- LocalStorage (simulação de base de dados)
- Lucide Icons

## Credenciais Admin
- Utilizador: `admin`
- Palavra-passe: `thea123`

## Como Usar
1. Acesse `index.html` para ver o site público
2. Acesse `admin.html` para entrar no painel administrativo
3. Faça login com as credenciais fornecidas
4. Gerencie todo o conteúdo do site sem editar código

## Contacto do Salão
- **Telefone**: +351 920 646 469
- **Email**: contacto@salaothea.pt
- **Morada**: Rua Engenheiro Guilherme Santos, nº 32 – Louriçal, Portugal
- **WhatsApp**: Disponível através do botão "Contactar"

## Armazenamento
Todos os dados são armazenados no `localStorage` do navegador, incluindo:
- Serviços
- Galeria de imagens
- Agendamentos
- Avaliações (pendentes e aprovadas)
