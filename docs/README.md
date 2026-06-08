# Introdução

Informações básicas do projeto.

* **Projeto:** Informando para Proteger
* **Repositório GitHub:** https://github.com/ICEI-PUC-Minas-PPLCC-TI/atividade-01-privacidade-e-seguranca-digital.git
* **Membros da equipe:**

  * [Pedro Fagundes](https://github.com/pepIIn)
  * [Pedro Henrique Lopes](https://github.com/pedrohlmelo)
  * [Thayná Andrade](https://github.com/Thayna-Andrade)
  * [Italo Neva] (https://github.com/ItaloNeiva)

A documentação do projeto é estruturada da seguinte forma:

1. Introdução
2. Contexto
3. Product Discovery
4. Product Design
5. Metodologia
6. Solução
7. Referências Bibliográficas

✅ [Documentação de Design Thinking (MIRO)](files/processo-dt.pdf)

# Contexto

Detalhes sobre o espaço de problema, os objetivos do projeto, sua justificativa e público-alvo.

## Problema

O nosso grupo busca resolver o problema da falta de segurança e privacidade nos meios digitais, seja em redes sociais ou na internet como um todo. Conforme as tecnologias vêm avançando, as pessoas têm tido mais dificuldades para manter sua privacidade e segurança na internet, principalmente por conta de não conseguirem acompanhar tais avanços e não estarem conscientizadas sobre como tais tecnologias funcionam.

## Objetivos

### Objetivo Geral

Desenvolver uma aplicação web que auxilie os usuários na proteção contra ameaças digitais, oferecendo dicas, ferramentas e informações relevantes sobre segurança na internet.

### Objetivos Específicos
- Implementar uma plataforma responsiva e de fácil navegação, que permita o acesso às informações tanto por desktop quanto por dispositivos móveis.
- Facilitar o acesso a ferramentas de proteção, como VPNs, gerenciadores de senhas e autenticadores.

## Justificativa

O motivo pelo qual nós decidimos fazer esse trabalho é pois com o rápido avanço da tecnologia, o número de golpes, fraudes e vazamentos de dados têm aumentado mais e mais, porém muitas pessoas desconhecem os riscos e as ferramentas que podem ajudá-las a se proteger.
Este projeto busca oferecer uma plataforma informativa e prática, ajudando os usuários a adotar hábitos seguros no ambiente virtual.

## Público-Alvo

O público-alvo do site é formado principalmente por usuários comuns da internet que desejam aumentar sua segurança digital e proteger sua privacidade online, mas que não possuem necessariamente conhecimentos avançados sobre tecnologia.

### Alguns exemplos de pessoas incluídas nesse grupo são:
- Analfabetos Digitais
- Vítimas de golpes ou fraudes online
- Pessoas preocupadas com sua privacidade na Internet

# Product Discovery

## Etapa de Entendimento

### Matriz CSD

#### Certezas
- É um problema frequente.
- A falta de confiança nas grandes empresas de tecnologia (Google, Meta, Twitter, etc.) tem aumentado.
- Há falta de informações acessíveis sobre segurança na internet.
- Existe uma grande quantidade de pessoas preocupadas com o uso dos seus dados na internet.

#### Suposições
- Ocorre por descuido dos usuários.
- Problemas causados por conta de algum malfeitor.
- Incentivo das redes sociais a postar tudo sobre a sua vida.
- Vem se tornando cada vez mais valorizado na internet.

#### Dúvidas
- Qual exatemente é o público-alvo?
- Qual aspecto de segurança digital focar?
- Quais apps fazem serviços similares?
- Qual uma maneira eficiente de conscientizar pessoas?
- Como proteger os dados de um indivíduo sem infringir em sua privacidade?

### Mapa de Stakeholders

**Fundamentais**  
- Pessoas que buscam mais privacidade na internet  
- Analfabetos digitais  
- Vítimas de golpes e fraudes online  

**Importantes**  
- Provedores de VPNs  
- Empresas de segurança digital (serviços de autenticação 2FA, por exemplo)  
- Organizações que lidam com vazamento de dados (data breachers)  

**Influenciadoras**  
- Especialistas em segurança digital  
- Hackers éticos (white hat hackers)  
- Educadores e divulgadores de tecnologia e cibersegurança  

### Entrevista Qualitativa

#### Qual tipo de golpe que você sofreu e como ele aconteceu?  
**Resposta:**  
> Foi um boleto de um financiamento de automóvel que estava atrasado e recebi um e-mail me cobrando. Pedi que eles me mandassem o e-mail, eles mandaram e eu paguei. Dias depois, meu nome estava no SPC. Entrei em contato com a instituição, que foi um banco, e eles confirmaram que realmente não tinha sido feito um financiamento. Diagnosticaram que tinha sido um boleto falso, usando o código de barras da instituição do banco, mas com alguns números diferentes, e isso foi a fraude. Paguei e não adiantou nada. Tive que pagar a prestação toda de novo.

#### De que maneira você acha que seria mais fácil conscientizar outras pessoas para que não passem pelo mesmo problema que você enfrentou?  
**Resposta:**  
> Acho que se tivesse mais campanhas de conscientização nas escolas, igrejas e rádios locais, as pessoas ficariam mais atentas. Talvez até um folheto explicativo, simples, com exemplos de golpes ajudaria muito. Todo mundo deveria ser informado claramente sobre esses riscos.

#### Você acredita que as redes sociais incentivam as pessoas a compartilharem mais informações do que deveriam?  
**Resposta:**  
> Sim, porque todo mundo posta sobre a vida, e eu acho que se eu não postar também, estou ficando para trás. 
> Sim, porque tudo pede para colocarmos foto, nome, localização e outras informações.

#### Qual a melhor forma de conscientizar as pessoas sobre a importância da privacidade na internet?  
**Resposta:**  
> A melhor forma de conscientizar as pessoas sobre privacidade na internet é através de exemplos práticos, mostrando como a exposição excessiva pode levar a invasões de dados. Porém, muitas pessoas ignoram essa preocupação, pois estão tão imersas na tecnologia e nas redes sociais que priorizam entretenimento e validação social em vez de segurança.

#### Você possui dificuldades para entender o que são configurações de privacidade e segurança em aplicativos e redes sociais?  
**Resposta:**  
> Sim, tenho dificuldade, pois muitas configurações são confusas e não explicam claramente o que cada opção faz.
> Sim, por que tem muitas opções e palavras difíceis, aí eu não sei o que cada coisa faz.

#### Você acha que o golpe ocorreu por descuido seu ou por estratégias avançadas dos criminosos?  
**Resposta:**  
> Acho que foi uma combinação dos dois. Eu estava um pouco distraída, mas os criminosos têm uma lábia muito boa. Eles falam de um jeito tão convincente que você acha que é tudo verdade, eles me convenceram fácinho.

### Highlights de Pesquisa

#### O que os participantes falaram ou fizeram que surpreendeu, ou falas mais significativas  
Muitos dos participantes se queixaram do fato da falta de familiaridade com tecnologia ter sido um obstáculo, por conta disso muitas vezes não conseguindo se proteger ou manter sua privacidade.

#### Aspectos que importaram mais para os participantes  
Um dos aspectos de maior importância para os participantes foi como se conscientizar de maneira mais clara e efetiva para poderem se comportar de maneira mais segura na internet, podendo, assim, proteger seus dados e evitar golpes.

#### Principais temas ou aprendizados que surgiram desta entrevista  
Um dos principais aprendizados desta entrevista foi que muitos dos indivíduos que estão no grupo de risco são pessoas que não possuem muito conhecimento tecnológico. Outro ponto é que, com o avanço cada vez mais rápido das tecnologias, os perigos aumentam (principalmente com o avanço das I.A.s, por exemplo), deixando cada vez mais difícil para as pessoas ficarem atualizadas sobre os perigos na internet.

#### Novos tópicos ou questões para explorar no futuro  
- Como conscientizar as pessoas de maneira clara, simples e efetiva.  
- Quais os principais tipos de golpes que estão sendo efetuados atualmente.  
- Quais tecnologias possibilitam o crescimento dos perigos à segurança e privacidade nos meios digitais.

## Etapa de Definição

### Personas

#### Persona 1

**Nome:** Marise Dias
**Idade:** 74 Anos
**Hobby:** Tricotar
**Trabalho:** Aposentada
**Personalidade:** Calma, bondosa e Amante da Natureza
**Sonhos:** 
> Ser bisavó
> Dar aulas de tricô 
> Aumentar sua horta

##### Objetos e Lugares

Marise costuma utilizar seu celular para conversar com suas amigas do grupo da Igreja que frequenta,  e com sua família, porém, quando necessário também o utiliza para gerenciar sua conta bancária. Ela costuma ficar em casa grande parte do tempo, saindo apenas para visitar suas amigas e familiares ou para ir dar algumas aulas de tricô.

##### Objetivos Chave

O principal objetivo de Marise é se informar melhor sobre os possíveis perigos da internet para se tornar mais segura.
Ela precisa desse serviço para que consiga identificar tentativas de golpes  e não seja vítima dos mesmos.


##### Como devemos tratá-la?

Marise deve ser tratada com calma, respeito e de maneira simpática, para que se sinta confortável e não fique confusa com a informação recebida.

#### Mapa de Empatia Persona 1

##### Ganhos:
- Sentir-se mais seguro ao usar a internet sem medo de cair em golpes.
- Conseguir identificar rapidamente ameaças e evitar riscos financeiros. 
- Ter um suporte confiável para verificar possíveis fraudes antes de agir.

##### Tarefas do Cliente:
- Buscar informações sobre os principais golpes e fraudes na  internet.
- Proteger seus dados pessoais e financeiros ao navegar online.
- Utilizar um serviço que  identifique e bloqueie  possíveis tentativas de golpe

##### Dores:
- Medo de ser enganado e perder dinheiro ou informações sensíveis.
-  Dificuldade em reconhecer sites e mensagens fraudulentas.
- Falta de um sistema eficiente que alerte sobre possíveis golpes em tempo real.

#### Persona 2

**Nome:** João Cordeiro
**Idade:** 35 anos
**Hobby:** Pintar
**Trabalho:** Terapeuta
**Personalidade:** Relaxado, curioso e animado
**Sonhos:** 
> Ter um ateliêr
> Fazer um mochilão

##### Objetos e Lugares

Jõao possui um celular e um computador, utilizando ambos para ver redes sociais, vídeos e filmes e também para realizar algumas tarefas de seu trabalho como sessões on-line, normalmente os utilizando quando está entediado, procurando por uma inspiração para sua arte ou quando tem que trabalhar. Ele normalmente usa o computador em casa, porém o celular ele costuma usar esporadicamente durante o dia.

##### Objetivos Chave

Seu objetivo é se informar mais em como manter sua privacidade na internet.
Ele precisa desse serviço pois, com o avanço das tecnologias ele se sente cada vez mais exposto na internet, se sentindo desconfortável com tamanha exposição.

##### Como devemos tratá-la?

Devêmos tratá-lo partindo do pressuposto de que ele já é relativamente familiarizado com a internet, nos permitindo dar informações de maneira um pouco mais complexa, porém ainda tomando cautela para não o confundir.

#### Mapa de Empatia Persona 2

##### Ganhos:

- Sentir-se mais seguro e no controle sobre suas informações na internet.
- Reduzir a exposição de dados pessoais em redes sociais e plataformas  digitais.
- Ter tranquilidade ao utilizar aplicativos e serviços online sem o medo de ser  rastreado.

##### Tarefas do Cliente:

- Pesquisar formas de proteger seus dados e  manter sua privacidade  online
- Utilizar ferramentas que ajudem a navegar de forma  mais segura e anônima.
- Configurar corretamente dispositivos e contas para  minimizar a exposição

##### Dores:

- Sensação de vulnerabilidade com a quantidade de dados expostos online.
- Dificuldade em entender configurações de  privacidade e segurança digital.
- Medo de que suas informações sejam  utilizadas sem consentimento por empresas  ou hackers.

#### Persona 3

**Nome:** Amadeu Silvério
**Idade:** 78 anos
**Hobby:** Cuidar da sua fazenda
**Trabalho:** Aposentado
**Personalidade:** Trabalhador, teimoso, hospitaleiro e bem-humorado
**Sonhos:**
> Ver sua terra bem cuidada
> Reunir sua família na roça

##### Objetos e Lugares

Possui um celular apenas para poder se comunicar com a sua família que mora mais longe, usando-o pouco e deixando mais que outros o informem de alguma notícia importante acontecendo, não sabe como utilizar bem dispositivos tecnológicos.

##### Objetivos Chave

O objetivo de Amadeu seria aprender a utilizar melhor seu celular para que ele não passe por dificuldades na hora de conversar com sua família e nem acabe sendo vítima de algum golpe por falta de informação.

##### Como devemos tratá-la?

Ele deve ser tratado de maneira calma, explicando lentamente e de um jeito claro e informativo, evitando possíveis dúvidas e confusões sobre como as coisas funcionam ou como ele deve agir para se proteger melhor.

#### Mapa de Empatia Persona 3

##### Ganhos:

- Ter mais autonomia para usar o celular sem precisar de ajuda constante.
- Conseguir conversar com a família sem dificuldades e com mais confiança.
- Se sentir mais seguro ao usar o celular, evitando cair em golpes.

##### Tarefas do Cliente:

- Aprender a usar as funções básicas do celular para se comunicar com a família.
- Entender como identificar golpes comuns em mensagens e ligações.
- Configurar o celular para maior segurança e evitar fraudes.

##### Dores:

- Medo de não conseguir usar o celular corretamente e ficar isolado da família.
- Dificuldade em diferenciar mensagens  verdadeiras de golpes.
- Preocupação em clicar em algo errado e  comprometer sua segurança ou perder  dinheiro.

# Product Design

Nesse momento, vamos transformar os insights e validações obtidos em soluções tangíveis e utilizáveis. Essa fase envolve a definição de uma proposta de valor, detalhando a prioridade de cada ideia e a consequente criação de wireframes, mockups e protótipos de alta fidelidade, que detalham a interface e a experiência do usuário.

## Histórias de Usuários

Com base na análise das personas foram identificadas as seguintes histórias de usuários:

| EU COMO...`PERSONA`   | QUERO/PRECISO ...`FUNCIONALIDADE`          | PARA ...`MOTIVO/VALOR`                |
| --------------------- | ------------------------------------------ | --------------------------------------|
| Analfabeto Digital    | Aprender a utilizar a internet             | Me comunicar com meus familiares      |
| Vítima de Golpe       | Aprender a identificar tentativas de golpes| Evitar que eu caia em mais golpes     |
| Pessoa que valoriza privacidade na internet | Descobrir estratégias para aumentar minha privacidade | Evitar a exposição dos meus dados pessoais |
| Analfabeto Digital    | Aprender como deixar  minhas contas seguras| Evitar que outros possam acessá-las sem a minha vontade |
| Alguém que não acompanha inovações tecnológicas | Aprender sobre as novas tecnologias presentes na internet| Me manter atualizado sobre possíveis ameaças à minha segurança devido a tecnologias desconhecidas|
| Alguém preocupado com a segurança dos meus familiares | Me informar sobre os possíveis perigos à segurança na internet | Ajudar os membros da minha família a serem mais seguros na internet| 


## Proposta de Valor

### Persona 1
![alt text](./images/image.png)

### Perosna 2

![alt text](./images/image-1.png)

### Persona 3

![alt text](./images/image-2.png)

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto.

### Requisitos Funcionais

| ID     | Descrição do Requisito                                   | Prioridade |
| ------ | ---------------------------------------------------------- | ---------- |
| RF-001 | Apresentação de dicas e tutoriais que apresentem mais sobre a segurança digital | ALTA |
| RF-002 | Configurações de privacidade em navegadores | MÉDIA |
| RF-003 | Verificação de segurança de senhas | BAIXA |
| RF-004 | O site deve disponibilizar uma área com exemplos reais de golpes, mostrando como identificá-los | MÉDIA |
| RF-005 | Ferramenta de pesquisa | BAIXA | 
| RF-006 | Página que disponibiliza informações sobre golpes | ALTA |
| RF-007 | Página que mostre ferramentas recomendadas para segurança na internet | ALTA |
| RF-008 | Central de Denúncia que ensina para pessoas o que fazer caso elas caiam em golpes | ALTA |
| RF-009 | Página sobre regulamentações de privacidade | MÉDIA |
| RF-010 | O site deve permitir o compartilhamento de informações via Whatsapp ou E-mail | BAIXA |

### Requisitos não Funcionais

| ID      | Descrição do Requisito                                                              | Prioridade |
| ------- | ------------------------------------------------------------------------------------- | ---------- |
| RNF-001 | O site deve ter um bom desempenho e tempo de resposta | MÉDIA |
| RNF-002 | O site deve estar disponível 24/7          | ALTA |

## Projeto de Interface

Artefatos relacionados com a interface e a interacão do usuário na proposta de solução.

### Wireframes

Estes são os protótipos de telas do sistema.

##### Página de Ferramentas Recomendadas

Página com categorias como VPNs, gerenciadores de senha, navegadores seguros, etc., mostrando recomendações e descrições sobre cada ferramenta, com o fim de ajudar o usuário a ter mais segurança e proteção ao descobrir esses recursos.

![alt text](./images/image-3.png)

##### Página Cadastro de Ferramentas Recomendadas

Página onde é possível cadastrar, editar ou deletar as ferramentas recomendadas no site.

![alt text](./images/image-4.png)

##### Página de Central de Denúncias

Orienta o usuário sobre como agir em caso de golpe e oferece um formulário para registrar relatos.

![alt text](./images/image-5.png)

##### Página de Dicas de Segurança

Página que exibe dicas divididas em categorias (Golpes, Privacidade, Segurança) com descrição e detalhes de ações que o usuário pode seguir para assegurar uma experiência segura navegando na internet.

![alt text](./images/image-6.png)

##### Página de Cadastro de Dicas de Segurança

Página onde é possível cadastrar, editar ou deletar as dicas de segurança que vão ser ou estão sendo exibidas no site.

![alt text](./images/image-7.png)

### User Flow

#### Fluxo de Navegação do Usuário

1. **Página Inicial**
   - Visualiza resumo do site e suas funcionalidades principais
   - Acesso ao menu de navegação

2. **Menu de Navegação**
   - **Dados de Ataques**
   - **Central de Denúncias**
   - **Dicas de Segurança**
   - **Ferramentas Recomendadas**
   - **Sobre**

3. **Página Dados de Ataques**
   - Visualiza resumo dos ataques
   - Consulta gráficos, mapas e tabelas
   - Retorna ao menu ou acessa outras páginas

4. **Página Central de Denúncias**
   - Visualiza instruções de como denunciar
   - Preenche e envia relato anônimo (formulário)
   - Acessa links úteis

5. **Página Dicas de Segurança**
   - Visualiza lista de dicas
   - Filtra por categorias (Golpes, Segurança, Privacidade)
   - Pode ler detalhes de cada dica

6. **Página Ferramentas Recomendadas**
   - Visualiza as categorias de ferramentas
   - Acessa a lista de ferramentas dentro de cada categoria
   - Visualiza detalhes da ferramenta com descrição, link e recomendações

7. **Página Sobre**
   - Visualiza informações sobre o projeto.

#### Caminhos Possíveis
- O usuário pode navegar livremente entre qualquer página através do menu superior ou do rodapé
- Sempre há a possibilidade de voltar para a Página Inicial ou acessar outra funcionalidade sem precisar usar o botão voltar do navegador

#### Representação Visual

![alt text](./images/userflow.png)

# Metodologia

O desenvolvimento deste projeto foi dividido em duas etapas principais: pesquisa e desenvolvimento da aplicação.

Durante a etapa de pesquisa, foram aplicadas técnicas como entrevista qualitativa, matriz CSD, mapa de stakeholders e user flow para compreender melhor o problema, o público-alvo e as necessidades dos usuários.


## Ferramentas

Relação de ferramentas empregadas pelo grupo durante o projeto.

| Ambiente                    | Plataforma | Link de acesso                                     |
| --------------------------- | ---------- | -------------------------------------------------- |
| Processo de Design Thinking | Miro       | https://miro.com/app/board/uXjVIOlpKek=/        |
| Repositório de código     | GitHub     | https://github.com/ICEI-PUC-Minas-PPLCC-TI/atividade-01-privacidade-e-seguranca-digital    |
| Hospedagem do site          | JSON server     | localhost (Não está hospedado na internet) |
|                             |            |                                                    |
## Gerenciamento do Projeto

Foi feito no discord, com canais específicos para cada pessoa, onde haviam tanto instruções sobre o que cada um ia fazer quanto notas que as próprias pessoas colocavam como lembretes.
# Solução Implementada

Esta seção apresenta todos os detalhes da solução criada no projeto.

## Vídeo do Projeto

Vídeo do Projeto:
 https://youtu.be/z9QwHzcJdao

## Funcionalidades

Esta seção apresenta as funcionalidades da solução.Info

##### Funcionalidade 1 - Página de Dados de Ataques

Exibe dados sobre ataques cibernéticos em forma de gráficos e tabelas.

* **Estrutura de dados:** Mais abaixo
* **Instruções de acesso:**
  * Abra o site na página inicial e acesse o menu dropdown de Páginas
  * Clique na opção Dados de Ataques
* **Tela da funcionalidade**:

![alt text](./images/dadosAtaques.png)

##### Funcionalidade 2 - Página de Central de Denúncias

Exibe instruções sobre oque fazer caso o usuário se encontre vítima de um golpe digital.

* **Estrutura de dados:** Mais abaixo
* **Instruções de acesso:**
  * Abra o site na página inicial e acesse o menu dropdown de Páginas
  * Clique na opção Central de Denúncias
* **Tela da funcionalidade**:

![alt text](./images/centralDenuncias.png)

##### Funcionalidade 3 - Página de Dicas de Segurança

Exibe diferentes dicas de segurança para uma auxiliar o usuário a navegar na internet de maneira mais segura.

* **Estrutura de dados:** Mais abaixo
* **Instruções de acesso:**
  * Abra o site na página inicial e acesse o menu dropdown de Páginas
  * Clique na opção Dicas de Segurança
* **Tela da funcionalidade**:

![alt text](./images/dicas.png)

##### Funcionalidade 4 - Página de Ferramentas Recomendadas

Exibe diferentes ferramentas recomendadas para uma navegação mais segura na internet.

* **Estrutura de dados:** Mais abaixo
* **Instruções de acesso:**
  * Abra o site na página inicial e acesse o menu dropdown de Páginas
  * Clique na opção Ferramentas Recomendadas
* **Tela da funcionalidade**:

![alt text](./images/ferRec.png)


##### Funcionalidade 5 - Página de Cadastro de Dicas

Permite a inclusão, leitura, alteração e exclusão de Dicas de Segurança para o sistema

* **Estrutura de dados:** Mais abaixo
* **Instruções de acesso:**
  * Abra o site na página inicial e clique na engrenagem
  * Digite a senha para entrar no modo Admin
  * No modo Admin, clique no menu dropdown de Páginas
  * Clique na opção Cadastro de Dicas
* **Tela da funcionalidade**:

![alt text](./images/cadDicas.png)

##### Funcionalidade 6 - Página de Cadastro de Ferramentas Recomendadas

Permite a inclusão, leitura, alteração e exclusão de Ferramentas Recomendadas para o sistema

* **Estrutura de dados:** Mais abaixo
* **Instruções de acesso:**
  * Abra o site na página inicial e clique na engrenagem
  * Digite a senha para entrar no modo Admin
  * No modo Admin, clique no menu dropdown de Páginas
  * Clique na opção Cadastro de Ferramentas
* **Tela da funcionalidade**:

![alt text](./images/cadFerRec.png)

## Estruturas de Dados

Descrição das estruturas de dados utilizadas na solução com exemplos no formato JSON.Info

##### Estrutura de Dados - Dicas de Segurança

Registro das dicas de segurança utilizados nas páginas de Dicas de Segurança(Cadastro e Exibição)

```json
{
  "dicas": [
    {
      "id": "11",
      "titulo": "Cuidado com Phishing",
      "descricao": "Nunca clique em links suspeitos recebidos por e-mail ou mensagem. Verifique sempre o endereço do remetente.",
      "categoria": "Golpes"
    },
  ]
}  
  
```

##### Estrutura de Dados - Ferramentas Recomendadas

Registro de ferramentas recomendadas utilizadas nas páginas de Ferramentas Recomendadas (Cadastro e Exibição)

```json
  {
    "ferramentas": [
    {
      "id": "1",
      "nome": "Mozilla Firefox",
      "descricao": "O Mozilla Firefox é um navegador de código aberto renomado por seu foco em privacidade, extensibilidade e personalização.",
      "recomendacao": "Recomendado para quem prioriza privacidade e deseja personalização.",
      "categoria": "Navegador",
      "link": "https://www.mozilla.org/pt-BR/firefox/new/"
    },
    ]
  }
```

##### Estrutura de Dados - Central de Denúncia

Exibição das intruções e de alguns sites que possam ajudar o usuário

```json
  {
    "central_denuncias": {
    "titulo": "Central de Denúncias",
    "descricao": "Orientações de como denunciar golpes e links úteis para relato",
    "como_denunciar": {
      "titulo": "Como denunciar golpes",
      "passos": [
        "Reúna todas as informações e provas do golpe",
        "Procure a delegacia mais próxima para fazer um boletim de ocorrência",
        "Registre a denúncia no site da Polícia Civil do seu estado, se disponível",
        "Recorra ao Procon se houver prejuízo financeiro"
      ]
    },
    "links_uteis": [
      {
        "nome": "gov.br",
        "url": "https://www.gov.br/"
      },
      {
        "nome": "SaferNet",
        "url": "https://www.safernet.org.br/"
      },
      {
        "nome": "Procon",
        "url": "https://www.procon.sp.gov.br/"
      }
    ],
    "relato_anonimo": {
      "titulo": "Relatos anônimos",
      "descricao": "Envie abaixo seu relato anônimo",
      "campo_texto": true,
      "botao": {
        "texto": "Enviar",
        "acao": "enviarRelatoAnonimo"
      }
    }
  },
  }
```

## Módulos e APIs

Esta seção apresenta os módulos e APIs utilizados na solução

**Scripts:**

* jQuery - [http://www.jquery.com/](http://www.jquery.com/)
* Bootstrap 4 - [http://getbootstrap.com/](http://getbootstrap.com/)

# Referências

As referências utilizadas no trabalho foram:

* https://www.gov.br/pt-br/temas/seguranca-na-internet
* https://new.safernet.org.br/#
* https://cartilha.cert.br
* https://www.gov.br/anpd/pt-br
* https://blog.mozilla.org/privacy
* https://www.kaspersky.com/blog
* https://privacyinternational.org/
