# Valdemation Society — Planejamento da plataforma

## 1. Visão do produto

**Valdemation Society** é uma plataforma de aprendizagem e acompanhamento rotineiro sobre história, geografia, História da Cultura Pernambucana (H.C.P.) e curiosidades políticas do Brasil e do mundo. O conteúdo será apresentado em postagens e em um globo interativo com acontecimentos vinculados a lugares e organizados cronologicamente.

### Objetivos

- Facilitar a descoberta de conteúdos confiáveis e interessantes.
- Relacionar acontecimentos históricos a países, regiões e estados.
- Permitir que a comunidade comente, faça perguntas e envie sugestões.
- Dar ao administrador ferramentas para publicar, moderar e manter o projeto.

### Perfis

- **Visitante:** navega por postagens e pelo globo, consulta páginas informativas e pode iniciar cadastro ou login.
- **Internauta autenticado:** além de navegar, comenta, interage e envia sugestões.
- **Administrador:** gerencia conteúdo, configurações, usuários e moderação.

> H.C.P. corresponde a História da Cultura Pernambucana e será tratado como categoria editorial própria.

## 2. Identidade visual

| Uso | Cor |
|---|---|
| Fundo principal (papel/cartografia) | Papel `#f4f0e7` |
| Superfícies de cartões e navegação | Marfim `#fffcf7` |
| Texto principal | Tinta `#26231f` |
| Navegação e elementos de mapa | Azul cartográfico `#29465b` |
| Destaques editoriais | Terracota `#a64e3c` |
| Detalhes e etiquetas | Dourado antigo `#b88a3d` |
| Texto secundário | Cinza quente `#6d665c` |
| Bordas | Areia `#ded6c9` |

A paleta editorial combina tons de papel e tinta, referências visuais a mapas históricos e um acento terracota inspirado em materiais e arquitetura pernambucanos. O azul mantém a navegação institucional e equilibrada para temas históricos e políticos; o dourado é reservado a detalhes, sem substituir cores de texto de alto contraste.

- **Títulos da marca e do dashboard:** Playwrite FR Trad.
- **Demais títulos:** Montserrat.
- **Descrições e texto corrido:** Lato.
- **Destaques:** Lato Bold.
- Usar contraste acessível, foco visível, estados de interação distinguíveis e layouts responsivos.

## 3. Escopo funcional

### 3.1 Dashboard administrativo

- Exibir resumo das postagens, novidades do sistema com data, atalhos de navegação, acesso ao globo e versão do sistema.
- Apresentar métricas de visitantes e comentários com período/contexto explícito; não expor dados pessoais nas métricas públicas.
- Exibir usuários banidos e permitir acessar a área de moderação.
- Disponibilizar atalhos para criar e editar postagens, acontecimentos, página Sobre e configurações.
- A experiência desejada é abrir diretamente no dashboard para o administrador. Isso não deve significar acesso administrativo anônimo em produção: usar uma sessão administrativa previamente autenticada/configurada e proteger todas as rotas e operações administrativas no servidor. Definir o fluxo de provisionamento inicial do administrador antes da publicação.

### 3.2 Postagens

- Criar, editar, publicar, despublicar e excluir postagens com título, descrição, imagem e data de publicação.
- Permitir definir se a descrição aparece antes ou depois da imagem.
- Suportar formatos de imagem comuns (PNG, JPG/JPEG, WebP e outros formatos de imagem validados), com limite de tamanho configurável, validação no servidor e armazenamento apropriado.
- Listar postagens publicadas para visitantes e manter rascunhos restritos ao administrador.
- Planejar texto alternativo da imagem para acessibilidade.

### 3.3 Globo e linha do tempo

- Disponibilizar uma visualização cartográfica interativa para explorar acontecimentos por localização.
- Associar cada acontecimento a título, descrição, ano inicial, ano final opcional e local (país, região e estado quando aplicável; coordenadas/área geográfica para posicionamento).
- Ao selecionar uma área com acontecimentos, apresentar um indicador de linha do tempo/máquina do tempo e abrir um card com os acontecimentos daquela área.
- Ordenar os resultados por ano inicial crescente, independentemente da ordem de cadastro. Para anos iguais, usar um desempate estável, como título.
- Permitir editar e remover acontecimentos pelo painel administrativo.
- Escolher uma biblioteca e provedor cartográfico antes da implementação; avaliar licença, atribuição exigida, disponibilidade, acessibilidade e custo. Não assumir dependência de Google Maps.

### 3.4 Filtros do globo

- Disponibilizar filtros por país, região, estado e ano.
- Aplicar filtros combinados e oferecer uma forma clara de removê-los.
- Atualizar os resultados e a linha do tempo de acordo com os filtros selecionados.
- Tratar acontecimentos que abrangem intervalos de anos: um filtro de ano deve incluir acontecimentos cujo intervalo contenha o ano selecionado.

### 3.5 Comunidade e moderação

- Exigir autenticação para comentar; oferecer cadastro/login e autenticação com Google.
- Exibir comentários associados às postagens e permitir interações/engajamento conforme política definida pelo produto.
- Disponibilizar no painel administrativo comentários, sugestões, denúncias e histórico de moderação.
- Permitir responder, ocultar/remover conteúdo, registrar o motivo da ação e banir/desbanir contas.
- Banimentos devem impedir novas interações e aparecer na área administrativa; prever contestação/revisão e retenção proporcional de registros.
- Definir regras da comunidade e fluxo de denúncia antes de abrir comentários ao público.

### 3.6 Página Sobre e informativo

- Permitir ao administrador editar a página Sobre, incluindo texto e trajetória.
- Exibir durante a navegação um resumo curto sobre a plataforma e um botão/link para um manual de utilização.
- Definir o conteúdo inicial do manual junto com os textos de lançamento.

### 3.7 Contas

- Suportar criação de conta, login, logout e recuperação de acesso.
- Oferecer login/cadastro com Google via OAuth, vinculando a identidade externa à conta interna sem armazenar credenciais do Google.
- Exibir mensagens claras para falhas de autenticação e validação.

## 4. Arquitetura proposta

- **Frontend:** React, com rotas públicas e administrativas, componentes responsivos e chamadas à API.
- **Backend:** Node.js, expondo uma API HTTP versionada (por exemplo, `/api/v1`), validando entradas e aplicando autorização no servidor.
- **Banco de dados:** PostgreSQL para contas, conteúdo, acontecimentos, comentários, moderação e configurações.
- **Imagens:** armazenamento de objetos/arquivos fora das linhas do banco; persistir metadados e referência no PostgreSQL.
- **Autenticação:** sessões seguras ou tokens com política de expiração e proteção contra CSRF conforme a estratégia escolhida; OAuth 2.0/OpenID Connect para Google.
- **Mapa:** biblioteca cartográfica e fonte de dados selecionadas na etapa técnica, respeitando seus termos e atribuição.
- **Implantação:** separar ambientes de desenvolvimento, teste e produção; manter segredos em variáveis/gerenciador de segredos, nunca no repositório.

### Organização inicial sugerida

```text
client/
  src/
    app/
    components/
    features/
    pages/
    services/
server/
  src/
    modules/
    middleware/
    config/
  migrations/
```

Essa estrutura é uma referência; a escolha de monorepo, framework de API, biblioteca de componentes e ferramenta de migração deve acompanhar as dependências e padrões definidos no início da implementação.

## 5. Modelo de dados inicial

- **users:** identificador, nome, e-mail, papel, provedor de autenticação, estado da conta e datas de criação/atualização.
- **posts:** identificador, autor, título, descrição, referência da imagem, texto alternativo, posição da imagem, estado (rascunho/publicado), data de publicação e datas de auditoria.
- **historical_events:** identificador, título, descrição, ano inicial, ano final opcional, país, região, estado, coordenadas/identificador geográfico e datas de auditoria.
- **comments:** identificador, postagem, autor, conteúdo, estado de moderação e datas.
- **comment_interactions:** identificador, comentário, usuário e tipo de interação, com restrição contra duplicidade conforme a regra de produto.
- **moderation_actions:** administrador responsável, usuário/conteúdo afetado, ação, motivo e data.
- **system_news:** título, conteúdo e data de publicação.
- **site_settings:** configurações editáveis, incluindo conteúdo da página Sobre e versão exibida.

Aplicar chaves estrangeiras, índices para filtros e ordenação, validações de domínio e migrações versionadas. O ano final não pode anteceder o ano inicial. A listagem cronológica deve ordenar por ano inicial crescente.

## 6. Segurança, privacidade e confiabilidade

- Proteger rotas e operações administrativas tanto na interface quanto na API; a autorização do servidor é obrigatória.
- Não incluir credenciais administrativas padrão nem permitir que a ausência de login conceda privilégios em produção.
- Validar e limitar entradas, uploads, frequência de comentários e tentativas de autenticação.
- Renderizar conteúdo de usuários de forma segura e tratar uploads como não confiáveis.
- Registrar ações de moderação sem guardar dados desnecessários; definir política de privacidade, retenção e exclusão de dados.
- Usar HTTPS em produção e manter dependências, backups e migrações sob controle.
- Agregar métricas de visitantes com minimização de dados pessoais e informar a metodologia de contagem.

## 7. Etapas de entrega

1. **Descoberta e decisões:** definir a taxonomia editorial inicial, regras de comentários/engajamento, fluxo do primeiro administrador, provedor de mapas, limites de upload e hospedagem.
2. **Fundação:** configurar React, Node.js e PostgreSQL, ambientes, migrações, lint/testes, layout responsivo e identidade visual.
3. **Conteúdo editorial:** implementar listagem/detalhe de postagens e operações administrativas de publicação e imagens.
4. **Globo:** cadastrar acontecimentos, apresentar mapa e linha do tempo, implementar ordenação cronológica e filtros combinados.
5. **Comunidade:** cadastro/login, Google OAuth, comentários e ferramentas de moderação/banimento.
6. **Painel e páginas institucionais:** dashboard, novidades e métricas, usuários banidos, página Sobre e informativo/manual.
7. **Qualidade e lançamento:** testes, acessibilidade, revisão de segurança, documentação operacional, implantação e monitoramento.

## 8. Critérios de aceite principais

- O administrador autenticado chega diretamente ao dashboard; um visitante sem privilégios não consegue acessar nem executar operações administrativas.
- Postagens podem ser salvas e exibidas com a posição configurada para a descrição e uma imagem validada.
- Acontecimentos de uma localização são exibidos em ordem de ano inicial, mesmo quando cadastrados em ordem diferente.
- Os filtros de país, região, estado e ano podem ser combinados; filtro de ano encontra acontecimentos cujo intervalo inclui o ano escolhido.
- Visitantes podem ler conteúdo; apenas contas autenticadas podem comentar.
- O administrador pode localizar, responder/moderar comentários e banir uma conta, e a lista de banidos fica visível no painel.
- Login Google, página Sobre editável, informativo/manual e versão do sistema estão disponíveis conforme o perfil autorizado.
- Interface segue a paleta e tipografia definidas, funciona em telas móveis e permite navegação por teclado nos fluxos principais.

## 9. Decisões pendentes antes do desenvolvimento

- Taxonomia editorial inicial e organização dos conteúdos de **H.C.P.**.
- Biblioteca cartográfica, fonte dos mapas e necessidade de delimitação geográfica interativa por estado/região.
- Estratégia de sessão/autenticação e procedimento seguro de provisionamento do primeiro administrador.
- Limites e armazenamento para imagens; necessidade de redimensionamento/otimização.
- Regras de engajamento, denúncia, resposta, banimento, contestação e retenção dos comentários.
- Definição de “internauta que acessou” (visita, sessão ou usuário único), janela temporal e política de privacidade.
- Conteúdo inicial da página Sobre, do informativo/manual e das novidades do sistema.
