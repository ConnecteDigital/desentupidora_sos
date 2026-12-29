// Bairros de Ponta Grossa. Para adicionar um bairro, inclua um registro nesta lista.
// Cada bairro tem texto próprio. Só citar ruas e referências que existam de fato.
import type { BairroDados } from '../bairros';

export const pontaGrossa: BairroDados[] = [
  // ---------------- REGIÃO CENTRAL ----------------
  {
    nome: 'Centro',
    em: 'no Centro',
    regiao: 'Região Central',
    h1: 'Desentupidora no Centro de Ponta Grossa, 24 horas',
    vizinhos: ['Órfãs', 'Estrela', 'Olarias', 'Nova Rússia', 'Ronda'],
    referencias: ['Avenida Doutor Vicente Machado', 'Rua Balduíno Taques', 'Calçadão da Rua Coronel Cláudio', 'Praça Barão do Rio Branco'],
    imovel: 'Edifícios residenciais e comerciais de várias épocas, galerias, lojas de rua e sobrados antigos adaptados para comércio.',
    problema:
      'Nos prédios mais antigos, a mesma prumada recebe o esgoto de todos os andares e ainda o das lojas do térreo. A crosta de gordura e sabão reduz o diâmetro do tubo e, quando a base fecha, a água sobe pelos ralos e pias dos primeiros pavimentos.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'O Centro de Ponta Grossa ocupa a parte alta da cidade, em torno da Avenida Doutor Vicente Machado, da Rua Balduíno Taques e do calçadão da Rua Coronel Cláudio. É onde ficam os edifícios mais antigos, as galerias e boa parte do comércio de rua. Nesses imóveis, lojas, consultórios e apartamentos dividem as mesmas tubulações verticais, e um entupimento em um ponto acaba aparecendo em outro.',
    faq: [
      {
        q: 'A água do vizinho de cima está voltando pelo ralo do meu banheiro. O problema é no meu apartamento?',
        a: 'Quase nunca. Quando a água de outro andar aparece no seu ralo, a obstrução está na coluna do prédio, abaixo do seu pavimento. O serviço precisa ser feito na prumada, com acesso combinado com o condomínio.',
      },
      {
        q: 'Loja no térreo de prédio antigo pode ter o banheiro ligado à coluna dos apartamentos?',
        a: 'Pode, e é comum nos edifícios do Centro. Por isso o vaso da loja costuma ser o primeiro a transbordar quando a base da coluna entope.',
      },
      {
        q: 'Vocês atendem no calçadão e nas galerias fora do horário comercial?',
        a: 'Sim. O atendimento no Centro é 24 horas, todos os dias, inclusive domingos e feriados, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Órfãs',
    em: 'nas Órfãs',
    regiao: 'Região Central',
    h1: 'Desentupimento nas Órfãs a qualquer hora do dia',
    vizinhos: ['Centro', 'Jardim Carvalho', 'Nova Rússia', 'Vila Liane', 'Boa Vista'],
    referencias: ['Avenida Anita Garibaldi', 'Rua Francisco Ribas', 'Rua Princesa Isabel'],
    imovel: 'Casas de alvenaria e de madeira de várias décadas, sobrados e prédios residenciais baixos, com comércio nas avenidas.',
    problema:
      'Em casas reformadas mais de uma vez, a tubulação junta trechos de materiais e diâmetros diferentes. Cada emenda cria um degrau por dentro do cano, onde cabelo, fiapo e gordura ficam presos e vão fechando a passagem.',
    servico: 'desentupimento-de-cano',
    abertura:
      'As Órfãs ficam logo ao norte do Centro, cortadas pela Avenida Anita Garibaldi e pela Rua Francisco Ribas. O bairro mistura casas antigas, sobrados e prédios pequenos, muitos deles ampliados ao longo do tempo sem que o encanamento original fosse trocado. É nesse encanamento remendado que a maior parte dos entupimentos começa.',
    faq: [
      {
        q: 'Minha casa foi ampliada e o banheiro novo escoa mal desde a obra. Por quê?',
        a: 'É provável que o ramal novo tenha sido ligado a um cano antigo mais estreito ou com pouca queda. Além de desentupir, vale verificar onde está a emenda, porque é ali que o resíduo se acumula.',
      },
      {
        q: 'Cano de ferro antigo pode ser desentupido sem quebrar a parede?',
        a: 'Na maioria dos casos, sim. A desobstrução é feita por dentro do tubo, a partir do ralo, da pia ou de uma caixa de inspeção.',
      },
      {
        q: 'Atendem perto da Avenida Anita Garibaldi de madrugada?',
        a: 'Sim. Atendemos todo o bairro das Órfãs 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Estrela',
    em: 'na Estrela',
    regiao: 'Região Central',
    h1: 'Desentupidora na Estrela: prédios, casas e comércio',
    vizinhos: ['Centro', 'Jardim América', 'Oficinas', 'Ronda', 'Olarias'],
    referencias: ['Rua Doutor Paula Xavier', 'Rua Nilo Peçanha', 'Rua Padre Nóbrega', 'Rua Joaquim de Paula Xavier'],
    imovel: 'Edifícios residenciais de vários andares e casas amplas, com clínicas, escritórios e restaurantes nas ruas principais.',
    problema:
      'Em prédios altos, a coluna de gordura atende uma cozinha por andar durante décadas. A gordura esfria no caminho, gruda na parede do tubo e estreita a passagem até que a pia dos andares baixos começa a borbulhar e devolver água.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'A Estrela, que muita gente chama de Vila Estrela, é vizinha do Centro e concentra edifícios residenciais ao longo de ruas como a Doutor Paula Xavier, a Nilo Peçanha e a Padre Nóbrega. Com tantos apartamentos empilhados sobre as mesmas prumadas, os problemas de escoamento no bairro costumam envolver mais de uma unidade ao mesmo tempo.',
    faq: [
      {
        q: 'A pia da cozinha borbulha quando o vizinho usa a dele. O que isso indica?',
        a: 'Indica que a coluna de gordura está com a passagem reduzida. O ar não consegue circular e sai pela pia mais próxima. É o aviso que antecede o retorno de água.',
      },
      {
        q: 'De quanto em quanto tempo a coluna de gordura de um prédio precisa de limpeza?',
        a: 'Depende do número de apartamentos e do uso das cozinhas. O sinal para agir é a pia dos andares baixos escoando devagar ou com cheiro, mesmo com o sifão limpo.',
      },
      {
        q: 'Atendem condomínios da Estrela em fim de semana?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, para apartamentos, áreas comuns, casas e comércio.',
      },
    ],
  },
  {
    nome: 'Jardim América',
    em: 'no Jardim América',
    regiao: 'Região Central',
    h1: 'Jardim América: desentupidora 24 horas em Ponta Grossa',
    vizinhos: ['Estrela', 'Centro', 'Olarias', 'Oficinas'],
    referencias: ['Rua Amazonas', 'Rua Said Ajuz'],
    imovel: 'Casas grandes em terrenos amplos, com jardim, área de lazer e calhas extensas, além de condomínios residenciais.',
    problema:
      'Telhados grandes e quintais arborizados mandam folhas para calhas, condutores e ralos externos. Quando o condutor enterrado entope, a água de chuva transborda pela calha, escorre pela parede e empoça junto à casa.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'O Jardim América fica na região da Estrela, em ruas como a Amazonas e a Said Ajuz, e é formado principalmente por residências amplas e condomínios. São imóveis com muita área de telhado, jardins e pisos externos, o que significa uma rede de água de chuva comprida, que precisa estar livre antes das pancadas de verão.',
    faq: [
      {
        q: 'A calha transborda mesmo depois de limpa. Onde está o entupimento?',
        a: 'Se a calha está limpa e a água não desce, a obstrução está no condutor vertical ou no trecho enterrado que leva a água até a rua. Esse trecho só é alcançado com equipamento.',
      },
      {
        q: 'Raiz de árvore do jardim pode fechar a tubulação de chuva?',
        a: 'Pode. As raízes entram pelas juntas em busca de umidade e formam uma trama dentro do tubo, que segura folhas e terra.',
      },
      {
        q: 'Vocês atendem casas em condomínio fechado no Jardim América?',
        a: 'Sim. Basta liberar a entrada na portaria. O atendimento é 24 horas e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Olarias',
    em: 'em Olarias',
    regiao: 'Região Central',
    h1: 'Desentupidora em Olarias, com atendimento 24h',
    vizinhos: ['Centro', 'Uvaranas', 'Oficinas', 'Estrela', 'Jardim América'],
    referencias: ['Rua Ermelino de Leão', 'Parque de Olarias', 'Shopping Palladium', 'Rua Theodoro Kluppel'],
    imovel: 'Casas, prédios residenciais recentes e comércio de alimentação, com restaurantes e lanchonetes perto do shopping e do parque.',
    problema:
      'Cozinhas comerciais produzem gordura em volume muito maior que o de uma casa. Se a caixa de gordura não é esvaziada no intervalo certo, a camada sólida alcança o tubo de saída e a pia para de escoar em pleno funcionamento.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'Olarias fica entre o Centro e Uvaranas e ganhou movimento com o Shopping Palladium, na Rua Ermelino de Leão, e com o Parque de Olarias. Em volta deles há restaurantes, lanchonetes e prédios novos convivendo com casas antigas. Para os estabelecimentos de alimentação, a caixa de gordura é o ponto que exige mais atenção.',
    faq: [
      {
        q: 'A caixa de gordura do meu restaurante enche em poucas semanas. É normal?',
        a: 'Em cozinha com fritura e chapa, é. O intervalo entre limpezas deve ser definido pelo volume de preparo, e não pelo calendário de uma residência.',
      },
      {
        q: 'Dá para fazer a limpeza da caixa de gordura sem interromper o atendimento ao público?',
        a: 'Sim. Como o atendimento é 24 horas, o serviço pode ser feito antes da abertura ou depois do fechamento.',
      },
      {
        q: 'Atendem casas e prédios perto do Parque de Olarias?',
        a: 'Sim, atendemos todo o bairro de Olarias, em imóveis residenciais e comerciais, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Ronda',
    em: 'na Ronda',
    regiao: 'Região Central',
    h1: 'Desentupimento de pia, ralo e esgoto na Ronda',
    vizinhos: ['Centro', 'Estrela', 'Contorno', 'Nova Rússia', 'Santa Paula'],
    referencias: ['Avenida Visconde de Taunay', 'Rua Marquês do Paraná', 'Rua Barão do Amazonas'],
    imovel: 'Casas térreas e sobrados em lotes de bom tamanho, com edículas nos fundos e comércio ao longo da avenida.',
    problema:
      'Na cozinha de casa, o óleo da fritura e a gordura da louça descem mornos e endurecem no primeiro trecho frio do cano. Com os restos de comida, formam uma pasta que fecha o sifão e o ramal da pia.',
    servico: 'desentupimento-de-pia',
    abertura:
      'A Ronda se estende a oeste do Centro, acompanhando a Avenida Visconde de Taunay, com ruas residenciais como a Marquês do Paraná e a Barão do Amazonas. É um bairro de casas, muitas com cozinha nos fundos e ramal de pia comprido até a caixa de gordura. Quanto mais longo esse caminho, mais chance a gordura tem de esfriar e grudar antes de chegar à caixa.',
    faq: [
      {
        q: 'Jogar água quente resolve a pia entupida por gordura?',
        a: 'Só empurra o problema. A gordura amolece, anda alguns metros e endurece de novo mais adiante, onde é mais difícil de alcançar. A solução é remover o material de dentro do cano.',
      },
      {
        q: 'Limpei o sifão e a pia continua lenta. O que falta?',
        a: 'O entupimento está depois do sifão, no ramal embutido ou na caixa de gordura. É preciso desobstruir esse trecho com equipamento adequado.',
      },
      {
        q: 'Vocês atendem a Ronda à noite?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Vila Liane',
    em: 'na Vila Liane',
    regiao: 'Região Central',
    h1: 'Desentupidora na Vila Liane, bairro das Órfãs',
    vizinhos: ['Órfãs', 'Jardim Carvalho', 'Centro', 'Vila Vilela'],
    referencias: ['Rua Henrique Clock', 'Rua Casemiro Popinigis', 'Rua Marquês de Maricá'],
    imovel: 'Casas térreas e sobrados em ruas inclinadas, alguns com mais de uma moradia no mesmo terreno.',
    problema:
      'Em terreno inclinado, o esgoto das casas de cima passa por caixas de inspeção até a rede da rua. Se uma caixa enche de resíduo ou a tampa cede e deixa entrar terra, o ramal trava e o esgoto aparece no ralo do imóvel mais baixo.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'A Vila Liane pertence ao bairro das Órfãs e fica na região das ruas Henrique Clock, Casemiro Popinigis e Marquês de Maricá. As ruas acompanham o desnível do terreno, e muitas casas foram construídas em patamares. Nessa situação, o caminho do esgoto até a rua tem curvas e caixas que precisam estar desobstruídas para tudo funcionar.',
    faq: [
      {
        q: 'O esgoto volta só no banheiro de baixo da casa. O de cima funciona. Por quê?',
        a: 'Porque o ponto mais baixo é sempre o primeiro a receber o retorno. A obstrução está entre esse banheiro e a rua, e o que é usado em cima acaba saindo embaixo.',
      },
      {
        q: 'Como sei se o entupimento é no meu ramal ou na rede da rua?',
        a: 'Abrindo a última caixa de inspeção do terreno. Se ela está cheia, o bloqueio fica dali para a frente. Se está vazia, o problema está dentro do imóvel.',
      },
      {
        q: 'Atendem a Vila Liane aos domingos?',
        a: 'Sim. Atendemos a Vila Liane e todo o bairro das Órfãs 24 horas, inclusive domingos e feriados.',
      },
    ],
  },

  // ---------------- REGIÃO LESTE ----------------
  {
    nome: 'Uvaranas',
    em: 'em Uvaranas',
    regiao: 'Região Leste',
    h1: 'Desentupidora em Uvaranas: chegamos em 20 minutos',
    vizinhos: ['Olarias', 'Neves', 'Centro', 'Vila Coronel Cláudio', 'Jardim Paraíso'],
    referencias: ['Avenida General Carlos Cavalcanti', 'Campus da UEPG em Uvaranas', 'Avenida Bispo Dom Geraldo Pellanda', 'Terminal de Uvaranas'],
    imovel: 'Casas, sobrados divididos em quitinetes, repúblicas de estudantes e prédios pequenos, com comércio forte na avenida principal.',
    problema:
      'Em repúblicas e quitinetes, uma única pia de cozinha atende várias pessoas, e o descarte de óleo, arroz e borra de café pelo ralo é frequente. O ramal, dimensionado para uma família, fecha em pouco tempo.',
    servico: 'desentupimento-de-pia',
    abertura:
      'Uvaranas é o maior bairro de Ponta Grossa e tem como eixo a Avenida General Carlos Cavalcanti, que leva ao campus da Universidade Estadual de Ponta Grossa. A presença da universidade enche a região de repúblicas, quitinetes e casas divididas entre estudantes. São imóveis com muita gente usando a mesma cozinha e o mesmo banheiro, o que acelera qualquer entupimento.',
    faq: [
      {
        q: 'A pia da república entope todo mês. O que estamos fazendo de errado?',
        a: 'O mais comum é o descarte de óleo de fritura, restos de arroz e macarrão e borra de café pelo ralo. Esse material incha, gruda na gordura e fecha o ramal. Ralinho na cuba e óleo guardado em garrafa resolvem boa parte do problema.',
      },
      {
        q: 'Casa dividida em quitinetes precisa de mais de uma caixa de gordura?',
        a: 'Precisa de caixa com tamanho compatível com o número de cozinhas. Quando várias pias despejam em uma caixa pequena, ela satura rápido e a gordura segue para o esgoto.',
      },
      {
        q: 'Atendem perto do campus da UEPG durante a madrugada?',
        a: 'Sim. O atendimento em Uvaranas é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Neves',
    em: 'no Neves',
    regiao: 'Região Leste',
    h1: 'Desentupidora 24 horas no bairro Neves',
    vizinhos: ['Uvaranas', 'Jardim Carvalho', 'Rio Verde', 'Vila 31 de Março', 'Jardim Gianna'],
    referencias: ['Rua Dom Bosco', 'Rua Raul de Mesquita', 'Rua Professora Balbina Branco'],
    imovel: 'Loteamentos residenciais de casas térreas, conjuntos habitacionais e condomínios horizontais mais recentes.',
    problema:
      'Em loteamentos e condomínios, as casas se ligam a ramais coletivos longos. Areia de obra, gordura e resíduos de várias moradias assentam no fundo do tubo e reduzem a vazão de toda a fileira de casas.',
    servico: 'hidrojateamento',
    abertura:
      'O Neves fica na parte nordeste da cidade, ao lado de Uvaranas, e cresceu com loteamentos, núcleos habitacionais e condomínios de casas. Ruas como a Dom Bosco, a Raul de Mesquita e a Professora Balbina Branco fazem parte da área mais antiga do bairro. Nos conjuntos e condomínios, a rede interna atende muitas casas de uma vez e pede limpeza em toda a extensão.',
    faq: [
      {
        q: 'Quando o hidrojateamento é mais indicado que o desentupimento comum?',
        a: 'Quando o tubo é longo e o problema é sedimento ou gordura aderida em todo o percurso. O jato de água em alta pressão lava a parede interna, em vez de só abrir um furo na obstrução.',
      },
      {
        q: 'Várias casas do condomínio estão com o ralo lento ao mesmo tempo. O que é?',
        a: 'É sinal de que o ramal coletivo está com a vazão reduzida. Desentupir casa por casa não resolve, porque o gargalo está na rede comum.',
      },
      {
        q: 'Vocês atendem condomínios de casas no Neves?',
        a: 'Sim. Atendemos casas, condomínios e comércio em todo o bairro, 24 horas por dia.',
      },
    ],
  },
  {
    nome: 'Vila Coronel Cláudio',
    em: 'na Vila Coronel Cláudio',
    regiao: 'Região Leste',
    h1: 'Vila Coronel Cláudio: desentupimento 24h em Uvaranas',
    vizinhos: ['Uvaranas', 'Olarias', 'Neves', 'Jardim Paraíso'],
    referencias: ['Rua Olavo Bilac', 'Rua Teixeira de Macedo', 'Rua Joaquim Nabuco'],
    imovel: 'Casas de madeira e de alvenaria em lotes estreitos, com cozinha nos fundos e puxados construídos aos poucos.',
    problema:
      'Em casas antigas, o cano da pia costuma ser fino e ter pouca inclinação. No frio, a gordura da louça solidifica logo depois do sifão e vai somando camadas até a água parar de descer.',
    servico: 'desentupimento-de-pia',
    abertura:
      'A Vila Coronel Cláudio faz parte de Uvaranas, na área das ruas Olavo Bilac, Teixeira de Macedo e Joaquim Nabuco. É uma vila residencial de casas simples, várias delas de madeira, com a cozinha voltada para o quintal. O encanamento desses imóveis é enxuto e sente rápido o acúmulo de gordura, principalmente nos meses frios.',
    faq: [
      {
        q: 'Por que a pia entope mais no inverno?',
        a: 'Porque a gordura endurece mais rápido em cano frio. O que no calor escorreria até a caixa de gordura fica parado nos primeiros metros do ramal.',
      },
      {
        q: 'Casa de madeira tem encanamento diferente?',
        a: 'O princípio é o mesmo, mas muitos trechos passam por baixo do assoalho ou por fora da parede, expostos ao frio. Isso favorece a solidificação da gordura e pede cuidado no acesso.',
      },
      {
        q: 'Atendem a Vila Coronel Cláudio em feriado?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Jardim Paraíso',
    em: 'no Jardim Paraíso',
    regiao: 'Região Leste',
    h1: 'Desentupidora no Jardim Paraíso, em Uvaranas',
    vizinhos: ['Uvaranas', 'Vila Coronel Cláudio', 'Cará-Cará', 'Neves'],
    referencias: ['Avenida João Pedro da Silva', 'Avenida João Martins Ribas'],
    imovel: 'Casas térreas com quintal, área de serviço externa e garagem coberta.',
    problema:
      'O ralo da área de serviço recebe fiapos da máquina de lavar, sabão em pó mal dissolvido e terra do quintal. Essa mistura vira uma massa dentro da caixa sifonada e do ramal, e a água da máquina passa a voltar pelo ralo.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'O Jardim Paraíso fica em Uvaranas, na região da Avenida João Pedro da Silva e da Avenida João Martins Ribas. É um loteamento de casas com quintal, onde a lavanderia quase sempre fica do lado de fora. O ralo dessa área trabalha mais do que qualquer outro da casa e costuma ser o primeiro a dar sinal de entupimento.',
    faq: [
      {
        q: 'A água da máquina de lavar sobe pelo ralo e alaga a área de serviço. O que fazer?',
        a: 'Pare de usar a máquina e chame o desentupimento. A descarga da máquina joga muita água de uma vez, e um ramal parcialmente fechado por fiapos e sabão não dá conta.',
      },
      {
        q: 'Sabão em pó entope cano?',
        a: 'Em excesso, sim. O sabão que não dissolve se junta à gordura e aos fiapos e forma uma crosta dura na parede do tubo.',
      },
      {
        q: 'Vocês atendem o Jardim Paraíso à noite?',
        a: 'Sim. Atendemos 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Rio Verde',
    em: 'no Rio Verde',
    regiao: 'Região Leste',
    h1: 'Desentupimento no Núcleo Rio Verde, 24 horas',
    vizinhos: ['Neves', 'Uvaranas', 'Jardim Gianna', 'Vila 31 de Março'],
    referencias: ['Rua Rio Verde', 'Rua Rio Iapó'],
    imovel: 'Casas de núcleo habitacional, térreas, muitas ampliadas com garagem coberta e cômodos nos fundos.',
    problema:
      'Com a ampliação das casas, quintais viram piso cimentado e a água de chuva passa a depender de poucos ralos e de tubos estreitos. Folhas e terra fecham esses pontos e a água empoça ou entra pela porta dos fundos.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'O Núcleo Rio Verde fica no bairro Neves, com ruas que levam nomes de rios, como a Rio Verde e a Rio Iapó. As casas do conjunto foram sendo ampliadas pelos moradores, e a área de terra que absorvia a chuva diminuiu. Hoje, a drenagem dos lotes depende de ralos e condutores que precisam estar limpos quando chegam os temporais.',
    faq: [
      {
        q: 'Depois que cimentei o quintal, a água de chuva passou a empoçar. Tem solução?',
        a: 'Tem. É preciso verificar se os ralos e o tubo que leva a água até a rua estão livres. Se estiverem obstruídos por terra e folhas, a desobstrução devolve a vazão.',
      },
      {
        q: 'Posso ligar o ralo do quintal no esgoto da casa?',
        a: 'Não é o correto. Água de chuva e esgoto devem correr em redes separadas. Misturar as duas sobrecarrega o esgoto nos temporais e pode provocar retorno dentro de casa.',
      },
      {
        q: 'Atendem o Rio Verde durante temporal?',
        a: 'Sim. O atendimento é 24 horas, inclusive domingos e feriados, com chuva ou sem.',
      },
    ],
  },
  {
    nome: 'Vila 31 de Março',
    em: 'na Vila 31 de Março',
    regiao: 'Região Leste',
    h1: 'Desentupidora na Vila 31 de Março: atendimento dia e noite',
    vizinhos: ['Neves', 'Rio Verde', 'Uvaranas', 'Lagoa Dourada'],
    referencias: ['Rua Sargento Carlos Argemiro Camargo', 'Colégio Estadual 31 de Março'],
    imovel: 'Casas de conjunto habitacional com caixa de gordura pequena, instalada no quintal ou na calçada lateral.',
    problema:
      'A caixa de gordura original dessas casas tem pouca capacidade. Se passa muito tempo sem limpeza, a gordura endurece, ocupa todo o volume e sai junto com a água para o ramal de esgoto, onde causa entupimentos maiores.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'A Vila 31 de Março, também chamada de Núcleo 31 de Março, fica no bairro Neves, onde estão a Rua Sargento Carlos Argemiro Camargo e o Colégio Estadual 31 de Março. É um conjunto de casas com instalações padronizadas, e a caixa de gordura de cada lote é pequena. Manter essa caixa limpa evita a maior parte dos problemas de pia e de esgoto.',
    faq: [
      {
        q: 'Como sei que a caixa de gordura está cheia?',
        a: 'A pia da cozinha escoa devagar, aparece mau cheiro perto da caixa e, ao abrir a tampa, a camada de gordura está sólida e próxima da borda.',
      },
      {
        q: 'Posso limpar a caixa de gordura só tirando a camada de cima?',
        a: 'Isso alivia por pouco tempo. O fundo acumula resíduo sólido, e os tubos de entrada e de saída também ficam revestidos. A limpeza completa inclui a caixa inteira e a desobstrução das ligações.',
      },
      {
        q: 'Vocês atendem a Vila 31 de Março em feriado?',
        a: 'Sim. Atendemos 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Jardim Gianna',
    em: 'no Jardim Gianna',
    regiao: 'Região Leste',
    h1: 'Jardim Gianna: desentupimento e hidrojateamento 24 horas',
    vizinhos: ['Neves', 'Rio Verde', 'Jardim Carvalho', 'Lagoa Dourada'],
    referencias: ['Rua João Adamowicz', 'Rua Rosemari Silva Belotto'],
    imovel: 'Loteamento recente, com casas novas, sobrados geminados e condomínios horizontais.',
    problema:
      'Em imóveis novos, sobras de obra ficam dentro da tubulação: massa, areia, pedaços de argamassa e de cerâmica. O material assenta nas curvas, segura papel e gordura e provoca entupimentos repetidos nos primeiros anos de uso.',
    servico: 'hidrojateamento',
    abertura:
      'O Jardim Gianna é um loteamento do bairro Neves, na região das ruas João Adamowicz e Rosemari Silva Belotto, com casas recentes e condomínios. Encanamento novo não significa cano limpo: o entulho fino que sobra da construção costuma ficar na rede e só aparece quando o imóvel passa a ser usado todos os dias.',
    faq: [
      {
        q: 'Minha casa é nova e o vaso já entupiu duas vezes. Como pode?',
        a: 'É um caso típico de resíduo de obra dentro do ramal. Enquanto a argamassa ou a areia não forem removidas, o papel continua enroscando no mesmo ponto.',
      },
      {
        q: 'O hidrojateamento danifica tubo de PVC novo?',
        a: 'Não, quando feito com a pressão e o bico corretos para o diâmetro do tubo. Ele lava a rede por dentro e leva o sedimento até a caixa de inspeção.',
      },
      {
        q: 'Atendem condomínios do Jardim Gianna aos sábados e domingos?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, para casas e áreas comuns de condomínios.',
      },
    ],
  },
  {
    nome: 'Lagoa Dourada',
    em: 'no Lagoa Dourada',
    regiao: 'Região Leste',
    h1: 'Desentupidora no Jardim Lagoa Dourada, Ponta Grossa',
    vizinhos: ['Neves', 'Vila 31 de Março', 'Jardim Gianna', 'Uvaranas'],
    referencias: ['Rua Amaury Coelho de Arruda Moura', 'Escola Municipal General Aldo Bonde'],
    imovel: 'Casas térreas de loteamento residencial, com telhado de duas águas, calhas e quintal nos fundos.',
    problema:
      'Calhas e condutores juntam folhas, poeira e ninhos ao longo do ano. Na primeira chuva forte, tudo desce de uma vez e trava na curva do pé do condutor. A água transborda pelo beiral e encharca a parede.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'O Jardim Lagoa Dourada é um loteamento residencial do bairro Neves, onde ficam a Rua Amaury Coelho de Arruda Moura e a Escola Municipal General Aldo Bonde. Predominam casas térreas com calha e quintal. Nas chuvas de verão, é a tubulação de água pluvial desses imóveis que mais sofre, por ficar meses recebendo sujeira sem que ninguém perceba.',
    faq: [
      {
        q: 'A água escorre pela parede quando chove forte. É problema de telhado?',
        a: 'Muitas vezes é de calha ou de condutor entupido. A água não encontra saída, transborda e escorre pela parede, o que parece infiltração de telhado.',
      },
      {
        q: 'Qual a melhor época para desobstruir calhas e condutores?',
        a: 'Antes do período de chuvas fortes e depois do outono, quando as árvores soltam mais folhas. Se a água já está transbordando, o serviço deve ser feito de imediato.',
      },
      {
        q: 'Vocês atendem o Lagoa Dourada à noite?',
        a: 'Sim. Atendemos 24 horas, inclusive domingos e feriados.',
      },
    ],
  },

  // ---------------- REGIÃO SUL ----------------
  {
    nome: 'Oficinas',
    em: 'em Oficinas',
    regiao: 'Região Sul',
    h1: 'Desentupidora em Oficinas, 24 horas por dia',
    vizinhos: ['Estrela', 'Olarias', 'Colônia Dona Luíza', 'Vila Cipa', 'Vila Pina'],
    referencias: ['Avenida Visconde de Mauá', 'Estádio Germano Krüger', 'Terminal de Oficinas', 'Rua Doutor Leopoldo Guimarães da Cunha'],
    imovel: 'Casas antigas de madeira e de alvenaria, sobrados com comércio no térreo e prédios residenciais mais novos perto da avenida.',
    problema:
      'Nas casas mais antigas, o ramal de esgoto até a rua ainda pode ser de manilha de barro. As juntas se deslocam com o tempo, deixam entrar terra e raízes e criam pontos onde o papel fica preso até fechar o tubo.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'Oficinas é um dos bairros mais tradicionais de Ponta Grossa, de origem ligada à ferrovia, e tem a Avenida Visconde de Mauá como via principal. Perto dela ficam o Estádio Germano Krüger e o terminal de ônibus. Muitas casas do bairro têm décadas de uso e mantêm o ramal de esgoto original, que é onde os entupimentos mais sérios acontecem.',
    faq: [
      {
        q: 'O esgoto da minha casa antiga entope sempre no mesmo lugar. Por quê?',
        a: 'Provavelmente há uma junta deslocada, uma raiz ou um trecho afundado nesse ponto. O desentupimento libera a passagem, e a localização do defeito ajuda a decidir se o trecho precisa de reparo.',
      },
      {
        q: 'Manilha de barro pode ser desentupida com máquina?',
        a: 'Pode, com cuidado na escolha da ferramenta. O equipamento rotativo corta raízes e remove o material preso sem forçar as juntas.',
      },
      {
        q: 'Atendem perto do Estádio Germano Krüger em dia de jogo?',
        a: 'Sim. O atendimento em Oficinas é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Colônia Dona Luíza',
    em: 'na Colônia Dona Luíza',
    regiao: 'Região Sul',
    h1: 'Colônia Dona Luíza: desentupidora 24h perto de você',
    vizinhos: ['Oficinas', 'Cará-Cará', 'Ouro Verde', 'Vila Borato', 'Vila DER'],
    referencias: ['Avenida Visconde de Mauá', 'Avenida União Pan-americana', 'Rua Júlia da Costa'],
    imovel: 'Casas térreas com quintal, sobrados e pequenos comércios de bairro, em ruas com bastante desnível.',
    problema:
      'O ralo do banheiro junta cabelo, restos de sabonete e creme. Esse material forma um tampão dentro da caixa sifonada, a água do banho passa a empoçar no box e o mau cheiro sobe pelo ralo.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'A Colônia Dona Luíza fica na zona sul, depois de Oficinas, no trecho final da Avenida Visconde de Mauá e ao longo da Avenida União Pan-americana. É um bairro grande e residencial, com várias vilas e núcleos. Nas casas de família, os chamados do dia a dia envolvem o ralo do banheiro e o da área de serviço, que recebem resíduo todos os dias.',
    faq: [
      {
        q: 'O box alaga durante o banho e depois a água some devagar. É entupimento?',
        a: 'É. A caixa sifonada ou o ramal estão parcialmente obstruídos por cabelo e sabão. Sem a remoção desse material, o escoamento piora a cada semana.',
      },
      {
        q: 'Produto químico de supermercado resolve ralo entupido?',
        a: 'Raramente resolve e pode atacar o tubo e as conexões. Em obstrução formada por cabelo e sabão, a remoção mecânica é mais segura e duradoura.',
      },
      {
        q: 'Vocês atendem toda a Colônia Dona Luíza?',
        a: 'Sim, incluindo as vilas e os núcleos do bairro. O atendimento é 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Cará-Cará',
    em: 'no Cará-Cará',
    regiao: 'Região Sul',
    h1: 'Desentupidora no Cará-Cará para casas, empresas e indústrias',
    vizinhos: ['Colônia Dona Luíza', 'Uvaranas', 'Oficinas', 'Jardim Paraíso'],
    referencias: ['Distrito Industrial Ciro Martins', 'Avenida Presidente Kennedy', 'Avenida Siqueira Campos'],
    imovel: 'Galpões, indústrias, transportadoras e refeitórios de empresas, ao lado de vilas residenciais de casas térreas.',
    problema:
      'Em galpões e pátios, as redes de esgoto e de drenagem são extensas e recebem areia, óleo, lama de lavagem e gordura de refeitório. O sedimento se espalha por dezenas de metros de tubo e não sai com desentupimento pontual.',
    servico: 'hidrojateamento',
    abertura:
      'O Cará-Cará abriga o Distrito Industrial de Ponta Grossa, perto da Avenida Presidente Kennedy, e reúne fábricas, armazéns e transportadoras, além de bairros residenciais ao redor da Avenida Siqueira Campos. Em instalações desse porte, a tubulação é larga e comprida, e a manutenção precisa limpar a rede inteira para não parar a operação.',
    faq: [
      {
        q: 'Vocês fazem hidrojateamento em rede de galpão e de pátio de empresa?',
        a: 'Sim. O hidrojateamento é o método indicado para redes longas, canaletas, caixas de passagem e tubulações de refeitório com gordura acumulada.',
      },
      {
        q: 'A canaleta do pátio transborda quando lavamos os caminhões. O que acontece?',
        a: 'Areia e lama assentam no fundo da canaleta e do tubo de saída e reduzem a seção livre. A limpeza com jato de alta pressão remove o sedimento e devolve a vazão.',
      },
      {
        q: 'Atendem o Distrito Industrial fora do horário de expediente?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, para que o serviço seja feito sem interromper a produção.',
      },
    ],
  },
  {
    nome: 'Vila Cipa',
    em: 'na Vila Cipa',
    regiao: 'Região Sul',
    h1: 'Desentupimento de cano e esgoto na Vila Cipa',
    vizinhos: ['Oficinas', 'Vila Pina', 'Colônia Dona Luíza', 'Olarias'],
    referencias: ['Rua Porto Amazonas', 'Rua Rio Branco do Sul', 'Rua Rio Azul'],
    imovel: 'Casas térreas antigas e sobrados simples, com tubulação embutida em paredes e contrapisos já reformados.',
    problema:
      'Em instalação antiga, o cano de esgoto do banheiro e da cozinha perde a inclinação quando o contrapiso cede. Forma-se uma barriga onde a água fica parada, o resíduo decanta e a passagem diminui até fechar.',
    servico: 'desentupimento-de-cano',
    abertura:
      'A Vila Cipa fica no bairro Oficinas, na região das ruas Porto Amazonas, Rio Branco do Sul e Rio Azul. É uma vila residencial antiga, de casas que passaram por reformas de piso e de banheiro ao longo dos anos. Quando o encanamento embutido não acompanha essas mudanças, surgem trechos sem queda que entopem com facilidade.',
    faq: [
      {
        q: 'O que é barriga no cano e por que ela causa entupimento?',
        a: 'É um trecho que afundou e ficou mais baixo que o restante. A água empoça ali, a sujeira assenta e, com o tempo, o tubo fecha. O desentupimento libera a passagem, e o ponto deve ser acompanhado.',
      },
      {
        q: 'Dá para saber onde o cano está entupido sem quebrar o piso?',
        a: 'Sim. Pelo comprimento do cabo que entra até encontrar a obstrução, é possível estimar a distância e o cômodo onde ela está.',
      },
      {
        q: 'Vocês atendem a Vila Cipa de madrugada?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Vila Pina',
    em: 'na Vila Pina',
    regiao: 'Região Sul',
    h1: 'Desentupidora 24h na Vila Pina, em Oficinas',
    vizinhos: ['Oficinas', 'Vila Cipa', 'Colônia Dona Luíza', 'Cará-Cará'],
    referencias: ['Rua Campo Largo', 'Rua Arapoti', 'Rua Jandaia do Sul'],
    imovel: 'Casas de família com cozinha ampla, churrasqueira e pia externa na área dos fundos.',
    problema:
      'A pia da churrasqueira recebe gordura de carne, carvão e restos de comida, quase sempre sem passar por caixa de gordura. No frio, esse material endurece no cano enterrado do quintal e a pia para de escoar.',
    servico: 'desentupimento-de-pia',
    abertura:
      'A Vila Pina pertence ao bairro Oficinas e fica na área das ruas Campo Largo, Arapoti e Jandaia do Sul. As casas têm quintal aproveitado com churrasqueira e uma segunda pia do lado de fora. Essa pia externa, usada nos fins de semana e ligada a um cano que passa pelo terreno frio, é um ponto frequente de entupimento.',
    faq: [
      {
        q: 'A pia da churrasqueira precisa de caixa de gordura?',
        a: 'Precisa. Ela recebe mais gordura que a pia da cozinha. Sem caixa, a gordura vai direto para o ramal e endurece no primeiro trecho enterrado.',
      },
      {
        q: 'A pia de fora ficou parada a semana toda e agora não escoa. Por quê?',
        a: 'A gordura do último uso esfriou e solidificou dentro do cano. Como não houve fluxo de água durante a semana, nada empurrou o material adiante.',
      },
      {
        q: 'Atendem a Vila Pina no domingo, durante o almoço?',
        a: 'Sim. Atendemos 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Ouro Verde',
    em: 'no Ouro Verde',
    regiao: 'Região Sul',
    h1: 'Ouro Verde: desentupidora que atende 24 horas',
    vizinhos: ['Colônia Dona Luíza', 'Vila Borato', 'Vila DER', 'Cará-Cará'],
    referencias: ['Avenida Ouro Verde', 'Rua Furiel', 'Rua Iratauá'],
    imovel: 'Casas térreas de loteamento popular, com um banheiro para toda a família e ramal de esgoto único.',
    problema:
      'Quando há um só banheiro, o vaso sanitário trabalha o dia inteiro. Papel em excesso, lenço umedecido e absorvente não se desfazem na água, enroscam na curva do vaso ou no ramal e fazem a água subir até a borda.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'O Ouro Verde fica na Colônia Dona Luíza, em torno da Avenida Ouro Verde e de ruas como a Furiel e a Iratauá. As casas são térreas e, em boa parte, têm um único banheiro. Vaso entupido, nesse caso, deixa a família inteira sem alternativa, e o atendimento rápido faz diferença.',
    faq: [
      {
        q: 'Lenço umedecido pode ser jogado no vaso?',
        a: 'Não. Mesmo os que dizem ser descartáveis no vaso não se desmancham como o papel higiênico. Eles se acumulam no ramal e formam um bloqueio resistente.',
      },
      {
        q: 'O vaso enche até a borda e esvazia devagar. Posso continuar dando descarga?',
        a: 'Não. Cada descarga aumenta o risco de transbordar. O entupimento é parcial e precisa ser removido antes de virar bloqueio total.',
      },
      {
        q: 'Vocês atendem o Ouro Verde à noite?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Vila Borato',
    em: 'na Vila Borato',
    regiao: 'Região Sul',
    h1: 'Desentupidora na Vila Borato, Colônia Dona Luíza',
    vizinhos: ['Colônia Dona Luíza', 'Ouro Verde', 'Vila DER', 'Oficinas'],
    referencias: ['Rua Cardeal', 'Rua Condor'],
    imovel: 'Casas térreas com quintal de terra ou de piso, garagem aberta e animais de estimação no pátio.',
    problema:
      'O ralo do quintal recebe terra, folhas e pelos de animais a cada lavagem do piso. Sem grelha adequada, tudo entra na caixa de areia e no tubo, que perde vazão e deixa a água parada no pátio.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'A Vila Borato fica na Colônia Dona Luíza, na região das ruas Cardeal e Condor. É uma vila de casas com quintal, onde lavar o pátio e a garagem faz parte da rotina. O ralo externo acaba recebendo tudo o que a água carrega, e é comum ele parar de escoar justo depois de uma boa lavagem.',
    faq: [
      {
        q: 'Lavei o quintal e a água ficou empoçada no ralo. O que houve?',
        a: 'A terra e os pelos levados pela água encheram a caixa do ralo ou o tubo de saída. É preciso retirar o sedimento e desobstruir o trecho até a rua.',
      },
      {
        q: 'Pelo de cachorro entope ralo?',
        a: 'Entope. O pelo se embaraça, segura terra e sabão e forma um tampão compacto dentro da caixa sifonada.',
      },
      {
        q: 'Atendem a Vila Borato em feriado?',
        a: 'Sim. Atendemos 24 horas, todos os dias, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Vila DER',
    em: 'na Vila DER',
    regiao: 'Região Sul',
    h1: 'Desentupimento de esgoto na Vila DER, dia e noite',
    vizinhos: ['Colônia Dona Luíza', 'Vila Borato', 'Ouro Verde', 'Cará-Cará'],
    referencias: ['Rua Doutor Nilton Luiz de Castro', 'Escola Municipal Padre José Bugatti'],
    imovel: 'Casas térreas em lotes compridos, muitas com uma segunda moradia construída nos fundos.',
    problema:
      'Duas casas no mesmo lote costumam usar um só ramal de esgoto até a rua. O volume dobra, o tubo continua o mesmo, e qualquer resíduo maior trava a passagem. O retorno aparece primeiro na casa da frente.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'A Vila DER fica na Colônia Dona Luíza, onde estão a Rua Doutor Nilton Luiz de Castro e a Escola Municipal Padre José Bugatti. Os lotes são compridos e várias famílias construíram uma casa nos fundos para parentes. Com isso, o ramal de esgoto original passou a servir mais gente do que foi previsto.',
    faq: [
      {
        q: 'A casa dos fundos usa o banheiro e o esgoto aparece no ralo da casa da frente. Por quê?',
        a: 'As duas casas dividem o mesmo ramal e ele está obstruído perto da rua. O esgoto que desce dos fundos não passa e sai pelo ralo mais próximo do bloqueio.',
      },
      {
        q: 'Vale a pena abrir uma caixa de inspeção entre as duas casas?',
        a: 'Vale. A caixa facilita o acesso ao ramal e permite desentupir sem levar equipamento por dentro dos cômodos.',
      },
      {
        q: 'Vocês atendem a Vila DER de madrugada?',
        a: 'Sim. O atendimento é 24 horas, e chegamos em 20 minutos.',
      },
    ],
  },

  // ---------------- REGIÃO OESTE ----------------
  {
    nome: 'Nova Rússia',
    em: 'na Nova Rússia',
    regiao: 'Região Oeste',
    h1: 'Desentupidora na Nova Rússia, comércio e residências',
    vizinhos: ['Centro', 'Órfãs', 'Boa Vista', 'Ronda', 'Chapada'],
    referencias: ['Avenida Dom Pedro II', 'Avenida Ernesto Vilela', 'Terminal da Nova Rússia'],
    imovel: 'Lojas, padarias, lanchonetes e restaurantes nas avenidas, com casas e sobrados antigos nas ruas internas.',
    problema:
      'Padarias e lanchonetes trabalham com manteiga, óleo e massa o dia todo. A caixa de gordura enche depressa e, quando transborda, a gordura segue pelo ramal e fecha também o esgoto do banheiro do estabelecimento.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'A Nova Rússia é um dos bairros comerciais mais movimentados fora do Centro, com lojas e serviços ao longo das avenidas Dom Pedro II e Ernesto Vilela e um terminal de ônibus próprio. Atrás das avenidas, o bairro é residencial e antigo. Para o comércio de alimentação, a rotina de limpeza da caixa de gordura é o que mantém a cozinha funcionando.',
    faq: [
      {
        q: 'Padaria precisa limpar a caixa de gordura com que frequência?',
        a: 'Com frequência maior que a de uma casa, definida pelo volume de produção. O ideal é limpar antes que a camada de gordura alcance o tubo de saída.',
      },
      {
        q: 'O banheiro da loja entupiu junto com a pia da cozinha. Tem relação?',
        a: 'Tem. Quando a caixa de gordura transborda, a gordura entra no ramal de esgoto, que é o mesmo do banheiro, e fecha a passagem dos dois.',
      },
      {
        q: 'Atendem na Avenida Dom Pedro II antes de o comércio abrir?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Contorno',
    em: 'no Contorno',
    regiao: 'Região Oeste',
    h1: 'Desentupidora no Contorno com atendimento imediato',
    vizinhos: ['Ronda', 'Santa Paula', 'Santa Terezinha', 'Chapada', 'Nova Rússia'],
    referencias: ['Avenida Visconde de Taunay', 'Avenida Presidente Kennedy', 'Rua Nicolau Kluppel Neto'],
    imovel: 'Casas de conjuntos e loteamentos, sobrados geminados e prédios residenciais de poucos andares.',
    problema:
      'Em sobrados e prédios baixos, o vaso do andar de cima deságua em um tubo de queda com curva fechada no térreo. É nessa curva que papel e objetos ficam presos, e o vaso de baixo passa a encher quando o de cima é usado.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'O Contorno é um dos bairros mais populosos de Ponta Grossa. Fica a oeste, no trecho final da Avenida Visconde de Taunay e junto à Avenida Presidente Kennedy, e reúne núcleos como a Santa Paula e a Santa Terezinha. A ocupação é quase toda residencial, com casas de conjunto, sobrados e blocos de apartamentos, onde vaso entupido é a urgência mais comum.',
    faq: [
      {
        q: 'O vaso do térreo enche quando alguém dá descarga no andar de cima. O que é?',
        a: 'A obstrução está depois do ponto em que os dois vasos se encontram, normalmente na curva do pé do tubo de queda ou no ramal até a rua.',
      },
      {
        q: 'Desentupidor de borracha resolve vaso entupido?',
        a: 'Resolve quando o bloqueio é leve e está no próprio vaso. Se a água sobe de novo na descarga seguinte, o entupimento está no ramal e precisa de equipamento.',
      },
      {
        q: 'Vocês atendem todo o Contorno?',
        a: 'Sim, incluindo os núcleos e conjuntos do bairro. O atendimento é 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Santa Paula',
    em: 'na Santa Paula',
    regiao: 'Região Oeste',
    h1: 'Santa Paula: desentupidora 24 horas no Contorno',
    vizinhos: ['Contorno', 'Santa Terezinha', 'Ronda', 'Chapada', 'Sabará'],
    referencias: ['Rua Castanheira', 'Rua Nicolau Kluppel Neto', 'UPA Santa Paula'],
    imovel: 'Casas de núcleo habitacional ampliadas pelos moradores, blocos de apartamentos e residenciais novos.',
    problema:
      'Nas casas ampliadas, é comum o banheiro novo ser ligado ao ramal antigo com tubo de diâmetro menor ou com muitas curvas. O vaso até funciona no começo, mas o papel passa a enroscar nas curvas e o entupimento se repete.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'A Santa Paula é um dos núcleos mais conhecidos do bairro Contorno, com a Rua Castanheira, a Rua Nicolau Kluppel Neto e a UPA Santa Paula como referências. Começou como conjunto de casas e hoje tem também prédios e residenciais novos. Nas casas que ganharam um segundo banheiro, a ligação improvisada do vaso é a origem de muitos entupimentos.',
    faq: [
      {
        q: 'O vaso do banheiro novo entope e o do banheiro antigo não. Qual a diferença?',
        a: 'A diferença está na ligação. O banheiro novo provavelmente tem tubo mais estreito, curvas fechadas ou pouca queda até o ramal principal.',
      },
      {
        q: 'Qual o diâmetro certo do cano de esgoto do vaso?',
        a: 'O padrão é 100 milímetros. Tubo menor que isso não deve receber vaso sanitário, porque entope com uso normal.',
      },
      {
        q: 'Atendem prédios e casas perto da UPA Santa Paula?',
        a: 'Sim. Atendemos toda a Santa Paula 24 horas, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Santa Terezinha',
    em: 'na Santa Terezinha',
    regiao: 'Região Oeste',
    h1: 'Desentupidora no Núcleo Santa Terezinha, Ponta Grossa',
    vizinhos: ['Contorno', 'Santa Paula', 'Ronda', 'Chapada'],
    referencias: ['Avenida Lineu Martins Ribas', 'Escola Municipal Professor Osni Vilaça Mongruel'],
    imovel: 'Casas de núcleo habitacional com cozinha pequena e caixa de gordura individual junto à parede externa.',
    problema:
      'A caixa de gordura fica encostada na parede e quase sempre coberta por piso ou por móveis da área de serviço. Fora da vista, passa anos sem limpeza, e a gordura endurecida fecha a saída e faz a pia voltar.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'O Núcleo Santa Terezinha fica no bairro Contorno e tem como referências a Avenida Lineu Martins Ribas e a Escola Municipal Professor Osni Vilaça Mongruel. As casas seguem o padrão dos conjuntos habitacionais, com instalações compactas. Em muitas delas, a caixa de gordura acabou escondida por reformas e só é lembrada quando a pia da cozinha para.',
    faq: [
      {
        q: 'Não sei onde fica a caixa de gordura da minha casa. Como achar?',
        a: 'Ela costuma ficar do lado de fora, perto da parede da cozinha, a poucos passos da pia. Se foi coberta por piso, é possível localizá-la seguindo o cano a partir da pia.',
      },
      {
        q: 'Caixa de gordura coberta por piso precisa ser aberta?',
        a: 'Precisa. Sem acesso, não há como retirar a gordura sólida, e o entupimento da pia volta em pouco tempo.',
      },
      {
        q: 'Vocês atendem a Santa Terezinha aos domingos?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, inclusive feriados.',
      },
    ],
  },
  {
    nome: 'Chapada',
    em: 'na Chapada',
    regiao: 'Região Oeste',
    h1: 'Desentupidora 24 horas na Chapada',
    vizinhos: ['Nova Rússia', 'Contorno', 'Sabará', 'Santa Luzia', 'Piriquitos'],
    referencias: ['Avenida Souza Naves', 'Avenida Presidente Kennedy', 'Avenida Frederico Constante Degraf'],
    imovel: 'Casas em loteamentos de várias épocas, oficinas, postos e comércio de beira de avenida, além de hotéis.',
    problema:
      'Nos imóveis ao longo das avenidas, o ramal de esgoto percorre um caminho longo até a rede. Com pouca queda e muito uso, o tubo acumula papel e gordura em vários pontos, e o esgoto volta pelos ralos do térreo.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'A Chapada fica na parte noroeste de Ponta Grossa, cortada pela Avenida Souza Naves, com acesso também pela Avenida Presidente Kennedy. Ao longo das avenidas há postos, oficinas, hotéis e comércio. Nas ruas internas, loteamentos residenciais e núcleos como o Sabará e a Santa Luzia. É um bairro extenso, com ramais de esgoto compridos tanto no comércio quanto nas casas.',
    faq: [
      {
        q: 'O esgoto volta pelo ralo do banheiro do térreo do meu comércio. É urgente?',
        a: 'É. Retorno de esgoto indica bloqueio total ou quase total do ramal. Continuar usando pias e vasos só aumenta o volume que volta.',
      },
      {
        q: 'Ramal de esgoto comprido entope mais?',
        a: 'Entope, quando a inclinação é pequena. A água perde velocidade, o sólido fica para trás e se acumula ao longo do tubo.',
      },
      {
        q: 'Atendem na Avenida Souza Naves a qualquer hora?',
        a: 'Sim. O atendimento na Chapada é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Sabará',
    em: 'no Sabará',
    regiao: 'Região Oeste',
    h1: 'Desentupimento no Sabará: canos, pias e vasos',
    vizinhos: ['Chapada', 'Santa Luzia', 'Santa Paula', 'Contorno'],
    referencias: ['Avenida Paul Harris', 'Avenida Rotary Club de Ponta Grossa', 'Rua Jacob Biscarra'],
    imovel: 'Casas térreas, sobrados e condomínios residenciais em um loteamento consolidado.',
    problema:
      'Na tubulação do lavatório e do tanque, pasta de dente, sabonete e cabelo formam um revestimento pegajoso. O diâmetro útil do cano diminui aos poucos, até que a água leva muito tempo para sumir da cuba.',
    servico: 'desentupimento-de-cano',
    abertura:
      'O Sabará, ou Jardim Santana do Sabará, fica no bairro Chapada, na região da Avenida Paul Harris, da Avenida Rotary Club de Ponta Grossa e da Rua Jacob Biscarra. É uma área residencial com casas, sobrados e condomínios. Nos banheiros e lavanderias desses imóveis, o entupimento costuma ser lento: o cano vai fechando sem alarde até parar.',
    faq: [
      {
        q: 'O lavatório do banheiro demora muito para esvaziar. É o sifão?',
        a: 'Pode ser o sifão ou o cano embutido logo depois dele. Se a limpeza do sifão não resolver, a obstrução está na parede e precisa ser removida com cabo flexível.',
      },
      {
        q: 'Arame ou cabide desentope cano de lavatório?',
        a: 'Não é recomendado. O arame pode furar o sifão, soltar conexões ou empurrar o tampão para um ponto mais difícil.',
      },
      {
        q: 'Vocês atendem condomínios e casas no Sabará?',
        a: 'Sim. O atendimento é residencial e comercial, 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Santa Luzia',
    em: 'na Santa Luzia',
    regiao: 'Região Oeste',
    h1: 'Desentupidora na Santa Luzia, Chapada, 24h',
    vizinhos: ['Chapada', 'Sabará', 'Piriquitos', 'Cristo Rei'],
    referencias: ['Avenida Congonhas', 'Rua São Mauro', 'Rua Santo Fábio'],
    imovel: 'Casas térreas de núcleo habitacional, com lavanderia coberta nos fundos e piso externo cimentado.',
    problema:
      'O ralo da lavanderia e o do corredor lateral ficam no ponto mais baixo do terreno e recebem a água de lavagem de toda a casa. Areia, sabão e fiapos enchem a caixa sifonada, e a água passa a escoar por cima do piso.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'A Santa Luzia é um núcleo residencial do bairro Chapada, com ruas que têm nomes de santos, como a São Mauro e a Santo Fábio, além da Avenida Congonhas. As casas têm lavanderia nos fundos e corredor lateral cimentado. Os ralos dessas áreas juntam tudo o que escorre do tanque, da máquina e da lavagem do piso.',
    faq: [
      {
        q: 'O ralo do corredor solta mau cheiro mesmo sem estar entupido. O que pode ser?',
        a: 'A caixa sifonada pode estar com lodo acumulado ou sem o fecho de água. A limpeza da caixa e do ramal elimina a matéria em decomposição que causa o cheiro.',
      },
      {
        q: 'Posso tirar a grelha do ralo para a água descer mais rápido?',
        a: 'Não. Sem grelha, entram no tubo objetos e sujeira grossa, e o que era lentidão vira bloqueio.',
      },
      {
        q: 'Atendem a Santa Luzia à noite?',
        a: 'Sim. Atendemos 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Piriquitos',
    em: 'em Piriquitos',
    regiao: 'Região Oeste',
    h1: 'Desentupidora em Piriquitos: esgoto, pia e ralo',
    vizinhos: ['Chapada', 'Cristo Rei', 'Santa Luzia', 'Boa Vista'],
    referencias: ['Avenida Epitácio Pessoa', 'Avenida Noroeste', 'Rua Rio Tibagi'],
    imovel: 'Casas térreas em lotes grandes, chácaras urbanas e vilas afastadas do centro da cidade.',
    problema:
      'Em lotes grandes, a casa fica longe da rua e o ramal de esgoto atravessa o terreno inteiro. Raízes de árvores e de cercas vivas entram pelas juntas, e o tubo afunda nos trechos onde passam veículos.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'Piriquitos fica na parte noroeste de Ponta Grossa, além da Chapada, com vilas em torno da Avenida Epitácio Pessoa, da Avenida Noroeste e de ruas como a Rio Tibagi. Os terrenos são maiores que os da área central, e as casas ficam recuadas. Com isso, o esgoto percorre um trecho longo de quintal até a rua, sujeito a raízes e ao peso de carros.',
    faq: [
      {
        q: 'Tenho árvores no terreno e o esgoto entope todo ano. Tem relação?',
        a: 'Tem. As raízes procuram a umidade do tubo, entram pelas juntas e crescem por dentro. O corte das raízes com equipamento rotativo libera a passagem.',
      },
      {
        q: 'Carro passando por cima do cano de esgoto estraga a tubulação?',
        a: 'Se o tubo está raso e sem proteção, pode amassar ou afundar. O trecho deformado segura resíduo e entope com frequência.',
      },
      {
        q: 'Vocês atendem Piriquitos mesmo sendo mais afastado?',
        a: 'Sim. Atendemos todo o bairro 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Cristo Rei',
    em: 'no Cristo Rei',
    regiao: 'Região Oeste',
    h1: 'Cristo Rei: desentupimento 24 horas em Piriquitos',
    vizinhos: ['Piriquitos', 'Chapada', 'Santa Luzia', 'Sabará'],
    referencias: ['Rua Américo Vespúcio', 'Escola Municipal Professora Idália Góes', 'Avenida Epitácio Pessoa'],
    imovel: 'Casas de núcleo habitacional, térreas, com banheiro único e tanque na área externa.',
    problema:
      'O cano do tanque recebe água com barro de roupa de trabalho, fiapos e sabão em barra. O sedimento assenta no trecho horizontal sob o piso e, com o frio, o sabão endurece e cola tudo na parede do tubo.',
    servico: 'desentupimento-de-cano',
    abertura:
      'O Cristo Rei é um núcleo habitacional do bairro Piriquitos, onde ficam a Rua Américo Vespúcio e a Escola Municipal Professora Idália Góes, perto da Avenida Epitácio Pessoa. As casas têm tanque do lado de fora, ligado a um cano que corre sob o piso do quintal. É um trecho pouco inclinado, que acumula barro e sabão sem dar sinal até a água voltar.',
    faq: [
      {
        q: 'O tanque enche e a água demora a descer. O cano está entupido?',
        a: 'Está parcialmente. Sedimento e sabão reduziram a passagem no trecho horizontal. Se nada for feito, o próximo passo é o bloqueio completo.',
      },
      {
        q: 'Sabão em barra entope mais que sabão líquido?',
        a: 'Sim. O sabão em barra deixa resíduo gorduroso que endurece no frio e segura fiapos e areia dentro do cano.',
      },
      {
        q: 'Atendem o Cristo Rei em fim de semana?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },

  // ---------------- REGIÃO NORTE ----------------
  {
    nome: 'Jardim Carvalho',
    em: 'no Jardim Carvalho',
    regiao: 'Região Norte',
    h1: 'Desentupidora no Jardim Carvalho para prédios e casas',
    vizinhos: ['Órfãs', 'Centro', 'Neves', 'Vila Vilela', 'Tânia Mara'],
    referencias: ['Avenida Monteiro Lobato', 'Avenida Bonifácio Vilela', 'Avenida Rocha Pombo', 'Avenida Antônio Rodrigues Teixeira Júnior'],
    imovel: 'Prédios residenciais de vários andares, condomínios e casas de padrão médio e alto.',
    problema:
      'Nos edifícios, a coluna de esgoto e a de gordura recebem o uso de todos os apartamentos. Quando a base da coluna perde vazão, a água servida dos andares de cima sai pelo ralo da área de serviço ou pela pia do primeiro andar.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'O Jardim Carvalho fica ao norte do Centro e é atravessado por avenidas como a Monteiro Lobato, a Bonifácio Vilela e a Rocha Pombo. Nas últimas décadas, o bairro recebeu muitos edifícios residenciais, ao lado de casas e de vilas mais antigas. Para síndicos e moradores dos andares baixos, o ponto de atenção é a coluna do prédio.',
    faq: [
      {
        q: 'Sai espuma pelo ralo da área de serviço quando os vizinhos lavam roupa. É grave?',
        a: 'É um aviso de que a coluna está com a passagem reduzida. A espuma não consegue descer e procura a saída mais próxima. O passo seguinte costuma ser o retorno de água.',
      },
      {
        q: 'Quem paga o desentupimento da coluna do prédio?',
        a: 'A coluna é parte comum do edifício, e a contratação costuma ser feita pelo condomínio. O ramal interno de cada apartamento é de responsabilidade do morador.',
      },
      {
        q: 'Atendem prédios da Avenida Monteiro Lobato de madrugada?',
        a: 'Sim. O atendimento no Jardim Carvalho é 24 horas, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Vila Vilela',
    em: 'na Vila Vilela',
    regiao: 'Região Norte',
    h1: 'Desentupimento de cano na Vila Vilela, Jardim Carvalho',
    vizinhos: ['Jardim Carvalho', 'Órfãs', 'Vila Liane', 'Tânia Mara'],
    referencias: ['Avenida Rocha Pombo', 'Rua Souza Franco', 'Rua Mello de Moraes'],
    imovel: 'Casas de madeira e de alvenaria de várias idades, algumas com banheiro acrescentado depois da construção.',
    problema:
      'Em casas onde o banheiro foi construído depois, o cano segue por fora da parede ou sob o assoalho, com emendas e curvas a mais. Cada curva segura um pouco de resíduo, e o trecho exposto ao frio favorece a gordura dura.',
    servico: 'desentupimento-de-cano',
    abertura:
      'A Vila Vilela fica no Jardim Carvalho, junto à Avenida Rocha Pombo e a ruas como a Souza Franco e a Mello de Moraes. É uma vila antiga, com casas de madeira ao lado de construções mais novas. Nas mais velhas, o encanamento foi sendo acrescentado conforme a casa crescia, e o traçado cheio de desvios é o que mais dá trabalho.',
    faq: [
      {
        q: 'O cano de esgoto da minha casa passa por baixo do assoalho. Dá para desentupir sem levantar as tábuas?',
        a: 'Na maior parte das vezes, sim. O acesso é feito pelo ralo, pela pia ou por uma caixa externa, e o cabo percorre o tubo por dentro.',
      },
      {
        q: 'Muitas curvas no encanamento aumentam o risco de entupimento?',
        a: 'Aumentam. A água perde força a cada mudança de direção, e o resíduo tende a parar nesses pontos.',
      },
      {
        q: 'Vocês atendem a Vila Vilela à noite e em feriados?',
        a: 'Sim. O atendimento é 24 horas, todos os dias.',
      },
    ],
  },
  {
    nome: 'Tânia Mara',
    em: 'no Tânia Mara',
    regiao: 'Região Norte',
    h1: 'Desentupidora no Jardim Tânia Mara, 24 horas',
    vizinhos: ['Jardim Carvalho', 'Boa Vista', 'Vila Vilela', 'Parque Nossa Senhora das Graças'],
    referencias: ['Rua Antônio Saad', 'Escola Municipal Professora Judith Macedo Silveira'],
    imovel: 'Casas térreas e sobrados de família, com crianças pequenas e banheiro social de uso intenso.',
    problema:
      'Em casa com criança, o vaso recebe o que não devia: brinquedos pequenos, fralda, cotonete, tampa de frasco. O objeto fica atravessado no sifão do vaso, o papel se junta a ele e a água não desce mais.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'O Jardim Tânia Mara fica na parte norte do Jardim Carvalho, na direção da Boa Vista, e tem a Rua Antônio Saad e a Escola Municipal Professora Judith Macedo Silveira como referências. É um loteamento de casas de família. Nesse tipo de moradia, o vaso entupido por objeto caído é uma das situações que mais pedem atendimento rápido.',
    faq: [
      {
        q: 'Meu filho jogou um brinquedo no vaso. Posso dar descarga para ver se passa?',
        a: 'Não. A descarga pode empurrar o objeto para o ramal, onde a retirada é mais trabalhosa. O melhor é não usar o vaso e chamar o desentupimento.',
      },
      {
        q: 'Fralda descartável entope o vaso?',
        a: 'Entope de imediato. O gel absorvente incha em contato com a água e trava o sifão do vaso ou o início do ramal.',
      },
      {
        q: 'Atendem o Tânia Mara aos domingos?',
        a: 'Sim. Atendemos 24 horas, inclusive domingos e feriados, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Boa Vista',
    em: 'na Boa Vista',
    regiao: 'Região Norte',
    h1: 'Desentupidora na Boa Vista, Ponta Grossa: 24h',
    vizinhos: ['Nova Rússia', 'Órfãs', 'Jardim Carvalho', 'Jardim Los Angeles', 'Palmeirinha'],
    referencias: ['Avenida Ernesto Vilela', 'Rua Visconde de Porto Alegre', 'Rua Antônio Saad'],
    imovel: 'Casas térreas e sobrados em ruas com declive acentuado, conjuntos habitacionais e comércio de bairro.',
    problema:
      'Em rua inclinada, a enxurrada desce com força e carrega terra, pedrisco e lixo para dentro de garagens e quintais abaixo do nível da calçada. As canaletas e os ralos desses imóveis entopem logo no começo da chuva.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'A Boa Vista é um bairro grande da zona norte, alcançado pelo trecho final da Avenida Ernesto Vilela e pela Rua Visconde de Porto Alegre. O relevo é de morros e baixadas, com muitas ruas em declive e vilas espalhadas pelas encostas. Nos imóveis que ficam abaixo do nível da rua, a drenagem de chuva precisa estar sempre desobstruída.',
    faq: [
      {
        q: 'Minha garagem fica abaixo da rua e alaga em toda chuva forte. O que verificar?',
        a: 'A canaleta da entrada e o tubo que leva a água até a rede. Se estiverem com terra e pedrisco, a água da enxurrada não tem para onde ir e invade a garagem.',
      },
      {
        q: 'A canaleta está limpa, mas a água não escoa. Por quê?',
        a: 'O entupimento está no tubo de saída da canaleta, que fica enterrado. Ele acumula o sedimento que passou pela grelha e precisa ser desobstruído com equipamento.',
      },
      {
        q: 'Vocês atendem as vilas da Boa Vista durante a chuva?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Jardim Los Angeles',
    em: 'no Jardim Los Angeles',
    regiao: 'Região Norte',
    h1: 'Jardim Los Angeles: desentupidora 24h na Boa Vista',
    vizinhos: ['Boa Vista', 'Palmeirinha', 'Parque Nossa Senhora das Graças', 'Nova Rússia'],
    referencias: ['Rua Alziro Zarur', 'Rua Antônio Sabedotti', 'Rua Comendador Wallace Pina'],
    imovel: 'Casas térreas em lotes de encosta, com muros de arrimo e caixas de inspeção em níveis diferentes.',
    problema:
      'Em lote de encosta, o esgoto desce por degraus, de caixa em caixa. Nas caixas onde a queda é grande, o papel bate no fundo, se acumula e cobre a saída. O ramal acima enche e o esgoto aparece na caixa mais alta.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'O Jardim Los Angeles fica no bairro Boa Vista, na área das ruas Alziro Zarur, Antônio Sabedotti e Comendador Wallace Pina. O terreno é inclinado, e as casas foram assentadas em patamares, com o esgoto correndo por caixas escalonadas. Esse arranjo funciona bem enquanto as caixas estão limpas, e mal quando uma delas acumula resíduo.',
    faq: [
      {
        q: 'Está saindo esgoto pela tampa da caixa de inspeção do quintal. O que fazer?',
        a: 'Suspenda o uso de água na casa e chame o desentupimento. O esgoto saindo pela tampa mostra que o trecho abaixo dessa caixa está bloqueado.',
      },
      {
        q: 'Caixa de inspeção precisa de limpeza periódica?',
        a: 'Precisa de verificação. Em terreno inclinado, vale abrir as caixas de tempos em tempos e conferir se há papel ou gordura acumulados no fundo.',
      },
      {
        q: 'Atendem o Jardim Los Angeles de madrugada?',
        a: 'Sim. Atendemos 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Parque Nossa Senhora das Graças',
    em: 'no Parque Nossa Senhora das Graças',
    regiao: 'Região Norte',
    h1: 'Desentupimento no Parque Nossa Senhora das Graças',
    vizinhos: ['Boa Vista', 'Jardim Los Angeles', 'Tânia Mara', 'Palmeirinha'],
    referencias: ['Rua João Kubinski', 'Capela Nossa Senhora das Graças', 'Rua Jesuíno Antônio de Oliveira'],
    imovel: 'Casas de conjunto habitacional e pequenos sobrados, com um banheiro por moradia.',
    problema:
      'Nas casas de conjunto, a bacia sanitária e o ramal são os originais da entrega. Com o uso, forma-se crosta na saída do vaso e no primeiro metro de tubo. A descarga perde força e o papel deixa de ser levado até o fim.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'O Parque Nossa Senhora das Graças é um conjunto residencial do bairro Boa Vista, próximo à Rua João Kubinski, onde fica a Capela Nossa Senhora das Graças, e à Rua Jesuíno Antônio de Oliveira. As casas têm instalações antigas e de uso contínuo. O sinal mais comum de problema é o vaso que precisa de duas ou três descargas para limpar.',
    faq: [
      {
        q: 'Preciso dar várias descargas para o vaso limpar. É entupimento?',
        a: 'É obstrução parcial. Há crosta ou resíduo reduzindo a saída do vaso ou o ramal, e a água não ganha velocidade suficiente para arrastar o papel.',
      },
      {
        q: 'Trocar o vaso resolve?',
        a: 'Só se o defeito estiver na peça. Quando a obstrução está no ramal, o vaso novo apresenta o mesmo comportamento. Por isso o primeiro passo é desobstruir a tubulação.',
      },
      {
        q: 'Vocês atendem o Parque Nossa Senhora das Graças em feriado?',
        a: 'Sim. O atendimento é 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Palmeirinha',
    em: 'na Palmeirinha',
    regiao: 'Região Norte',
    h1: 'Desentupidora na Vila Palmeirinha: chame a qualquer hora',
    vizinhos: ['Boa Vista', 'Jardim Los Angeles', 'Nova Rússia', 'Órfãs'],
    referencias: ['Rua Sabáudia', 'Rua Jaguapitã', 'Rua Marialva'],
    imovel: 'Casas térreas simples e sobrados pequenos, com cozinha integrada à área de serviço.',
    problema:
      'Quando a pia da cozinha e o tanque dividem o mesmo ramal, a gordura da louça encontra os fiapos e o sabão da lavagem de roupa. A mistura forma um bloco firme no cano, e as duas peças param de escoar juntas.',
    servico: 'desentupimento-de-pia',
    abertura:
      'A Palmeirinha fica no bairro Boa Vista, em ruas com nomes de cidades do Paraná, como a Sabáudia, a Jaguapitã e a Marialva. As casas são compactas, e é comum a pia da cozinha e o tanque ficarem lado a lado, ligados ao mesmo cano. Quando esse cano fecha, a água de uma peça sobe pela outra.',
    faq: [
      {
        q: 'Abro a torneira da pia e a água aparece no tanque. O que significa?',
        a: 'Significa que as duas peças usam o mesmo ramal e que ele está obstruído depois do ponto de encontro. A água procura a saída mais próxima, que é a outra cuba.',
      },
      {
        q: 'Pia e tanque podem usar a mesma caixa de gordura?',
        a: 'A caixa de gordura deve receber só a pia da cozinha. A água do tanque, com sabão e fiapos, atrapalha a separação da gordura e acelera a saturação da caixa.',
      },
      {
        q: 'Atendem a Palmeirinha à noite?',
        a: 'Sim. Atendemos 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
];
