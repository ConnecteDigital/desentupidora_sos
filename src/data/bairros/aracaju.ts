// Bairros de Aracaju. Para adicionar um bairro, inclua um registro nesta lista.
// Cada bairro tem texto próprio. Só citar ruas e referências que existam de fato.
import type { BairroDados } from '../bairros';

export const aracaju: BairroDados[] = [
  // ---------------- ZONA SUL ----------------
  {
    nome: 'Atalaia',
    em: 'em Atalaia',
    regiao: 'Zona Sul',
    h1: 'Desentupidora em Atalaia 24 horas',
    vizinhos: ['Coroa do Meio', 'Farolândia', 'Aeroporto', 'Aruana'],
    referencias: ['Orla de Atalaia', 'Avenida Santos Dumont', 'Passarela do Caranguejo', 'Oceanário de Aracaju'],
    imovel: 'Hotéis, pousadas, flats e prédios residenciais perto da orla, além de bares e restaurantes voltados para a praia.',
    problema:
      'A areia chega nos pés, nas roupas e nas pranchas e desce pelo ralo do chuveiro. No fundo da caixa sifonada ela se junta a cabelo e resíduo de protetor solar, forma um bloco pesado e a água do banho passa a subir no box.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'Atalaia concentra a maior parte da hospedagem de Aracaju, ao longo da Avenida Santos Dumont e da orla. Quem volta da praia leva areia para dentro do banheiro, e é no ralo do box e nas duchas de área comum que o entupimento aparece primeiro, tanto em apartamento de temporada quanto em hotel.',
    faq: [
      {
        q: 'Lavar os pés antes de entrar resolve o problema da areia no ralo?',
        a: 'Ajuda, desde que a ducha externa tenha caixa de areia e ela seja limpa. Sem isso, a areia só muda de lugar e vai parar no ramal que atende o térreo.',
      },
      {
        q: 'O ralo do box borbulha quando dou descarga. O que significa?',
        a: 'Indica que o ramal que recebe o vaso e o ralo está parcialmente fechado. O ar empurrado pela descarga sai pelo ponto mais próximo, que é o ralo.',
      },
      {
        q: 'Atendem hotéis e pousadas da orla durante a madrugada?',
        a: 'Sim. O atendimento em Atalaia é 24 horas, todos os dias, inclusive domingos e feriados, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Coroa do Meio',
    em: 'na Coroa do Meio',
    regiao: 'Zona Sul',
    h1: 'Desentupimento na Coroa do Meio, dia e noite',
    vizinhos: ['Atalaia', 'Jardins', 'Treze de Julho', 'Farolândia'],
    referencias: ['Shopping RioMar Aracaju', 'Avenida Delmiro Gouveia', 'Praia dos Artistas'],
    imovel: 'Casas térreas, sobrados e prédios residenciais em terreno baixo, entre o Rio Sergipe, o mangue e o mar.',
    problema:
      'Com o terreno quase no nível da maré, os ramais têm pouca queda até a rede. A água escoa devagar, a areia e o sabão assentam no fundo do tubo e os ralos do térreo passam a devolver água e mau cheiro.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'A Coroa do Meio fica na ponta onde o Rio Sergipe encontra o mar, vizinha ao mangue e ao Shopping RioMar. É uma área plana e baixa, o que influencia diretamente o escoamento: em casa térrea ou em garagem de prédio, o ralo é o primeiro ponto a mostrar que a tubulação perdeu vazão.',
    faq: [
      {
        q: 'Por que o ralo da área de serviço cheira mal mesmo estando limpo por cima?',
        a: 'O cheiro vem do fecho hídrico seco ou de material parado no ramal. Quando o tubo tem pouca queda, o resíduo não é arrastado e fica em decomposição logo abaixo do ralo.',
      },
      {
        q: 'Ralo que devolve água em dia de chuva está entupido?',
        a: 'Na maioria dos casos há obstrução parcial. Com tempo seco o pouco espaço livre dá conta, mas basta aumentar o volume de água para o tubo não vencer.',
      },
      {
        q: 'Vocês atendem as ruas internas da Coroa do Meio e a região do shopping?',
        a: 'Sim. Atendemos casas, prédios e comércio em todo o bairro, 24 horas por dia.',
      },
    ],
  },
  {
    nome: 'Farolândia',
    em: 'na Farolândia',
    regiao: 'Zona Sul',
    h1: 'Desentupidora 24h na Farolândia',
    vizinhos: ['Atalaia', 'Coroa do Meio', 'Inácio Barbosa', 'São Conrado', 'Aeroporto'],
    referencias: ['Avenida Murilo Dantas', 'Universidade Tiradentes', 'Conjunto Augusto Franco'],
    imovel: 'Casas de conjunto, prédios residenciais, quitinetes de estudantes e muitos restaurantes e lanchonetes no entorno da universidade.',
    problema:
      'Lanchonetes e restaurantes de alto giro produzem gordura em volume que caixas pequenas não seguram. Quando a caixa enche, a gordura passa para o ramal, endurece e a pia da cozinha para no horário de maior movimento.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'A Farolândia reúne o campus da Universidade Tiradentes, o Conjunto Augusto Franco e um comércio de alimentação que acompanha o movimento de estudantes pela Avenida Murilo Dantas. Cozinha comercial funcionando do almoço à noite e casa adaptada para virar restaurante fazem da caixa de gordura o ponto que pede mais atenção no bairro.',
    faq: [
      {
        q: 'De quanto em quanto tempo uma lanchonete precisa limpar a caixa de gordura?',
        a: 'Depende do volume de preparo e do tamanho da caixa. O sinal prático é a camada de gordura chegar perto da saída: a partir daí ela começa a ir para o cano.',
      },
      {
        q: 'Moro em quitinete e a pia entope junto com a do vizinho. É normal?',
        a: 'Acontece quando as cozinhas compartilham o mesmo ramal. O ponto fechado fica depois da junção, por isso limpar só o sifão de uma unidade não resolve.',
      },
      {
        q: 'A desentupidora atende o Conjunto Augusto Franco à noite?',
        a: 'Sim. O atendimento na Farolândia é 24 horas, inclusive domingos e feriados, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Jardins',
    em: 'nos Jardins',
    regiao: 'Zona Sul',
    h1: 'Desentupidora nos Jardins: atendimento 24 horas para prédios e comércio',
    vizinhos: ['Grageru', 'Treze de Julho', 'Coroa do Meio', 'Salgado Filho', 'Inácio Barbosa'],
    referencias: ['Shopping Jardins', 'Parque da Sementeira', 'Avenida Ministro Geraldo Barreto Sobral', 'Avenida Deputado Sílvio Teixeira'],
    imovel: 'Edifícios residenciais altos, com muitos apartamentos ligados às mesmas prumadas, além de clínicas, escritórios e restaurantes.',
    problema:
      'Em prédio alto, cada coluna de cozinha recebe o despejo de dezenas de pias. A gordura adere à parede do tubo ao longo dos anos, reduz a passagem e a água acaba voltando pela pia ou pelo ralo dos primeiros andares.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'Os Jardins são o bairro mais verticalizado de Aracaju, com torres residenciais em torno do Shopping Jardins e do Parque da Sementeira. Nesse tipo de construção, o entupimento que afeta mais gente ao mesmo tempo é o da coluna, que não pertence a um apartamento só e precisa ser tratado pelo condomínio.',
    faq: [
      {
        q: 'A água da pia do vizinho de cima está saindo na minha. De quem é o problema?',
        a: 'Da coluna do prédio. Quando a prumada fecha em algum ponto, o esgoto dos andares superiores procura a primeira saída abaixo, que costuma ser a pia ou o ralo dos andares baixos.',
      },
      {
        q: 'Dá para limpar a coluna sem quebrar parede?',
        a: 'Na maioria dos casos, sim. O acesso é feito pelas inspeções, pelo topo da prumada ou pela saída no térreo, com máquina rotativa ou hidrojateamento.',
      },
      {
        q: 'Vocês atendem síndicos e administradoras nos Jardins fora do horário comercial?',
        a: 'Sim. Atendemos condomínios, apartamentos e lojas do bairro 24 horas, todos os dias.',
      },
    ],
  },
  {
    nome: 'Grageru',
    em: 'no Grageru',
    regiao: 'Zona Sul',
    h1: 'Desentupimento no Grageru a qualquer hora',
    vizinhos: ['Jardins', 'Salgado Filho', 'Luzia', 'Inácio Barbosa'],
    referencias: ['Avenida Adélia Franco', 'Rua Urquiza Leal', 'Rua Américo Curvelo'],
    imovel: 'Prédios residenciais de vários andares lado a lado com casas e pequenos condomínios.',
    problema:
      'Nas prumadas de banheiro, papel em excesso, lenço umedecido e fio dental se prendem nas conexões. A coluna vai fechando aos poucos e o primeiro aviso é o vaso do andar mais baixo demorar para esvaziar.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'O Grageru fica ao lado dos Jardins e acompanhou a mesma verticalização, sem perder as ruas de casas, como a Urquiza Leal. Nos edifícios do bairro, um entupimento raramente fica restrito a uma unidade: a coluna de esgoto atende todos os apartamentos da mesma linha.',
    faq: [
      {
        q: 'Lenço umedecido pode ir no vaso sanitário?',
        a: 'Não. Ele não se desfaz na água como o papel higiênico e se enrosca nas curvas da tubulação, formando uma trama que segura todo o resto.',
      },
      {
        q: 'Só o meu apartamento está com o vaso lento. Pode ser a coluna?',
        a: 'Pode, se você estiver nos andares baixos. Mas, se pia e ralo do banheiro escoam bem, o mais provável é obstrução no ramal do próprio vaso.',
      },
      {
        q: 'Quanto tempo a equipe leva para chegar ao Grageru?',
        a: 'Chegamos em 20 minutos, em qualquer horário, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Treze de Julho',
    em: 'na Treze de Julho',
    regiao: 'Zona Sul',
    h1: 'Desentupidora na Treze de Julho, 24 horas',
    vizinhos: ['São José', 'Salgado Filho', 'Jardins', 'Coroa do Meio'],
    referencias: ['Avenida Beira Mar', 'Calçadão da Praia Formosa', 'Avenida Anísio Azevedo'],
    imovel: 'Edifícios residenciais de frente para o Rio Sergipe, vários com mais de três décadas, e comércio de rua nas avenidas internas.',
    problema:
      'Prédios mais antigos têm colunas que nunca passaram por limpeza completa. A crosta de gordura e sabão toma boa parte do diâmetro do tubo e qualquer resíduo maior fecha o que sobrou.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'A Treze de Julho se estende pela Avenida Beira Mar, com o calçadão à margem do Rio Sergipe e uma fileira de edifícios residenciais. Parte deles foi construída quando o bairro começou a se verticalizar, e a idade das prumadas pesa: a coluna entupida é um problema recorrente em prédio que nunca fez manutenção preventiva.',
    faq: [
      {
        q: 'O prédio é antigo. A coluna precisa ser trocada ou a limpeza basta?',
        a: 'Na maior parte dos casos a limpeza devolve a vazão. A troca só entra em discussão quando há trecho rompido ou deformado, o que a inspeção mostra.',
      },
      {
        q: 'Por que o entupimento sempre volta no mesmo apartamento?',
        a: 'Porque o desentupimento anterior abriu apenas um furo na obstrução. Sem remover a crosta da parede do tubo, o ponto estreito continua lá e volta a fechar.',
      },
      {
        q: 'Atendem edifícios da Avenida Beira Mar de madrugada?',
        a: 'Sim. O atendimento na Treze de Julho é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'São José',
    em: 'no São José',
    regiao: 'Zona Sul',
    h1: 'Desentupimento 24 horas no bairro São José',
    vizinhos: ['Centro', 'Treze de Julho', 'Salgado Filho', 'Suíssa', 'Cirurgia'],
    referencias: ['Avenida Barão de Maruim', 'Praça Tobias Barreto', 'Avenida Augusto Maynard', 'Estádio Lourival Baptista'],
    imovel: 'Casas antigas convertidas em clínicas, consultórios e restaurantes, colégios e prédios residenciais.',
    problema:
      'Casa transformada em restaurante ou clínica mantém a tubulação de uma residência. A caixa de gordura original, pequena, satura rápido com o uso comercial e o excesso segue para o ramal, onde endurece.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'O São José fica entre o Centro e a Treze de Julho e concentra serviços de saúde, escolas e alimentação nas avenidas Barão de Maruim e Augusto Maynard. Boa parte desses negócios funciona em imóveis que nasceram como moradia, e a instalação de esgoto não foi dimensionada para cozinha comercial nem para o fluxo de público.',
    faq: [
      {
        q: 'A caixa de gordura da casa serve para um restaurante?',
        a: 'Quase nunca. A caixa residencial retém a gordura de uma família. Com produção comercial ela enche em poucos dias e deixa de reter.',
      },
      {
        q: 'O mau cheiro na cozinha piora no fim do dia. Tem relação com a caixa?',
        a: 'Tem. Com o calor e o volume acumulado ao longo do expediente, a gordura velha fermenta. Cheiro forte perto da pia ou do ralo é sinal de caixa cheia.',
      },
      {
        q: 'Vocês atendem clínicas e restaurantes do São José antes da abertura?',
        a: 'Sim. Como o atendimento é 24 horas, o serviço pode ser feito de madrugada ou bem cedo, antes de o estabelecimento abrir.',
      },
    ],
  },
  {
    nome: 'Salgado Filho',
    em: 'no Salgado Filho',
    regiao: 'Zona Sul',
    h1: 'Desentupidora no Salgado Filho com atendimento imediato',
    vizinhos: ['São José', 'Treze de Julho', 'Grageru', 'Suíssa', 'Luzia'],
    referencias: ['Avenida Pedro Paes de Azevedo', 'Rua Francisco Portugal', 'Rua José Freire'],
    imovel: 'Prédios residenciais de porte médio, casas amplas e imóveis ocupados por clínicas e escritórios.',
    problema:
      'Em edifícios de porte médio, é comum a coluna da cozinha e a da área de serviço se juntarem antes de chegar ao térreo. Gordura e fiapos de roupa se combinam nesse trecho e a espuma da máquina de lavar sobe pelo ralo dos andares de baixo.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'O Salgado Filho é um bairro residencial entre o São José e o Grageru, com prédios de porte médio, casas e clínicas em ruas como a Francisco Portugal. Nos edifícios, o sintoma que mais denuncia a coluna obstruída é a espuma saindo pelo ralo da área de serviço quando o vizinho de cima usa a máquina.',
    faq: [
      {
        q: 'Sai espuma pelo ralo da área de serviço. O que está acontecendo?',
        a: 'A coluna que recebe as máquinas de lavar está estreitada. A água com sabão desce, encontra resistência e a espuma retorna pelo ralo mais próximo.',
      },
      {
        q: 'Usar menos sabão resolve?',
        a: 'Diminui a espuma, mas não remove o que já está aderido ao tubo. A obstrução continua crescendo com fiapos e gordura.',
      },
      {
        q: 'A Desentupidora SOS atende o Salgado Filho aos domingos?',
        a: 'Sim. Atendemos todos os dias, inclusive domingos e feriados, 24 horas por dia.',
      },
    ],
  },
  {
    nome: 'Luzia',
    em: 'na Luzia',
    regiao: 'Zona Sul',
    h1: 'Desentupidora na Luzia: pia, ralo e esgoto 24 horas',
    vizinhos: ['Grageru', 'Salgado Filho', 'Suíssa', 'Ponto Novo', 'Inácio Barbosa'],
    referencias: ['Avenida Hermes Fontes', 'Avenida Adélia Franco', 'Avenida Gonçalo Rollemberg Leite', 'Estrada da Luzia'],
    imovel: 'Casas de conjunto, sobrados e prédios baixos, com comércio variado nas avenidas.',
    problema:
      'Óleo de fritura e resto de comida descem pela pia todos os dias. Dentro do cano a gordura esfria, gruda na parede e prende borra de café, arroz e casca, até a cuba encher e não baixar.',
    servico: 'desentupimento-de-pia',
    abertura:
      'A Luzia é cortada pelas avenidas Hermes Fontes e Adélia Franco e tem perfil residencial, com casas de conjunto e prédios de poucos andares. Em moradia de uso diário intenso, a cozinha é o cômodo que mais exige da tubulação, e a pia parada é o entupimento típico.',
    faq: [
      {
        q: 'Água fervente desentope pia com gordura?',
        a: 'Só amolece o que está perto do sifão. A gordura derrete, anda um pouco e endurece de novo mais adiante, em um ponto mais difícil de alcançar.',
      },
      {
        q: 'A pia dupla enche dos dois lados. Onde está o entupimento?',
        a: 'Depois da junção das duas cubas, no ramal ou na caixa de gordura. Se fosse no sifão de uma delas, a outra escoaria normalmente.',
      },
      {
        q: 'Vocês atendem na Luzia durante a noite?',
        a: 'Sim. O atendimento é 24 horas e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Inácio Barbosa',
    em: 'no Inácio Barbosa',
    regiao: 'Zona Sul',
    h1: 'Desentupimento no Inácio Barbosa, 24 horas por dia',
    vizinhos: ['Jardins', 'Grageru', 'Luzia', 'São Conrado', 'Farolândia'],
    referencias: ['Avenida Adélia Franco', 'Avenida Cecília Meireles', 'Terminal do D.I.A.'],
    imovel: 'Casas de conjunto habitacional, condomínios residenciais e galpões do distrito industrial.',
    problema:
      'Em terreno plano, a tubulação de água de chuva trabalha com inclinação mínima. Folhas, terra e areia assentam nos trechos horizontais e nas caixas de passagem, e na chuva forte a água fica represada no quintal ou no pátio.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'O Inácio Barbosa junta um conjunto residencial de casas, condomínios mais recentes e a área do distrito industrial, com acesso pela Avenida Adélia Franco. Bairro plano e com grandes áreas cobertas e pavimentadas depende de calhas, canaletas e tubos pluviais desobstruídos para não acumular água no período chuvoso.',
    faq: [
      {
        q: 'Dá para jogar a água da chuva na rede de esgoto da casa?',
        a: 'Não. As redes são separadas. Jogar chuva no esgoto sobrecarrega a tubulação e pode fazer o esgoto voltar pelos ralos de dentro de casa.',
      },
      {
        q: 'Como saber se a caixa de areia do quintal está cheia?',
        a: 'Abrindo a tampa. Se o sedimento estiver na altura da saída do tubo, a caixa já não retém nada e a terra segue para a tubulação.',
      },
      {
        q: 'Atendem galpões e empresas do distrito industrial?',
        a: 'Sim. O atendimento é residencial e comercial, 24 horas, todos os dias.',
      },
    ],
  },
  {
    nome: 'São Conrado',
    em: 'no São Conrado',
    regiao: 'Zona Sul',
    h1: 'Desentupidora no São Conrado: atendimento 24h',
    vizinhos: ['Farolândia', 'Inácio Barbosa', 'Santa Maria', 'Aeroporto'],
    referencias: ['Conjunto Orlando Dantas', 'Avenida Heráclito Rollemberg'],
    imovel: 'Casas de conjunto habitacional, muitas ampliadas com segundo pavimento ou casa nos fundos, e condomínios de blocos.',
    problema:
      'Nos condomínios de blocos e nas casas ampliadas, a rede enterrada acumula gordura, areia e raízes em trechos longos. Desentupir um ponto só alivia por pouco tempo, porque o restante do tubo continua estreito.',
    servico: 'hidrojateamento',
    abertura:
      'O São Conrado cresceu em torno do Conjunto Orlando Dantas e da Avenida Heráclito Rollemberg. As casas originais ganharam puxadinhos e novos banheiros, e surgiram condomínios de blocos com rede interna extensa. Quando o entupimento se repete, o que resolve é lavar a tubulação inteira com jato de alta pressão.',
    faq: [
      {
        q: 'Qual a diferença entre desentupir com máquina e fazer hidrojateamento?',
        a: 'A máquina rotativa perfura e quebra a obstrução. O hidrojateamento usa água em alta pressão para soltar a crosta de toda a parede do tubo e arrastar o material até a saída.',
      },
      {
        q: 'O jato de água pode danificar cano de PVC?',
        a: 'Não, quando a pressão e o bico são escolhidos de acordo com o material e o diâmetro do tubo. Esse ajuste é feito antes de começar.',
      },
      {
        q: 'Vocês atendem os condomínios de blocos do São Conrado?',
        a: 'Sim. Atendemos casas, blocos e áreas comuns de condomínios, 24 horas, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Santa Maria',
    em: 'no Santa Maria',
    regiao: 'Zona Sul',
    h1: 'Desentupimento de vaso, pia e esgoto no Santa Maria',
    vizinhos: ['Dezessete de Março', 'Aeroporto', 'São Conrado'],
    referencias: ['Avenida Alexandre Alcino', 'Conjunto Padre Pedro'],
    imovel: 'Casas de conjuntos habitacionais e de loteamentos, com comércio de bairro ao longo da avenida principal.',
    problema:
      'Em casa com um único banheiro para muita gente, o vaso recebe mais papel do que o ramal consegue levar. Somam-se objetos que caem por acidente, como tampa de frasco e brinquedo, e a descarga passa a encher a bacia.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'O Santa Maria é um dos bairros mais populosos da Zona Sul, formado por conjuntos habitacionais e loteamentos ao longo da Avenida Alexandre Alcino. Nas casas do bairro, o banheiro costuma ser dividido por toda a família, e o vaso sanitário entupido é uma urgência que não pode esperar o dia seguinte.',
    faq: [
      {
        q: 'Posso usar soda cáustica no vaso entupido?',
        a: 'Não é recomendado. O produto não dissolve papel compactado nem objeto, pode danificar a louça e a tubulação e causa queimadura em quem for mexer depois.',
      },
      {
        q: 'O desentupidor de borracha não resolveu. E agora?',
        a: 'Significa que a obstrução está além do sifão do vaso, no ramal. É preciso usar equipamento que alcance esse trecho, sem remover a bacia na maioria dos casos.',
      },
      {
        q: 'Atendem o Conjunto Padre Pedro e os loteamentos do Santa Maria?',
        a: 'Sim. Atendemos todo o bairro, 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Aeroporto',
    em: 'no Aeroporto',
    regiao: 'Zona Sul',
    h1: 'Desentupidora 24 horas no bairro Aeroporto',
    vizinhos: ['Atalaia', 'Farolândia', 'São Conrado', 'Santa Maria', 'Aruana'],
    referencias: ['Aeroporto Internacional de Aracaju', 'Avenida Senador Júlio César Leite'],
    imovel: 'Casas em loteamentos, condomínios residenciais e estabelecimentos de apoio ao aeroporto, em terreno plano e arenoso.',
    problema:
      'O solo arenoso solta grãos a cada chuva. A areia entra pelas grelhas, enche as caixas de passagem e forma bancos dentro dos tubos pluviais, que deixam de dar vazão justamente no temporal.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'O bairro Aeroporto fica entre Atalaia e o início da Zona de Expansão, no entorno do terminal de passageiros e da Avenida Senador Júlio César Leite. O chão é de areia e quase sem desnível, uma combinação que faz a rede de água de chuva assorear com facilidade em casas, condomínios e pátios.',
    faq: [
      {
        q: 'Depois de cada chuva sobra areia dentro da canaleta. Preciso me preocupar?',
        a: 'Sim. O que fica na canaleta é só a parte visível. Uma quantidade maior entrou no tubo e vai se acumulando até fechar a passagem.',
      },
      {
        q: 'Grelha com tela fina evita o entupimento?',
        a: 'Segura folhas, mas não areia. O que retém a areia é a caixa de areia limpa, antes de a água entrar na tubulação.',
      },
      {
        q: 'Vocês atendem condomínios próximos ao aeroporto?',
        a: 'Sim, atendemos casas, condomínios e empresas do bairro, 24 horas por dia, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Dezessete de Março',
    em: 'no Dezessete de Março',
    regiao: 'Zona Sul',
    h1: 'Desentupidora no Dezessete de Março: chame a qualquer hora',
    vizinhos: ['Santa Maria', 'Aeroporto', 'Aruana'],
    referencias: ['Avenida José Rodrigues Sobrinho', 'Avenida Luiz Carlos Prestes'],
    imovel: 'Residências de conjunto habitacional planejado, de construção recente e padrão semelhante entre si.',
    problema:
      'Em cozinha compacta, o ramal da pia é curto e tem diâmetro pequeno. Basta o hábito de escorrer óleo usado e lavar panela com resto de comida para a gordura fechar o tubo em poucos meses.',
    servico: 'desentupimento-de-pia',
    abertura:
      'O Dezessete de Março é um bairro novo, criado a partir de um conjunto habitacional na parte sul da cidade, com vias como a Avenida Luiz Carlos Prestes. Construção recente não impede entupimento: a pia de cozinha depende mais do uso diário do que da idade do cano.',
    faq: [
      {
        q: 'A casa é nova. Por que a pia já entupiu?',
        a: 'Porque a gordura não depende do tempo de construção. Se o óleo vai para o ralo, o ramal fecha do mesmo jeito, e em tubo de pequeno diâmetro isso acontece rápido.',
      },
      {
        q: 'O que fazer com o óleo de cozinha usado?',
        a: 'Guardar em garrafa fechada e levar a um ponto de coleta. Na pia, mesmo em pequenas quantidades, ele se acumula na tubulação.',
      },
      {
        q: 'A equipe atende o Dezessete de Março de madrugada?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, inclusive domingos e feriados.',
      },
    ],
  },

  // ---------------- REGIÃO CENTRAL ----------------
  {
    nome: 'Centro',
    em: 'no Centro',
    regiao: 'Região Central',
    h1: 'Desentupidora no Centro de Aracaju 24 horas',
    vizinhos: ['São José', 'Getúlio Vargas', 'Cirurgia', 'Santo Antônio', 'Industrial'],
    referencias: ['Praça Fausto Cardoso', 'Calçadão da Rua João Pessoa', 'Mercado Municipal Antônio Franco', 'Ponte do Imperador'],
    imovel: 'Lojas, galerias, prédios comerciais antigos e sobrados com comércio no térreo.',
    problema:
      'Em prédios e sobrados antigos ainda há trechos de ferro fundido e de manilha cerâmica. A ferrugem e a crosta estreitam o tubo por dentro, as emendas se deslocam e o cano fecha com pouco resíduo.',
    servico: 'desentupimento-de-cano',
    abertura:
      'O Centro de Aracaju mantém o traçado em quadras regulares do projeto original da cidade, entre a Praça Fausto Cardoso, os calçadões e os mercados. Os imóveis comerciais dessa área estão entre os mais antigos da capital, e a tubulação envelhecida é a causa mais comum de entupimento em loja, galeria e sobrado.',
    faq: [
      {
        q: 'O banheiro da loja entope sem ninguém jogar nada errado. Por quê?',
        a: 'Em tubulação antiga, a parede interna fica áspera e mais estreita. O papel comum já encontra onde se prender, e a obstrução se forma com uso normal.',
      },
      {
        q: 'É possível saber o estado do cano sem quebrar o piso?',
        a: 'Sim. Durante o desentupimento dá para identificar a distância do ponto obstruído e o tipo de material retirado, o que indica se há crosta, raiz ou trecho desalinhado.',
      },
      {
        q: 'Vocês atendem lojas do calçadão antes do horário de abertura?',
        a: 'Sim. O atendimento no Centro é 24 horas e chegamos em 20 minutos, o que permite resolver antes de o comércio abrir.',
      },
    ],
  },
  {
    nome: 'Getúlio Vargas',
    em: 'no Getúlio Vargas',
    regiao: 'Região Central',
    h1: 'Desentupimento no bairro Getúlio Vargas, todos os dias',
    vizinhos: ['Centro', 'Cirurgia', 'Santo Antônio', 'Dezoito do Forte', 'Siqueira Campos'],
    referencias: ['Avenida Pedro Calazans', 'Avenida Coelho e Campos', 'Avenida Desembargador Maynard'],
    imovel: 'Casas antigas de porta e janela, vilas e pequenos comércios em ruas estreitas próximas ao Centro.',
    problema:
      'Casas construídas em lotes compridos têm o banheiro e a cozinha nos fundos e um cano único atravessando todo o terreno até a rua. Raízes, emendas antigas e reformas mal ligadas criam pontos de retenção ao longo desse percurso.',
    servico: 'desentupimento-de-cano',
    abertura:
      'O Getúlio Vargas é vizinho do Centro e tem ocupação antiga, com casas coladas umas às outras entre as avenidas Pedro Calazans e Coelho e Campos. O formato dos lotes, estreitos e fundos, obriga a tubulação a percorrer um caminho longo, e é nesse trajeto que os canos fecham.',
    faq: [
      {
        q: 'Raiz de árvore entra mesmo dentro do cano?',
        a: 'Entra pelas emendas e por pequenas trincas, atraída pela umidade. Lá dentro ela engrossa, forma uma rede e segura papel e gordura.',
      },
      {
        q: 'Fiz reforma e o entupimento começou depois. Tem ligação?',
        a: 'Pode ter. Resto de argamassa, rejunte e entulho lavado no ralo endurece dentro do tubo. Também é comum a nova ligação ficar com pouca queda.',
      },
      {
        q: 'Atendem casas de vila e ruas estreitas do Getúlio Vargas?',
        a: 'Sim. Os equipamentos são portáteis e entram em qualquer imóvel. O atendimento é 24 horas.',
      },
    ],
  },
  {
    nome: 'Cirurgia',
    em: 'na Cirurgia',
    regiao: 'Região Central',
    h1: 'Desentupidora no bairro Cirurgia com atendimento 24h',
    vizinhos: ['Centro', 'São José', 'Getúlio Vargas', 'Suíssa', 'Siqueira Campos'],
    referencias: ['Hospital de Cirurgia', 'Avenida Desembargador Maynard', 'Rua Torquato Fontes'],
    imovel: 'Casas antigas, muitas adaptadas para clínicas, laboratórios e pensões, no entorno do hospital.',
    problema:
      'Imóvel residencial adaptado para atender público ganha lavatórios e banheiros extras ligados ao cano original. O tubo, de diâmetro pequeno e já com crosta, não comporta o novo volume e entope em sequência.',
    servico: 'desentupimento-de-cano',
    abertura:
      'O bairro leva o nome do Hospital de Cirurgia, na Avenida Desembargador Maynard, e boa parte dos imóveis ao redor passou a abrigar clínicas, laboratórios e hospedagem para acompanhantes. Essas adaptações multiplicam os pontos de água em casas cuja tubulação foi pensada para uma família.',
    faq: [
      {
        q: 'Vários lavatórios da clínica escoam devagar ao mesmo tempo. Onde está o problema?',
        a: 'No trecho comum a todos eles. Quando pontos diferentes ficam lentos juntos, a obstrução está no cano que recebe os ramais, e não em cada sifão.',
      },
      {
        q: 'Dá para fazer o serviço sem interromper o atendimento?',
        a: 'Na maioria das vezes, sim. O acesso é feito por uma caixa de inspeção ou por um ponto fora da área de circulação. Também é possível agendar para fora do expediente.',
      },
      {
        q: 'Vocês chegam rápido na região do Hospital de Cirurgia?',
        a: 'Chegamos em 20 minutos, a qualquer hora do dia ou da noite.',
      },
    ],
  },
  {
    nome: 'Suíssa',
    em: 'na Suíssa',
    regiao: 'Região Central',
    h1: 'Desentupidora na Suíssa: pia entupida resolvida na hora',
    vizinhos: ['São José', 'Salgado Filho', 'Luzia', 'Pereira Lobo', 'Cirurgia'],
    referencias: ['Avenida Hermes Fontes', 'Avenida Doutor José Calumby', 'Rua Aquidabã', 'Rua Frei Paulo'],
    imovel: 'Casas térreas e sobrados de classe média, pequenos prédios e comércio de bairro.',
    problema:
      'Em casa com muitos anos de uso, o ramal da cozinha já tem uma camada de gordura endurecida. A passagem que resta é estreita, e um punhado de arroz ou borra de café é suficiente para a pia parar.',
    servico: 'desentupimento-de-pia',
    abertura:
      'A Suíssa é um bairro residencial consolidado, entre a Avenida Hermes Fontes e o São José, com ruas de casas como a Aquidabã e a Frei Paulo. Em moradias habitadas pela mesma família há muito tempo, a cozinha acumula anos de gordura no cano, e a pia passa a entupir com frequência cada vez maior.',
    faq: [
      {
        q: 'A pia entope a cada dois ou três meses. Isso é normal?',
        a: 'Não. Entupimento que se repete mostra que só o miolo da obstrução foi aberto. É preciso limpar a parede do ramal e a caixa de gordura para o problema parar de voltar.',
      },
      {
        q: 'Borra de café faz mal para o encanamento?',
        a: 'Faz. Ela não se dissolve, assenta nas partes baixas do tubo e se mistura com a gordura, formando uma massa compacta.',
      },
      {
        q: 'Atendem a Suíssa em feriados?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Pereira Lobo',
    em: 'no Pereira Lobo',
    regiao: 'Região Central',
    h1: 'Desentupimento e limpeza de caixa de gordura no Pereira Lobo',
    vizinhos: ['Suíssa', 'Luzia', 'Ponto Novo', 'Siqueira Campos', 'Cirurgia'],
    referencias: ['Avenida Augusto Franco', 'Rua Osvanda Oliveira Vieira'],
    imovel: 'Casas residenciais em ruas internas e comércio, com pontos de alimentação, voltado para a Avenida Augusto Franco.',
    problema:
      'A caixa de gordura fica esquecida sob o piso do quintal ou da área de serviço. Sem limpeza, a camada sólida ocupa a caixa inteira, a água não encontra saída e volta pela pia ou pelo ralo mais próximo.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'O Pereira Lobo é um bairro pequeno, entre a Suíssa e o Siqueira Campos, com miolo residencial e frente comercial para a Avenida Augusto Franco. Nas casas e nos pontos de alimentação, a caixa de gordura que nunca foi aberta é a origem de muitos casos de pia lenta e de mau cheiro na cozinha.',
    faq: [
      {
        q: 'Não sei onde fica a caixa de gordura da minha casa. Como localizar?',
        a: 'Ela costuma estar no caminho entre a pia e a saída para a rua, sob uma tampa quadrada no piso do quintal ou da área de serviço. A equipe localiza a caixa durante o atendimento.',
      },
      {
        q: 'Produto que promete dissolver gordura substitui a limpeza?',
        a: 'Não. Ele pode amolecer a camada de cima, mas o material sólido do fundo continua na caixa e precisa ser retirado.',
      },
      {
        q: 'Vocês atendem comércios da Avenida Augusto Franco?',
        a: 'Sim. Atendemos residências e estabelecimentos comerciais do Pereira Lobo, 24 horas, e chegamos em 20 minutos.',
      },
    ],
  },

  // ---------------- ZONA OESTE ----------------
  {
    nome: 'Jabotiana',
    em: 'na Jabotiana',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora na Jabotiana 24 horas',
    vizinhos: ['Capucho', 'Ponto Novo', 'Inácio Barbosa', 'América'],
    referencias: ['Avenida Presidente Tancredo Neves', 'Conjunto JK', 'Largo da Aparecida'],
    imovel: 'Condomínios de torres e de blocos, conjuntos residenciais de casas e loteamentos próximos ao Rio Poxim.',
    problema:
      'O bairro fica na parte baixa do vale do Rio Poxim. Quando a galeria interna do condomínio ou as canaletas da garagem estão com lama e folhas, a água da chuva não sai a tempo e alaga o térreo.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'A Jabotiana cresceu rápido com condomínios verticais às margens do Rio Poxim, com acesso pela Avenida Presidente Tancredo Neves. A proximidade do rio e o terreno baixo tornam a drenagem um assunto sério: rede pluvial obstruída é o que separa uma chuva forte de uma garagem alagada.',
    faq: [
      {
        q: 'O condomínio alagou na última chuva. A limpeza da rede pluvial evita que se repita?',
        a: 'Ela garante que a rede interna trabalhe com toda a capacidade. Se o rio transbordar, nenhuma tubulação segura, mas em chuva forte comum a rede limpa faz diferença.',
      },
      {
        q: 'Depois de um alagamento, o que precisa ser limpo?',
        a: 'Canaletas, grelhas, caixas de areia e toda a tubulação até a saída. A lama que entrou seca dentro dos tubos e reduz a passagem para a chuva seguinte.',
      },
      {
        q: 'Atendem os condomínios da Jabotiana durante o temporal?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Ponto Novo',
    em: 'no Ponto Novo',
    regiao: 'Zona Oeste',
    h1: 'Desentupimento e hidrojateamento no Ponto Novo',
    vizinhos: ['Luzia', 'Pereira Lobo', 'Jabotiana', 'Capucho', 'América'],
    referencias: ['Avenida Augusto Franco', 'Rua Padre Nestor Sampaio', 'Avenida Doutor Francisco Moreira'],
    imovel: 'Casas, condomínios de blocos e de torres e comércio de grande porte na avenida principal.',
    problema:
      'Em condomínios com vários blocos, o esgoto de todos eles corre por uma rede enterrada comum. A gordura e o sedimento se depositam ao longo de dezenas de metros, e o extravasamento aparece na caixa de inspeção mais baixa.',
    servico: 'hidrojateamento',
    abertura:
      'O Ponto Novo se desenvolve dos dois lados da Avenida Augusto Franco, com condomínios residenciais, casas e lojas de grande movimento. Para redes coletoras internas, que atendem muitos apartamentos de uma vez, a limpeza com hidrojateamento é o serviço indicado.',
    faq: [
      {
        q: 'Com que frequência um condomínio deve fazer hidrojateamento?',
        a: 'Não há um prazo único: varia com a quantidade de moradias ligadas à rede e com a frequência dos retornos. O critério prático é inspecionar as caixas: se há gordura e sedimento acumulados, a rede precisa de limpeza.',
      },
      {
        q: 'A caixa de inspeção do pátio transborda. É entupimento na rua ou no condomínio?',
        a: 'Verificando a caixa seguinte dá para saber. Se ela estiver seca, a obstrução está no trecho interno entre as duas, dentro do condomínio.',
      },
      {
        q: 'Vocês atendem o Ponto Novo aos fins de semana?',
        a: 'Sim. Atendemos todos os dias, inclusive domingos e feriados, 24 horas.',
      },
    ],
  },
  {
    nome: 'Siqueira Campos',
    em: 'no Siqueira Campos',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora no Siqueira Campos, atendimento dia e noite',
    vizinhos: ['Getúlio Vargas', 'Cirurgia', 'Pereira Lobo', 'América', 'José Conrado de Araújo'],
    referencias: ['Rua Bahia', 'Rua Sergipe', 'Rua Carlos Correia', 'Praça Dom José Thomaz'],
    imovel: 'Comércio popular intenso, com lojas, lanchonetes e galerias, e casas antigas nas ruas transversais.',
    problema:
      'Banheiro de loja usado por funcionários e clientes recebe papel toalha, absorvente e embalagem. Esses materiais não se desfazem na água, param na curva do vaso ou no ramal e a bacia transborda.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'O Siqueira Campos é um dos principais polos de comércio popular de Aracaju, com movimento concentrado em ruas como a Bahia, a Sergipe e a Carlos Correia. Loja cheia significa banheiro muito usado, e o vaso sanitário entupido em pleno expediente é o problema típico dos estabelecimentos do bairro.',
    faq: [
      {
        q: 'Papel toalha entope o vaso?',
        a: 'Entope. Ele é feito para resistir à água e não se desmancha como o papel higiênico. Em banheiro de uso coletivo é uma das causas mais comuns.',
      },
      {
        q: 'O vaso da loja enche até a borda e baixa sozinho depois de um tempo. Posso continuar usando?',
        a: 'Não convém. Esse comportamento indica obstrução parcial, que tende a fechar de vez. A próxima descarga pode transbordar.',
      },
      {
        q: 'Atendem o comércio do Siqueira Campos no sábado?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'América',
    em: 'no América',
    regiao: 'Zona Oeste',
    h1: 'Desentupimento de esgoto no bairro América, 24 horas',
    vizinhos: ['Siqueira Campos', 'Novo Paraíso', 'José Conrado de Araújo', 'Capucho', 'Ponto Novo'],
    referencias: ['Rua José Conrado de Araújo', 'Avenida Camilo Calazans'],
    imovel: 'Casas em lotes divididos entre parentes, com mais de uma moradia no mesmo terreno, e pequenos comércios.',
    problema:
      'Quando duas ou três casas despejam no mesmo ramal até a rua, o volume passa do que o tubo foi feito para levar. A obstrução se forma perto da calçada e o esgoto retorna pela casa da frente.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'O bairro América é residencial e antigo, com muitos terrenos que foram sendo divididos pela família ao longo das gerações. Casa da frente, casa do meio e casa dos fundos acabam ligadas à mesma saída de esgoto, e esse ramal compartilhado é o ponto fraco da instalação.',
    faq: [
      {
        q: 'O esgoto voltou só na casa da frente. As casas dos fundos precisam parar de usar a água?',
        a: 'Sim, até o desentupimento. Tudo o que for despejado nos fundos vai sair na casa da frente, que é o ponto mais baixo antes da obstrução.',
      },
      {
        q: 'Como saber se o entupimento é na minha casa ou na rede da rua?',
        a: 'Pela última caixa de inspeção do terreno. Se ela está cheia, o problema está daí para a frente. Se está vazia, a obstrução está dentro do imóvel.',
      },
      {
        q: 'Vocês atendem o bairro América à noite e de madrugada?',
        a: 'Sim. Atendemos 24 horas, todos os dias, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Novo Paraíso',
    em: 'no Novo Paraíso',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora no Novo Paraíso: pia e ralo sem espera',
    vizinhos: ['América', 'José Conrado de Araújo', 'Capucho', 'Olaria', 'Siqueira Campos'],
    referencias: ['Avenida Chanceler Osvaldo Aranha', 'Conjunto Tiradentes'],
    imovel: 'Casas residenciais, parte delas em conjunto habitacional, e oficinas e lojas na avenida.',
    problema:
      'O sifão sanfonado, comum embaixo das pias, cede com o tempo e forma uma barriga. Gordura e resíduo ficam parados nessa curva, e a água passa a descer em fio até parar.',
    servico: 'desentupimento-de-pia',
    abertura:
      'O Novo Paraíso fica na saída oeste da cidade, cortado pela Avenida Chanceler Osvaldo Aranha, e inclui o Conjunto Tiradentes. Nas casas do bairro, a pia de cozinha é o ponto que mais entope, quase sempre por gordura acumulada no sifão e no primeiro trecho do cano.',
    faq: [
      {
        q: 'Troquei o sifão e a pia continua lenta. Por quê?',
        a: 'Porque a obstrução está depois dele, no cano embutido na parede ou na caixa de gordura. O sifão novo só resolve quando o problema está no próprio sifão.',
      },
      {
        q: 'Arame ou cabo de vassoura ajudam a desentupir?',
        a: 'Não. Podem furar o sifão, soltar a conexão dentro da parede e empurrar a obstrução para um ponto mais distante.',
      },
      {
        q: 'Atendem o Conjunto Tiradentes?',
        a: 'Sim. Atendemos todo o Novo Paraíso, 24 horas, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'José Conrado de Araújo',
    em: 'no José Conrado de Araújo',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora 24h no José Conrado de Araújo',
    vizinhos: ['Siqueira Campos', 'América', 'Novo Paraíso', 'Santos Dumont', 'Dezoito do Forte'],
    referencias: ['Rua Alagoas', 'Rua Goiás', 'Avenida São Paulo'],
    imovel: 'Casas térreas geminadas, muitas com banheiro antigo e louça original.',
    problema:
      'Vasos antigos trabalham com tubo de saída mais estreito e com descarga de pouca força. O papel não é levado até o fim do ramal, vai se compactando e forma um tampão que a descarga não vence.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'O José Conrado de Araújo é um bairro residencial vizinho ao Siqueira Campos, com ruas que levam nomes de estados, como a Alagoas e a Goiás. Em casas que mantêm o banheiro como foi construído, o vaso sanitário entope com facilidade porque o conjunto de louça e tubulação já não dá conta do uso atual.',
    faq: [
      {
        q: 'A descarga está fraca e o vaso entope sempre. Uma coisa causa a outra?',
        a: 'Sim. Sem volume e velocidade de água, o papel fica no meio do caminho. Vale verificar a válvula ou a caixa acoplada depois de desentupir.',
      },
      {
        q: 'É preciso tirar o vaso do lugar para desentupir?',
        a: 'Raramente. O equipamento passa pelo sifão da bacia. A remoção só é necessária quando há objeto rígido preso que não sai de outro modo.',
      },
      {
        q: 'Vocês atendem a região da Avenida São Paulo?',
        a: 'Sim. O atendimento no bairro é 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Capucho',
    em: 'no Capucho',
    regiao: 'Zona Oeste',
    h1: 'Hidrojateamento e desentupimento no Capucho',
    vizinhos: ['Jabotiana', 'Ponto Novo', 'América', 'Novo Paraíso'],
    referencias: ['Avenida Presidente Tancredo Neves', 'Hospital de Urgência de Sergipe', 'Terminal Rodoviário José Rollemberg Leite'],
    imovel: 'Prédios públicos, hospital, terminal rodoviário e edificações de serviço, com grandes cozinhas e baterias de banheiros.',
    problema:
      'Edificações de grande porte têm redes internas extensas, com muitos banheiros e cozinhas ligados a coletores longos. O acúmulo é contínuo, e uma obstrução no coletor tira de uso um setor inteiro.',
    servico: 'hidrojateamento',
    abertura:
      'O Capucho reúne equipamentos de grande circulação, como o Hospital de Urgência de Sergipe e o terminal rodoviário, ao longo da Avenida Presidente Tancredo Neves. São edificações que não podem parar, e a manutenção das redes de esgoto e de gordura com hidrojateamento evita interrupções.',
    faq: [
      {
        q: 'Qual a vantagem do hidrojateamento em rede de grande porte?',
        a: 'Ele limpa o tubo em toda a extensão e em todo o diâmetro, removendo gordura, sedimento e incrustação. Em coletor longo, a máquina rotativa abre passagem, mas não lava a tubulação.',
      },
      {
        q: 'O serviço pode ser feito por setores, sem fechar o prédio?',
        a: 'Sim. O trabalho é dividido por trechos entre caixas de inspeção, liberando cada setor assim que o trecho é concluído.',
      },
      {
        q: 'Vocês atendem empresas e órgãos do Capucho em caráter de urgência?',
        a: 'Sim. O atendimento é comercial e residencial, 24 horas, e chegamos em 20 minutos.',
      },
    ],
  },

  // ---------------- ZONA NORTE ----------------
  {
    nome: 'Santo Antônio',
    em: 'no Santo Antônio',
    regiao: 'Zona Norte',
    h1: 'Desentupimento no Santo Antônio, 24 horas',
    vizinhos: ['Centro', 'Industrial', 'Getúlio Vargas', 'Dezoito do Forte', 'Cidade Nova'],
    referencias: ['Colina do Santo Antônio', 'Igreja de Santo Antônio', 'Avenida João Ribeiro'],
    imovel: 'Casas antigas em ladeiras e ruas estreitas, com comércio na Avenida João Ribeiro.',
    problema:
      'Em terreno inclinado, o cano desce rápido e muda de direção ao chegar na parte plana. É nessa curva que o material sólido perde velocidade e para, formando a obstrução ao pé da ladeira.',
    servico: 'desentupimento-de-cano',
    abertura:
      'O Santo Antônio ocupa a colina onde fica a igreja que dá nome ao bairro, uma das áreas de ocupação mais antiga de Aracaju. As casas acompanham o relevo, e a tubulação também: trechos muito inclinados seguidos de trechos quase planos, onde os canos costumam fechar.',
    faq: [
      {
        q: 'Minha casa fica no alto. Por que o cano entope se tem tanta queda?',
        a: 'Queda demais também atrapalha. A água corre na frente e deixa o material sólido para trás, que se acumula na primeira curva ou mudança de inclinação.',
      },
      {
        q: 'O vizinho de baixo reclama que o esgoto aparece no quintal dele. Pode vir da minha casa?',
        a: 'Pode, se os imóveis compartilham o ramal ou se há uma caixa de passagem no terreno dele. É preciso inspecionar as caixas para identificar o trecho obstruído.',
      },
      {
        q: 'Atendem as ladeiras da Colina do Santo Antônio?',
        a: 'Sim. Atendemos todas as ruas do bairro, 24 horas por dia, todos os dias.',
      },
    ],
  },
  {
    nome: 'Industrial',
    em: 'no Industrial',
    regiao: 'Zona Norte',
    h1: 'Desentupidora no Bairro Industrial: hidrojateamento e esgoto 24h',
    vizinhos: ['Centro', 'Santo Antônio', 'Porto Dantas', 'Palestina'],
    referencias: ['Orlinha do Bairro Industrial', 'Avenida João Ribeiro', 'Avenida Confiança'],
    imovel: 'Galpões e antigas instalações fabris, casas de vila operária e bares e restaurantes na beira do Rio Sergipe.',
    problema:
      'Galpões e cozinhas de restaurante têm tubos de grande diâmetro onde gordura, areia e resíduos de produção formam camadas espessas. Obstrução desse tipo não cede com equipamento manual.',
    servico: 'hidrojateamento',
    abertura:
      'O Bairro Industrial surgiu em torno das fábricas de tecido instaladas à margem do Rio Sergipe e hoje combina galpões, casas antigas e a Orlinha, com bares e restaurantes. Redes largas, antigas e com muito acúmulo pedem limpeza com jato de água em alta pressão.',
    faq: [
      {
        q: 'O hidrojateamento serve para cozinha de restaurante?',
        a: 'Serve. Ele remove a gordura endurecida do ramal e da tubulação entre a cozinha e a caixa de gordura, que é onde a máquina comum tem menos efeito.',
      },
      {
        q: 'Galpão antigo com rede desconhecida pode ser atendido?',
        a: 'Pode. O serviço começa pela localização das caixas e pelo mapeamento do sentido de escoamento, antes de qualquer limpeza.',
      },
      {
        q: 'Vocês atendem os bares e restaurantes da Orlinha fora do horário de funcionamento?',
        a: 'Sim. O atendimento é 24 horas, inclusive domingos e feriados, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Dezoito do Forte',
    em: 'no Dezoito do Forte',
    regiao: 'Zona Norte',
    h1: 'Desentupimento no Dezoito do Forte com atendimento 24h',
    vizinhos: ['Santo Antônio', 'Cidade Nova', 'Santos Dumont', 'Getúlio Vargas', 'José Conrado de Araújo'],
    referencias: ['Avenida Maranhão', 'Avenida Visconde de Maracaju'],
    imovel: 'Casas e sobrados com comércio no térreo, oficinas e lojas ao longo das avenidas.',
    problema:
      'Sobrado com loja embaixo e moradia em cima usa um único cano para os dois. O que desce da cozinha do andar de cima encontra o que sai do banheiro do comércio, e a junção vira ponto de retenção.',
    servico: 'desentupimento-de-cano',
    abertura:
      'O Dezoito do Forte é atravessado pela Avenida Maranhão, eixo de comércio da Zona Norte, e pela Avenida Visconde de Maracaju. O padrão do bairro é o imóvel de uso misto, com ponto comercial na frente e residência nos fundos ou no andar superior, todos servidos pela mesma tubulação.',
    faq: [
      {
        q: 'A água do andar de cima está saindo no ralo da loja. Como resolver?',
        a: 'Desobstruindo o cano comum abaixo do ponto onde os dois ramais se encontram. Enquanto isso não é feito, tudo o que desce do andar superior sai pelo térreo.',
      },
      {
        q: 'Oficina pode despejar água com graxa no ralo?',
        a: 'Não deve. Graxa e óleo mineral aderem ao tubo, não se decompõem e fecham o cano mais rápido do que a gordura de cozinha.',
      },
      {
        q: 'Atendem na Avenida Maranhão em horário comercial e à noite?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Cidade Nova',
    em: 'na Cidade Nova',
    regiao: 'Zona Norte',
    h1: 'Desentupidora na Cidade Nova, todos os dias da semana',
    vizinhos: ['Santo Antônio', 'Dezoito do Forte', 'Palestina', 'Lamarão', 'Santos Dumont'],
    referencias: ['Avenida General Euclides Figueiredo', 'Rua General Prado', 'Rua Espírito Santo'],
    imovel: 'Casas térreas em lotes pequenos, com moradias de fundo e vilas de aluguel.',
    problema:
      'Em vila de aluguel, vários banheiros pequenos descarregam em um cano fino. Papel, fralda descartável e cotonete se juntam no primeiro desvio e o vaso da última casa da fila é o primeiro a transbordar.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'A Cidade Nova é um bairro residencial denso da Zona Norte, próximo à Avenida General Euclides Figueiredo. Os lotes pequenos abrigam mais de uma família, e os vasos sanitários ligados em série ao mesmo ramal sofrem com qualquer descarte indevido de um dos moradores.',
    faq: [
      {
        q: 'Fralda descartável caiu no vaso. Dá para retirar?',
        a: 'Dá. A fralda incha com a água e fica presa no sifão ou logo depois dele. O equipamento certo puxa o material de volta em vez de empurrar para o ramal.',
      },
      {
        q: 'Todos os vasos da vila entopem juntos. De quem é a responsabilidade?',
        a: 'O entupimento está no ramal coletivo, que pertence ao imóvel como um todo. Em geral cabe ao proprietário providenciar o serviço.',
      },
      {
        q: 'Vocês atendem a Cidade Nova de madrugada?',
        a: 'Sim. Atendemos 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Palestina',
    em: 'na Palestina',
    regiao: 'Zona Norte',
    h1: 'Desentupimento de ralo e esgoto na Palestina',
    vizinhos: ['Industrial', 'Cidade Nova', 'Porto Dantas', 'Santo Antônio'],
    referencias: ['Rua Abdias Bezerra', 'Avenida Álvaro Maciel', 'Rua Vereador Emilton Santos'],
    imovel: 'Casas simples em ruas curtas, com quintal cimentado e área de serviço descoberta.',
    problema:
      'O ralo do quintal recebe a água do tanque, da lavagem do piso e da chuva. Sabão em barra, fiapos, terra de vaso e pelos de animal formam uma pasta na caixa sifonada, e a água fica empoçada sobre o cimento.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'A Palestina é um dos menores bairros de Aracaju, na Zona Norte, com ruas residenciais como a Abdias Bezerra. As casas têm quintal pequeno e cimentado, onde um único ralo faz o trabalho de vários, e é ele que entope com mais frequência.',
    faq: [
      {
        q: 'O ralo do quintal pode receber a água do tanque e a da chuva?',
        a: 'O correto é cada uma ir para a sua rede. Quando o mesmo ralo recebe as duas, ele acumula sabão e terra ao mesmo tempo e entope com mais facilidade.',
      },
      {
        q: 'Tirei a grelha e limpei por cima, mas a água continua parada. O que falta?',
        a: 'A obstrução está abaixo da caixa sifonada, no tubo que sai dela. É preciso equipamento para alcançar esse trecho.',
      },
      {
        q: 'A equipe atende a Palestina com rapidez?',
        a: 'Sim. Chegamos em 20 minutos, a qualquer hora, todos os dias.',
      },
    ],
  },
  {
    nome: 'Porto Dantas',
    em: 'no Porto Dantas',
    regiao: 'Zona Norte',
    h1: 'Desentupidora no Porto Dantas: esgoto voltando tem solução 24h',
    vizinhos: ['Industrial', 'Palestina', 'Cidade Nova', 'Lamarão', 'Soledade'],
    referencias: ['Avenida General Euclides Figueiredo', 'Rua João Batista Cabral', 'Rua Sete de Setembro'],
    imovel: 'Casas autoconstruídas em encosta e em baixada, além de conjuntos habitacionais.',
    problema:
      'Nas casas em encosta, o esgoto de quem mora no alto passa por ramais que cruzam os terrenos de baixo. Uma obstrução na parte baixa represa tudo o que vem de cima e o esgoto aflora na caixa ou no ralo do imóvel inferior.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'O Porto Dantas fica no extremo norte de Aracaju, entre a Avenida General Euclides Figueiredo e a margem do rio, com trechos de morro e de baixada. Nesse relevo, o caminho do esgoto até a rede passa por vários terrenos, e um ponto fechado afeta mais de uma casa.',
    faq: [
      {
        q: 'O esgoto está saindo pela tampa da caixa no meu quintal. O que fazer primeiro?',
        a: 'Evitar usar água em casa e avisar os vizinhos de cima, se o ramal for compartilhado. Depois, chamar o desentupimento para liberar o trecho abaixo da caixa.',
      },
      {
        q: 'Casa construída aos poucos tem mais risco de entupir?',
        a: 'Tem, quando cada ampliação foi ligada ao cano existente sem caixa de inspeção. Sem ponto de acesso, o resíduo acumula nas emendas e a manutenção fica mais difícil.',
      },
      {
        q: 'Vocês sobem as ruas de morro do Porto Dantas?',
        a: 'Sim. Atendemos todo o bairro, 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Bugio',
    em: 'no Bugio',
    regiao: 'Zona Norte',
    h1: 'Desentupidora no Bugio 24 horas',
    vizinhos: ['Jardim Centenário', 'Santos Dumont', 'Soledade', 'Olaria'],
    referencias: ['Avenida Poço do Mero', 'Avenida José de Oliveira Guedes', 'Conjunto Assis Chateaubriand'],
    imovel: 'Casas de conjunto habitacional, a maioria reformada e ampliada pelos moradores, e comércio de bairro.',
    problema:
      'A casa de conjunto foi entregue com um banheiro e um ramal curto. Com a ampliação, o segundo banheiro foi ligado ao mesmo tubo, que ficou com curvas a mais e pouca queda. O vaso mais distante é o que entope.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'O Bugio nasceu do Conjunto Assis Chateaubriand e tem como eixo a Avenida Poço do Mero. Quase todas as casas foram modificadas desde a entrega, com suíte, andar de cima ou casa nos fundos, e o vaso sanitário do cômodo novo costuma ser o primeiro a dar problema.',
    faq: [
      {
        q: 'O banheiro novo entope e o antigo não. Qual a explicação?',
        a: 'O banheiro novo foi ligado por um trecho mais longo, com mais curvas e menos inclinação. O resíduo perde força nesse caminho antes de chegar ao ramal principal.',
      },
      {
        q: 'Ouço barulho de ar no vaso quando uso o chuveiro. É sinal de entupimento?',
        a: 'É sinal de ventilação deficiente ou de ramal parcialmente fechado. O ar preso procura saída pelo fecho hídrico do vaso.',
      },
      {
        q: 'Atendem o Conjunto Assis Chateaubriand à noite?',
        a: 'Sim. O atendimento no Bugio é 24 horas e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Jardim Centenário',
    em: 'no Jardim Centenário',
    regiao: 'Zona Norte',
    h1: 'Desentupimento no Jardim Centenário para casas e comércio',
    vizinhos: ['Bugio', 'Olaria', 'Santos Dumont', 'Soledade'],
    referencias: ['Avenida Centenário', 'Avenida Santa Gleide', 'Rua Santa Clara'],
    imovel: 'Casas em loteamentos, parte em ruas de pouca declividade, e comércio local.',
    problema:
      'A enxurrada carrega terra, brita e lixo leve para os quintais e as garagens. As grelhas entopem na superfície e os tubos enchem de sedimento, e a água da chuva acaba entrando pela porta.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'O Jardim Centenário fica no noroeste de Aracaju, entre o Bugio e a Olaria, com acesso pela Avenida Centenário. Formado por loteamentos residenciais em área plana, o bairro sente o período chuvoso nos quintais e nas garagens quando a drenagem do lote não está desobstruída.',
    faq: [
      {
        q: 'A água da rua entra na garagem. A rede pluvial do lote resolve?',
        a: 'Ela resolve a parte que depende do imóvel: canaleta na entrada, ralos e tubo de saída limpos. Sem isso, qualquer volume que entre fica retido.',
      },
      {
        q: 'Calha entupida pode causar infiltração?',
        a: 'Pode. A água transborda para dentro do beiral e escorre pela parede. Limpar a calha e o tubo de descida antes das chuvas evita o problema.',
      },
      {
        q: 'Vocês atendem o Jardim Centenário em dias de chuva forte?',
        a: 'Sim. Atendemos 24 horas, todos os dias, inclusive durante os temporais.',
      },
    ],
  },
  {
    nome: 'Olaria',
    em: 'na Olaria',
    regiao: 'Zona Norte',
    h1: 'Desentupidora na Olaria: esgoto, vaso e pia 24h',
    vizinhos: ['Jardim Centenário', 'Bugio', 'Novo Paraíso', 'Santos Dumont'],
    referencias: ['Avenida Lourival Souza Nery', 'Avenida Maria Fonseca de Moraes', 'Conjunto Maria do Carmo'],
    imovel: 'Casas de loteamentos e de conjuntos habitacionais, com ruas próximas a canais de drenagem.',
    problema:
      'Em rua plana, a ligação da casa com a rede tem pouca inclinação. Gordura, areia e papel formam um depósito no trecho sob a calçada, e o esgoto começa a voltar pelo ralo do banheiro.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'A Olaria é um bairro residencial da periferia noroeste da capital, com loteamentos e conjuntos como o Maria do Carmo. O relevo plano dificulta o escoamento por gravidade, e o ramal que leva o esgoto da casa até a rua é o trecho que mais costuma obstruir.',
    faq: [
      {
        q: 'O ralo do banheiro devolve água escura quando dou descarga. O que é?',
        a: 'É esgoto retornando. O ramal principal está fechado adiante, e a descarga, sem ter para onde ir, sai pelo ponto mais baixo da casa, que é o ralo.',
      },
      {
        q: 'Desentupir o ramal até a rua exige quebrar a calçada?',
        a: 'Normalmente não. O acesso é feito pela caixa de inspeção do imóvel, e o equipamento percorre o tubo até a rede.',
      },
      {
        q: 'Atendem os loteamentos e conjuntos da Olaria?',
        a: 'Sim. O atendimento é 24 horas e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Santos Dumont',
    em: 'no Santos Dumont',
    regiao: 'Zona Norte',
    h1: 'Desentupimento de pia e cano no Santos Dumont',
    vizinhos: ['Dezoito do Forte', 'Cidade Nova', 'Bugio', 'Lamarão', 'José Conrado de Araújo'],
    referencias: ['Avenida São Paulo', 'Rua Major Aureliano', 'Rua Frei Henrique de Coimbra'],
    imovel: 'Casas de alvenaria em ruas residenciais, com mercadinhos, padarias e lanchonetes.',
    problema:
      'Padarias e lanchonetes despejam massa, farinha e gordura na mesma cuba. A farinha vira cola ao contato com a água, a gordura completa o bloqueio e a pia do preparo para de escoar.',
    servico: 'desentupimento-de-pia',
    abertura:
      'O Santos Dumont é um bairro populoso da Zona Norte, com a Avenida São Paulo entre as vias de maior movimento. O comércio de alimentação de vizinhança é forte, e tanto nesses pontos quanto nas casas a pia da cozinha é o ponto mais sujeito a entupir.',
    faq: [
      {
        q: 'Farinha e massa podem ser lavadas na pia?',
        a: 'O ideal é raspar tudo para o lixo antes. A farinha hidratada gruda na parede do tubo e endurece como uma argamassa.',
      },
      {
        q: 'A pia escoa, mas faz barulho de gorgolejo. Devo chamar a desentupidora?',
        a: 'Sim. O gorgolejo mostra que o tubo está parcialmente fechado e puxando ar. Resolver nessa fase é mais simples do que esperar a pia parar.',
      },
      {
        q: 'Vocês atendem padarias do Santos Dumont antes de o dia clarear?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Lamarão',
    em: 'no Lamarão',
    regiao: 'Zona Norte',
    h1: 'Desentupidora no Lamarão com atendimento 24 horas',
    vizinhos: ['Soledade', 'Cidade Nova', 'Santos Dumont', 'Porto Dantas'],
    referencias: ['Avenida Lamarão', 'Avenida General Euclides Figueiredo', 'Rua da Independência'],
    imovel: 'Casas em loteamentos populares e conjuntos, com trechos em terreno baixo e úmido.',
    problema:
      'Solo úmido e instável faz o tubo enterrado ceder em alguns pontos e formar barrigas. A água fica parada nessas depressões, o sólido assenta e a obstrução se repete sempre no mesmo lugar.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'O Lamarão está no limite norte de Aracaju, junto à Avenida General Euclides Figueiredo, em área de terreno baixo. As casas dos loteamentos dependem de ramais enterrados em solo que se movimenta, e o esgoto que volta com frequência costuma ter origem em tubo desnivelado.',
    faq: [
      {
        q: 'O esgoto entope sempre no mesmo trecho. O cano pode estar afundado?',
        a: 'Pode. Obstrução repetida no mesmo ponto indica barriga, emenda deslocada ou raiz. O desentupimento libera a passagem e ajuda a localizar a distância do defeito.',
      },
      {
        q: 'Mau cheiro no quintal sem nenhum ralo entupido tem a ver com o esgoto?',
        a: 'Tem, em muitos casos. Pode ser caixa de inspeção com tampa mal vedada ou trecho de tubo com esgoto parado.',
      },
      {
        q: 'Atendem o Lamarão à noite e nos fins de semana?',
        a: 'Sim. Atendemos 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Soledade',
    em: 'na Soledade',
    regiao: 'Zona Norte',
    h1: 'Desentupimento na Soledade: ralo, pia e vaso',
    vizinhos: ['Lamarão', 'Bugio', 'Jardim Centenário', 'Porto Dantas'],
    referencias: ['Avenida General Euclides Figueiredo', 'Avenida Carlos Marques de Oliveira', 'Loteamento Rosa do Sol'],
    imovel: 'Casas de loteamentos recentes e mais antigos, muitas ainda em fase de acabamento ou ampliação.',
    problema:
      'Em casa em obra, a lavagem de ferramentas e de piso joga cimento, areia e rejunte nos ralos. Esse material assenta e endurece na caixa sifonada e no tubo, e o ralo deixa de escoar mesmo depois de a obra terminar.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'A Soledade ocupa a faixa noroeste da cidade, com loteamentos como o Rosa do Sol e acesso pela Avenida General Euclides Figueiredo. É um bairro em expansão, com muita construção e reforma, e os ralos pagam o preço do resíduo de obra que vai para a tubulação.',
    faq: [
      {
        q: 'Resto de cimento no ralo tem como sair?',
        a: 'Tem, se for tratado cedo. Enquanto está em camada fina, o material é quebrado e removido. Quando toma o tubo inteiro, o trecho precisa ser substituído.',
      },
      {
        q: 'Como proteger os ralos durante a reforma?',
        a: 'Tampando cada um com fita ou tampão e lavando as ferramentas em um balde, fora da rede. A água do balde decanta e o sólido vai para o entulho.',
      },
      {
        q: 'Vocês atendem os loteamentos da Soledade?',
        a: 'Sim. O atendimento cobre todo o bairro, 24 horas, inclusive domingos e feriados.',
      },
    ],
  },

  // ---------------- ZONA DE EXPANSÃO ----------------
  {
    nome: 'Aruana',
    em: 'na Aruana',
    regiao: 'Zona de Expansão',
    h1: 'Desentupidora na Aruana 24 horas, de domingo a domingo',
    vizinhos: ['Atalaia', 'Aeroporto', 'Mosqueiro', 'Santa Maria'],
    referencias: ['Rodovia dos Náufragos', 'Avenida Melício Machado', 'Praia de Aruana'],
    imovel: 'Condomínios horizontais, casas de praia e de moradia fixa, pousadas e bares à beira-mar.',
    problema:
      'Chuveirão de piscina, ducha de jardim e área gourmet ficam ao ar livre, sobre solo de areia. O vento e os banhistas levam areia para os ralos externos, que ficam soterrados por dentro em pouco tempo.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'A Aruana abre a Zona de Expansão de Aracaju, entre a Avenida Melício Machado e a praia, com condomínios de casas e imóveis de veraneio. A vida ao ar livre, com piscina e ducha no quintal, concentra o problema nos ralos externos, que recebem areia o ano inteiro.',
    faq: [
      {
        q: 'O ralo da ducha da piscina entope toda semana. Tem solução definitiva?',
        a: 'Tem. Além de desobstruir o tubo, é preciso que exista uma caixa de areia antes da ligação com a rede e que ela seja esvaziada com regularidade.',
      },
      {
        q: 'Casa de veraneio fechada por meses pode entupir sem uso?',
        a: 'Pode. O fecho hídrico seca, a gordura que ficou no cano endurece e insetos e raízes ocupam a tubulação. Vale testar todos os pontos antes de receber hóspedes.',
      },
      {
        q: 'A Desentupidora SOS atende os condomínios da Aruana?',
        a: 'Sim. Atendemos casas, condomínios, pousadas e bares, 24 horas, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Mosqueiro',
    em: 'no Mosqueiro',
    regiao: 'Zona de Expansão',
    h1: 'Desentupimento no Mosqueiro, inclusive fins de semana e feriados',
    vizinhos: ['Aruana', 'Aeroporto', 'Santa Maria'],
    referencias: ['Rodovia dos Náufragos', 'Orla Pôr do Sol', 'Ponte Joel Silveira', 'Praia do Mosqueiro'],
    imovel: 'Casas de veraneio, sítios, condomínios de lazer e restaurantes de frutos do mar à margem do Rio Vaza-Barris.',
    problema:
      'Restaurantes que trabalham com fritura de peixe e mariscos lotam nos fins de semana e produzem em dois dias a gordura de uma semana. A caixa enche de sábado para domingo e a cozinha fica sem escoamento.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'O Mosqueiro é o bairro mais ao sul de Aracaju, no fim da Rodovia dos Náufragos, onde ficam a Orla Pôr do Sol e a Ponte Joel Silveira. O movimento de lazer se concentra em sábados, domingos e feriados, e as cozinhas dos restaurantes e das casas de veraneio recebem carga total justamente nesses dias.',
    faq: [
      {
        q: 'A caixa de gordura do restaurante pode ser limpa durante a semana para aguentar o fim de semana?',
        a: 'É o mais indicado. Com a caixa vazia e o ramal limpo antes do movimento, a cozinha atravessa os dias de pico sem risco de a pia parar.',
      },
      {
        q: 'Casca de camarão e escama de peixe entopem a pia?',
        a: 'Entopem. São resíduos rígidos que não se desfazem e ficam presos na gordura. O correto é reter tudo em uma peneira no ralo da cuba.',
      },
      {
        q: 'Vocês vão até o Mosqueiro em domingo e feriado?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, inclusive domingos e feriados, para residências e comércio.',
      },
    ],
  },
];
