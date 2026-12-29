// Bairros do Recife. Para adicionar um bairro, inclua um registro nesta lista.
// Cada bairro tem texto próprio. Só citar ruas e referências que existam de fato.
import type { BairroDados } from '../bairros';

export const recife: BairroDados[] = [
  // ---------------- ZONA SUL ----------------
  {
    nome: 'Boa Viagem',
    em: 'em Boa Viagem',
    regiao: 'Zona Sul',
    h1: 'Desentupidora em Boa Viagem 24 horas',
    vizinhos: ['Pina', 'Imbiribeira', 'Ipsep', 'Brasília Teimosa'],
    referencias: ['Avenida Boa Viagem', 'Avenida Conselheiro Aguiar', 'Avenida Engenheiro Domingos Ferreira', 'Rua dos Navegantes'],
    imovel: 'Edifícios residenciais altos, vários com mais de vinte andares, além de hotéis, flats e comércio nas avenidas paralelas à praia.',
    problema:
      'Em torres com dezenas de pavimentos, a coluna de gordura e a de esgoto recebem o despejo de todas as cozinhas e banheiros empilhados na mesma prumada. O depósito cresce nas curvas da base, perto do térreo, e a água retorna pelos apartamentos dos primeiros andares.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'Boa Viagem concentra a maior parte dos prédios altos do Recife. Da beira-mar até a Avenida Engenheiro Domingos Ferreira, passando pela Conselheiro Aguiar e pela Rua dos Navegantes, as quadras são ocupadas por torres residenciais, hotéis e flats. Com tantas unidades ligadas a poucas prumadas, a obstrução de coluna é um problema típico dos condomínios do bairro.',
    faq: [
      {
        q: 'Moro em andar baixo em Boa Viagem e a pia borbulha quando os vizinhos usam a cozinha. O que significa?',
        a: 'O borbulhar indica que a coluna de gordura está com a passagem reduzida. O ar preso entre a obstrução e a água que desce escapa pelo ponto mais próximo, que é a pia dos andares de baixo. Se nada for feito, o passo seguinte é o retorno de água.',
      },
      {
        q: 'Areia da praia entope o ralo do chuveiro?',
        a: 'Entope. A areia trazida no corpo e nas roupas assenta no fundo da caixa sifonada e no ramal. Junto com sabonete e cabelo, forma uma massa compacta que precisa ser removida com equipamento.',
      },
      {
        q: 'Vocês atendem prédios da beira-mar e das ruas internas de Boa Viagem de madrugada?',
        a: 'Sim. O atendimento em Boa Viagem é 24 horas, todos os dias, inclusive domingos e feriados, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Pina',
    em: 'no Pina',
    regiao: 'Zona Sul',
    h1: 'Desentupidora 24h no Pina',
    vizinhos: ['Boa Viagem', 'Brasília Teimosa', 'Imbiribeira', 'São José'],
    referencias: ['Avenida Herculano Bandeira', 'Avenida Antônio de Góes', 'Shopping RioMar'],
    imovel: 'Bares e restaurantes em casas adaptadas, edifícios residenciais e empresariais novos e casas mais antigas nas ruas internas.',
    problema:
      'Cozinhas de bares e restaurantes produzem gordura em volume muito maior que o de uma residência. Quando a caixa de gordura do estabelecimento enche, o excesso passa para o ramal e a pia da cozinha para de escoar em pleno funcionamento.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'O Pina fica entre Boa Viagem e o centro do Recife e mudou bastante nas últimas décadas. Ao longo da Avenida Herculano Bandeira e das ruas próximas funciona um polo de bares e restaurantes, enquanto a região da Avenida Antônio de Góes e do Shopping RioMar recebeu torres residenciais e empresariais. Onde há muita cozinha comercial, a caixa de gordura é o ponto que exige mais atenção.',
    faq: [
      {
        q: 'Como sei que a caixa de gordura do meu restaurante no Pina precisa de limpeza?',
        a: 'Os sinais são mau cheiro perto da caixa, pia escoando devagar mesmo com o sifão limpo e gordura aparecendo na tampa. Em cozinha comercial, o ideal é não esperar esses sinais e manter limpezas periódicas.',
      },
      {
        q: 'A limpeza da caixa de gordura pode ser feita com a casa fechada?',
        a: 'Pode. Como trabalhamos 24 horas, o serviço pode ser feito depois do fechamento ou antes da abertura, sem atrapalhar o movimento.',
      },
      {
        q: 'Vocês atendem os prédios perto do RioMar e as casas das ruas internas do Pina?',
        a: 'Sim. Atendemos todo o Pina, em imóveis residenciais e comerciais, a qualquer hora.',
      },
    ],
  },
  {
    nome: 'Brasília Teimosa',
    em: 'em Brasília Teimosa',
    regiao: 'Zona Sul',
    h1: 'Desentupimento em Brasília Teimosa a qualquer hora',
    vizinhos: ['Pina', 'Boa Viagem', 'São José'],
    referencias: ['Avenida Brasília Formosa', 'Rua Arabaiana', 'Rua Albacora'],
    imovel: 'Casas geminadas em lotes estreitos, muitas com mais de um pavimento, e bares de peixe e frutos do mar na orla.',
    problema:
      'O preparo de peixe frito e de frutos do mar manda para a pia óleo, escamas e pedaços de casca. Esse material se junta dentro do sifão e do ramal, que nas casas do bairro costuma ser curto e de pouca inclinação.',
    servico: 'desentupimento-de-pia',
    abertura:
      'Brasília Teimosa ocupa a ponta de terra entre o Pina e a entrada do porto, com ruas que levam nomes de peixes, como Arabaiana e Albacora. As casas são coladas umas às outras, em terrenos pequenos, e a orla da Avenida Brasília Formosa reúne bares conhecidos pelos pratos de frutos do mar. A cozinha, tanto em casa quanto no comércio, é o lugar onde os entupimentos costumam começar.',
    faq: [
      {
        q: 'Escama e casca de camarão entopem a pia?',
        a: 'Sim. Esses resíduos não se desfazem na água. Eles ficam presos no sifão e nas curvas do cano e seguram a gordura que desce depois, até fechar a passagem.',
      },
      {
        q: 'Minha casa foi ampliada para cima e agora a pia do térreo demora a escoar. Tem relação?',
        a: 'Pode ter. Quando novos pontos de água são ligados ao mesmo ramal antigo, o volume aumenta e qualquer depósito de gordura que já existia passa a fazer diferença. A desobstrução do ramal inteiro resolve.',
      },
      {
        q: 'A equipe entra nas ruas estreitas de Brasília Teimosa?',
        a: 'Sim. Atendemos todas as ruas do bairro, 24 horas por dia, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Imbiribeira',
    em: 'na Imbiribeira',
    regiao: 'Zona Sul',
    h1: 'Desentupidora na Imbiribeira: atendimento 24 horas',
    vizinhos: ['Boa Viagem', 'Ipsep', 'Pina', 'Afogados', 'Ibura'],
    referencias: ['Avenida Marechal Mascarenhas de Morais', 'Lagoa do Araçá', 'Ginásio Geraldão'],
    imovel: 'Galpões, concessionárias, lojas e empresas ao longo da avenida principal, com casas e prédios residenciais nas ruas internas.',
    problema:
      'Galpões e lojas têm telhados e pátios extensos, que recolhem muita água em pouco tempo. Se as calhas, os condutores e as caixas de areia estão com folhas e sedimento, a chuva não tem para onde ir e alaga o pátio ou entra no imóvel.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'A Imbiribeira é atravessada pela Avenida Marechal Mascarenhas de Morais, caminho entre o centro, o aeroporto e a Zona Sul. A avenida é ocupada por concessionárias, galpões e empresas, e as ruas internas, perto da Lagoa do Araçá e do Geraldão, são residenciais. O terreno é baixo e plano, e a drenagem dos imóveis precisa estar livre para dar conta das chuvas fortes do Recife.',
    faq: [
      {
        q: 'O pátio da minha empresa na Imbiribeira alaga em qualquer chuva. É entupimento?',
        a: 'Na maioria das vezes, sim. Canaletas, grelhas e caixas de areia acumulam terra, folhas e lixo miúdo. Com a seção do tubo reduzida, a água empoça mesmo em chuva moderada.',
      },
      {
        q: 'Qual a diferença entre limpar a calha e desentupir a rede pluvial?',
        a: 'Limpar a calha retira o que está à vista. Desentupir a rede é desobstruir os condutores verticais e a tubulação enterrada que leva a água até a rua, onde a sujeira se acumula sem ninguém ver.',
      },
      {
        q: 'Vocês atendem empresas da Mascarenhas de Morais fora do horário comercial?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e o serviço pode ser feito à noite ou no fim de semana.',
      },
    ],
  },
  {
    nome: 'Ipsep',
    em: 'no Ipsep',
    regiao: 'Zona Sul',
    h1: 'Desentupidora no Ipsep, 24 horas por dia',
    vizinhos: ['Imbiribeira', 'Boa Viagem', 'Ibura', 'Areias', 'Estância'],
    referencias: ['Avenida Recife', 'Rua Jean Émile Favre'],
    imovel: 'Casas de conjunto residencial antigo, muitas reformadas e ampliadas, com comércio de bairro nas vias principais.',
    problema:
      'Nas casas de conjunto, o vaso sanitário é ligado a um ramal de esgoto antigo, de diâmetro pequeno e pouca queda. Papel em excesso, lenço umedecido e absorvente param nesse trecho e o vaso enche em vez de esvaziar.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'O Ipsep nasceu como conjunto residencial e ainda guarda o traçado de ruas com casas de mesmo padrão, hoje bastante modificadas por reformas. A Avenida Recife e a Rua Jean Émile Favre concentram o comércio e o trânsito. Em imóveis que ganharam banheiros novos sem que a tubulação original fosse trocada, o vaso sanitário entupido é uma ocorrência previsível.',
    faq: [
      {
        q: 'O vaso do banheiro novo funciona, mas o do banheiro antigo entope sempre. Por quê?',
        a: 'O banheiro antigo provavelmente está ligado ao trecho original do ramal, mais estreito e com crosta. O banheiro novo pode ter saída própria ou tubo de PVC mais largo. A solução é desobstruir o trecho antigo em toda a extensão.',
      },
      {
        q: 'Posso usar arame ou soda cáustica no vaso?',
        a: 'Não é recomendável. O arame risca a louça e pode empurrar o objeto para mais longe. A soda cáustica esquenta, pode trincar o vaso e ainda coloca em risco quem for mexer depois.',
      },
      {
        q: 'Atendem o Ipsep em domingos e feriados?',
        a: 'Sim. O atendimento no Ipsep é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Ibura',
    em: 'no Ibura',
    regiao: 'Zona Sul',
    h1: 'Desentupimento de esgoto e ralos no Ibura',
    vizinhos: ['Ipsep', 'Imbiribeira', 'Boa Viagem', 'Jordão', 'Cohab'],
    referencias: ['Avenida Dois Rios', 'Lagoa Encantada'],
    imovel: 'Casas em terrenos compartilhados por mais de uma família, pequenos comércios e conjuntos habitacionais, em áreas planas e de morro.',
    problema:
      'É comum que duas ou três casas do mesmo terreno despejem em um único ramal de esgoto. O volume ultrapassa o que o tubo comporta, o depósito se forma nas caixas de inspeção e o esgoto volta pelo ralo da casa mais baixa.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'O Ibura é um dos bairros mais populosos da Zona Sul do Recife. A Avenida Dois Rios reúne o comércio e dá acesso às ruas residenciais e a localidades como a Lagoa Encantada. Muitas casas foram ampliadas aos poucos, com puxadinhos e casas de fundos ligados à mesma saída de esgoto, e isso sobrecarrega a tubulação.',
    faq: [
      {
        q: 'O esgoto volta no ralo do quintal quando alguém dá descarga na casa dos fundos. O que está acontecendo?',
        a: 'O ramal que atende as duas casas está obstruído depois do ponto onde elas se encontram. A descarga não consegue seguir para a rua e sai pelo ralo mais baixo. É preciso desentupir o ramal até a ligação com a rede.',
      },
      {
        q: 'Em casa de morro o esgoto entope menos por causa da descida?',
        a: 'Nem sempre. A inclinação ajuda a água a correr, mas se ela corre rápido demais deixa o material sólido para trás. Além disso, raízes e terra entram pelas emendas dos tubos em terreno inclinado.',
      },
      {
        q: 'Vocês atendem todas as áreas do Ibura?',
        a: 'Sim. Atendemos casas, comércios e conjuntos do Ibura 24 horas, inclusive domingos e feriados.',
      },
    ],
  },

  // ---------------- CENTRO ----------------
  {
    nome: 'Boa Vista',
    em: 'na Boa Vista',
    regiao: 'Centro',
    h1: 'Desentupidora na Boa Vista, centro do Recife',
    vizinhos: ['Santo Amaro', 'Santo Antônio', 'Derby', 'Ilha do Leite', 'Paissandu'],
    referencias: ['Avenida Conde da Boa Vista', 'Rua do Hospício', 'Rua da Imperatriz', 'Mercado da Boa Vista'],
    imovel: 'Sobrados e casarões antigos divididos em lojas, pensões e salas, ao lado de edifícios residenciais e comerciais de várias épocas.',
    problema:
      'Sobrados antigos repartidos em vários cômodos, cada um com seu banheiro ou sua pia, continuam ligados a um ramal de esgoto de manilha de barro pensado para uma família. As juntas se deslocam, o tubo perde seção e o esgoto retorna no térreo.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'A Boa Vista é um dos bairros centrais mais movimentados do Recife. A Avenida Conde da Boa Vista é corredor de ônibus e de comércio, e ruas como a do Hospício e a da Imperatriz guardam sobrados de outras épocas, hoje ocupados por lojas, pensões, cursos e bares. Tubulação antiga com uso muito acima do previsto é a combinação que explica a maior parte dos entupimentos da área.',
    faq: [
      {
        q: 'Meu ponto comercial fica no térreo de um sobrado na Boa Vista e o esgoto volta pelo ralo. De onde vem?',
        a: 'O térreo é o ponto mais baixo do imóvel. Quando o ramal entope perto da saída para a rua, tudo o que os pavimentos de cima despejam aparece primeiro ali. A desobstrução precisa alcançar o trecho até a calçada.',
      },
      {
        q: 'Tubo de manilha antigo pode ser desentupido sem quebrar o piso?',
        a: 'Na maioria dos casos, sim. O equipamento entra pelas caixas de inspeção ou por um ponto de acesso existente e percorre o tubo por dentro. Quebrar só é cogitado quando o cano está desabado.',
      },
      {
        q: 'Vocês atendem a Boa Vista à noite, quando o comércio já fechou?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Santo Amaro',
    em: 'em Santo Amaro',
    regiao: 'Centro',
    h1: 'Desentupidora em Santo Amaro, Recife',
    vizinhos: ['Boa Vista', 'Espinheiro', 'Campo Grande', 'Santo Antônio'],
    referencias: ['Avenida Cruz Cabugá', 'Rua da Aurora', 'Cemitério de Santo Amaro'],
    imovel: 'Prédios comerciais, repartições e empresas nas avenidas, casarões na Rua da Aurora e casas simples nas ruas internas.',
    problema:
      'O bairro é baixo e fica junto ao rio. Ralos de piso de térreos, garagens e áreas de serviço recebem terra, folhas e resíduos de lavagem, e a caixa sifonada vai fechando até a água ficar parada sobre o piso.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'Santo Amaro se estende da Rua da Aurora, na margem do Capibaribe, até a Avenida Cruz Cabugá, saída do centro em direção a Olinda. O bairro mistura sedes de empresas, repartições, o Cemitério de Santo Amaro e ruas residenciais de casas térreas. Em terreno tão plano e próximo da água, ralo que escoa mal é sinal para agir antes da próxima chuva.',
    faq: [
      {
        q: 'O ralo da garagem do prédio em Santo Amaro não dá vazão. O que pode estar dentro dele?',
        a: 'Em garagem, o ralo recebe areia dos pneus, folhas, pontas de cigarro e óleo. Tudo isso decanta na caixa e no primeiro trecho do tubo. A limpeza da grelha não basta: é preciso desobstruir o ramal.',
      },
      {
        q: 'Mau cheiro saindo do ralo é entupimento?',
        a: 'Pode ser. O cheiro aparece quando há material parado em decomposição dentro da caixa sifonada ou quando o fecho de água secou. Se o ralo também escoa devagar, a causa provável é obstrução.',
      },
      {
        q: 'Atendem empresas da Cruz Cabugá e imóveis da Rua da Aurora?',
        a: 'Sim. Atendemos imóveis comerciais e residenciais de Santo Amaro a qualquer hora, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Santo Antônio',
    em: 'em Santo Antônio',
    regiao: 'Centro',
    h1: 'Desentupimento de canos em Santo Antônio',
    vizinhos: ['São José', 'Boa Vista', 'Santo Amaro', 'Bairro do Recife'],
    referencias: ['Avenida Guararapes', 'Praça da República', 'Rua Nova', 'Avenida Dantas Barreto'],
    imovel: 'Edifícios comerciais antigos de vários andares, lojas de rua, igrejas e prédios públicos.',
    problema:
      'Os edifícios de escritórios do bairro têm tubulação de ferro fundido com muitas décadas de uso. A ferrugem interna cria uma superfície áspera que segura papel e resíduos, e o diâmetro útil do cano diminui ano a ano.',
    servico: 'desentupimento-de-cano',
    abertura:
      'Santo Antônio é o bairro dos prédios públicos e do comércio tradicional do centro do Recife. Na Avenida Guararapes e na Dantas Barreto estão edifícios comerciais erguidos em meados do século passado, e a Rua Nova segue como rua de lojas. Quase tudo aqui é de uso comercial, com banheiros coletivos e copas servidos por canos antigos.',
    faq: [
      {
        q: 'O banheiro do andar inteiro entupiu no prédio comercial. O problema é no andar ou no edifício?',
        a: 'Se só um andar foi afetado, a obstrução está no ramal horizontal daquele pavimento. Se dois ou mais andares apresentam retorno, o entupimento está na prumada. A verificação no local define o ponto.',
      },
      {
        q: 'Cano de ferro antigo aguenta a máquina de desentupir?',
        a: 'Aguenta, desde que o serviço seja feito com a ferramenta adequada ao diâmetro e ao estado do tubo. O técnico avalia a tubulação antes de escolher o equipamento.',
      },
      {
        q: 'O atendimento em Santo Antônio funciona no fim de semana, com o centro vazio?',
        a: 'Funciona. Atendemos 24 horas, todos os dias, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'São José',
    em: 'em São José',
    regiao: 'Centro',
    h1: 'Desentupidora 24 horas em São José',
    vizinhos: ['Santo Antônio', 'Brasília Teimosa', 'Pina', 'Afogados'],
    referencias: ['Mercado de São José', 'Pátio de São Pedro', 'Avenida Dantas Barreto', 'Rua Imperial'],
    imovel: 'Sobrados estreitos e compridos com loja no térreo e depósito em cima, comércio popular, bares e restaurantes.',
    problema:
      'Nos sobrados estreitos, o ramal de esgoto corre por baixo de toda a extensão do imóvel, da cozinha nos fundos até a rua. É um trecho longo, antigo e de pouca queda, onde gordura e resíduos se depositam até o esgoto voltar.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'São José é o bairro do comércio popular do Recife. Em volta do Mercado de São José e do Pátio de São Pedro, as ruas são tomadas por lojas, barracas, bares e restaurantes instalados em sobrados antigos. O movimento intenso de gente durante o dia pesa sobre uma tubulação de esgoto que, em muitos imóveis, nunca foi substituída.',
    faq: [
      {
        q: 'Meu restaurante perto do Pátio de São Pedro tem esgoto voltando no ralo da cozinha. Por onde começar?',
        a: 'Pela caixa de gordura e pela caixa de inspeção, se existirem. Em sobrado antigo, é comum que estejam cobertas pelo piso. Localizado o acesso, o ramal é desobstruído no sentido da rua.',
      },
      {
        q: 'A loja fica fechada à noite. O esgoto entupido pode esperar até o dia seguinte?',
        a: 'Não convém. O esgoto parado continua recebendo o que vem dos vizinhos de parede ou dos pavimentos de cima e pode transbordar com o imóvel fechado, atingindo a mercadoria.',
      },
      {
        q: 'Vocês atendem nas ruas de comércio de São José em horário de movimento?',
        a: 'Sim. Atendemos a qualquer hora do dia ou da noite, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Ilha do Leite',
    em: 'na Ilha do Leite',
    regiao: 'Centro',
    h1: 'Hidrojateamento e desentupimento na Ilha do Leite',
    vizinhos: ['Paissandu', 'Boa Vista', 'Derby', 'Ilha do Retiro'],
    referencias: ['Rua Francisco Alves', 'Rua Frei Matias Teves', 'Rua Senador José Henrique', 'Praça Miguel de Cervantes'],
    imovel: 'Edifícios empresariais, clínicas, laboratórios e hospitais do polo médico, com alguns prédios residenciais.',
    problema:
      'Prédios de clínicas e consultórios têm dezenas de banheiros e pias em uso contínuo. A rede interna recebe papel-toalha, resíduos de limpeza e gordura de copas e lanchonetes, e a tubulação horizontal do subsolo perde vazão em toda a extensão.',
    servico: 'hidrojateamento',
    abertura:
      'A Ilha do Leite reúne boa parte do polo médico do Recife. Ruas como a Francisco Alves, a Frei Matias Teves e a Senador José Henrique são ocupadas por empresariais, clínicas e laboratórios que funcionam o dia todo. Em edifícios desse porte, a desobstrução pontual resolve a emergência, e a limpeza das redes com jato de água em alta pressão devolve a capacidade original do tubo.',
    faq: [
      {
        q: 'Em que situação o hidrojateamento é indicado para um empresarial?',
        a: 'Quando os entupimentos se repetem em pontos diferentes do prédio. Isso mostra que a tubulação coletora está com depósito em toda a parede interna, e só a lavagem com alta pressão remove essa camada.',
      },
      {
        q: 'O serviço pode ser feito sem interromper o atendimento das clínicas?',
        a: 'Pode ser programado para a noite ou para o fim de semana, quando o prédio está com menos uso. Trabalhamos 24 horas, todos os dias.',
      },
      {
        q: 'Atendem emergências em consultórios e laboratórios da Ilha do Leite?',
        a: 'Sim. Vaso, pia ou ralo entupido em sala comercial é atendido na hora, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Paissandu',
    em: 'no Paissandu',
    regiao: 'Centro',
    h1: 'Desentupidora no Paissandu: limpeza de redes e emergências',
    vizinhos: ['Ilha do Leite', 'Derby', 'Boa Vista', 'Madalena'],
    referencias: ['Avenida Governador Agamenon Magalhães', 'Rua do Paissandu', 'Real Hospital Português'],
    imovel: 'Hospitais, clínicas e edifícios de consultórios, com prédios residenciais e alguns casarões remanescentes.',
    problema:
      'Cozinhas de grande porte, refeitórios e lanchonetes de prédios de saúde lançam gordura continuamente na rede. O material adere à parede dos tubos enterrados e das caixas de passagem, e o desentupimento comum abre só um canal no meio do depósito.',
    servico: 'hidrojateamento',
    abertura:
      'O Paissandu é um bairro pequeno, encostado na Avenida Governador Agamenon Magalhães, conhecido por abrigar o Real Hospital Português e outras unidades de saúde. O entorno tem clínicas, estacionamentos, restaurantes que atendem acompanhantes e funcionários, e prédios residenciais. Redes que não podem parar pedem limpeza completa, feita com jato de água em alta pressão.',
    faq: [
      {
        q: 'Qual a diferença entre desentupir e hidrojatear uma tubulação?',
        a: 'O desentupimento rompe a obstrução e libera a passagem. O hidrojateamento lava a parede interna do tubo com água em alta pressão e retira a gordura e o sedimento aderidos, o que adia o retorno do problema.',
      },
      {
        q: 'O hidrojateamento serve para a rede de um prédio residencial?',
        a: 'Serve. É indicado para colunas, coletores de subsolo e redes de caixa de gordura de condomínios, principalmente quando há histórico de entupimentos repetidos.',
      },
      {
        q: 'Vocês atendem o Paissandu de madrugada?',
        a: 'Sim. O atendimento é 24 horas, inclusive domingos e feriados, para imóveis residenciais e comerciais.',
      },
    ],
  },

  // ---------------- ZONA NORTE ----------------
  {
    nome: 'Derby',
    em: 'no Derby',
    regiao: 'Zona Norte',
    h1: 'Desentupidora no Derby 24 horas',
    vizinhos: ['Graças', 'Boa Vista', 'Madalena', 'Paissandu', 'Ilha do Leite'],
    referencias: ['Praça do Derby', 'Avenida Governador Agamenon Magalhães', 'Quartel do Derby'],
    imovel: 'Clínicas, colégios, cursos e escritórios em casas adaptadas e prédios comerciais, com edifícios residenciais nas ruas internas.',
    problema:
      'Banheiros de uso coletivo recebem papel-toalha, absorventes e outros objetos que não deveriam ir para o vaso. Em casas adaptadas para clínicas e cursos, a saída de esgoto é a de uma residência e não suporta esse tipo de descarte.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'O Derby se organiza em volta da Praça do Derby e do quartel da Polícia Militar, junto à Avenida Governador Agamenon Magalhães. Várias casas antigas do bairro foram convertidas em clínicas, colégios e cursos, que recebem público o dia inteiro. Banheiro com muito uso e tubulação de casa é a origem dos vasos entupidos nesse tipo de imóvel.',
    faq: [
      {
        q: 'O vaso do banheiro de clientes entope toda semana. Há algo errado na instalação?',
        a: 'É provável que o ramal seja estreito ou tenha uma obstrução parcial que nunca foi removida por completo. Uma desobstrução até a caixa de inspeção, e não só no vaso, costuma encerrar a repetição.',
      },
      {
        q: 'Papel-toalha pode ser jogado no vaso?',
        a: 'Não. Esse papel é fabricado para aguentar umidade sem rasgar, ao contrário do papel higiênico. Dentro do cano ele forma buchas que travam na primeira curva do cano.',
      },
      {
        q: 'Atendem clínicas e colégios do Derby antes do horário de abertura?',
        a: 'Sim. Atendemos 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Graças',
    em: 'nas Graças',
    regiao: 'Zona Norte',
    h1: 'Desentupidora nas Graças, a qualquer hora do dia',
    vizinhos: ['Espinheiro', 'Aflitos', 'Derby', 'Jaqueira', 'Madalena'],
    referencias: ['Avenida Rui Barbosa', 'Rua das Graças', 'Rua Amélia', 'Rua das Pernambucanas'],
    imovel: 'Edifícios residenciais de padrão médio e alto, colégios, cafés e restaurantes em casas antigas.',
    problema:
      'Em apartamentos, a pia da cozinha recebe óleo de fritura, borra de café e restos de arroz e feijão. O sifão segura parte disso, e o restante gruda no ramal embutido na parede até a água ficar empoçada na cuba.',
    servico: 'desentupimento-de-pia',
    abertura:
      'As Graças são um bairro residencial arborizado da Zona Norte, cortado pela Avenida Rui Barbosa. Na Rua das Graças, na Rua Amélia e na Rua das Pernambucanas, prédios de apartamentos convivem com colégios, cafés e restaurantes instalados em casas antigas. Nos apartamentos e nas cozinhas comerciais, a pia é o ponto que mais sofre com gordura.',
    faq: [
      {
        q: 'Borra de café entope a pia?',
        a: 'Entope. A borra não se dissolve, assenta no fundo do sifão e do cano e se mistura com a gordura, formando uma pasta densa. O certo é descartar no lixo.',
      },
      {
        q: 'Limpei o sifão e a pia continua lenta. O que falta?',
        a: 'O sifão é só o primeiro trecho. Se a água continua demorando, o depósito está no ramal dentro da parede ou na ligação com a coluna do prédio, e exige equipamento para ser removido.',
      },
      {
        q: 'Vocês atendem apartamentos e restaurantes das Graças aos domingos?',
        a: 'Sim. O atendimento é 24 horas, inclusive domingos e feriados, residencial e comercial.',
      },
    ],
  },
  {
    nome: 'Espinheiro',
    em: 'no Espinheiro',
    regiao: 'Zona Norte',
    h1: 'Limpeza de caixa de gordura e desentupimento no Espinheiro',
    vizinhos: ['Graças', 'Aflitos', 'Encruzilhada', 'Santo Amaro', 'Rosarinho'],
    referencias: ['Rua do Espinheiro', 'Rua da Hora', 'Avenida João de Barros', 'Rua Conselheiro Portela'],
    imovel: 'Prédios residenciais, casarões transformados em restaurantes, bares e lojas, e edifícios de escritórios.',
    problema:
      'Restaurantes instalados em casarões usam a caixa de gordura original da casa, pequena para uma cozinha profissional. Ela satura em pouco tempo, a gordura segue para o esgoto e o cheiro chega ao salão.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'O Espinheiro tem ruas residenciais e, ao mesmo tempo, um dos conjuntos de bares e restaurantes mais procurados da Zona Norte, espalhado pela Rua da Hora, pela Rua do Espinheiro e pelas transversais até a Avenida João de Barros. Muitos funcionam em casarões adaptados, e a caixa de gordura desses imóveis raramente foi pensada para o volume atual.',
    faq: [
      {
        q: 'De quanto em quanto tempo um restaurante deve limpar a caixa de gordura?',
        a: 'Depende do volume de refeições e do tamanho da caixa. Cozinhas com fritura diária enchem a caixa em poucas semanas. O critério prático é limpar antes que a camada de gordura alcance a saída.',
      },
      {
        q: 'O prédio onde moro no Espinheiro tem cheiro de gordura na garagem. De onde vem?',
        a: 'Normalmente da caixa de gordura coletiva, que fica no térreo ou no subsolo. Quando ela está cheia ou com a tampa mal vedada, o cheiro se espalha pela garagem.',
      },
      {
        q: 'Vocês atendem bares da Rua da Hora depois da meia-noite?',
        a: 'Sim. Trabalhamos 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Aflitos',
    em: 'nos Aflitos',
    regiao: 'Zona Norte',
    h1: 'Desentupidora nos Aflitos: prédios e casas',
    vizinhos: ['Graças', 'Espinheiro', 'Jaqueira', 'Rosarinho', 'Tamarineira'],
    referencias: ['Avenida Conselheiro Rosa e Silva', 'Estádio dos Aflitos', 'Rua Carneiro Vilela'],
    imovel: 'Edifícios residenciais de muitos andares, com poucas casas restantes e comércio de bairro na avenida.',
    problema:
      'A coluna de esgoto de um prédio alto recebe as descargas de todos os banheiros alinhados. Objetos descartados em qualquer andar descem e travam no pé da coluna, e o retorno aparece no vaso ou no ralo do primeiro pavimento.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'Os Aflitos são um bairro pequeno e quase todo residencial, conhecido pelo estádio do Náutico. A Avenida Conselheiro Rosa e Silva faz a ligação com os bairros vizinhos, e ruas como a Carneiro Vilela são ocupadas por edifícios de apartamentos. Para síndicos e moradores de andares baixos, a coluna do prédio é a parte da instalação que merece acompanhamento.',
    faq: [
      {
        q: 'O ralo do banheiro do primeiro andar devolve água suja quando os de cima tomam banho. É a coluna?',
        a: 'Sim, é o comportamento típico de coluna de esgoto obstruída na base. A água dos andares superiores desce, encontra a barreira e sobe pelo ramal do apartamento mais baixo.',
      },
      {
        q: 'Dá para desentupir a coluna sem entrar em todos os apartamentos?',
        a: 'Geralmente sim. O acesso é feito pelo ponto de inspeção no térreo ou no subsolo, ou pelo apartamento onde o retorno acontece. Os demais não precisam ser abertos.',
      },
      {
        q: 'Em dia de jogo no Estádio dos Aflitos vocês conseguem atender?',
        a: 'Sim. O atendimento nos Aflitos é 24 horas, todos os dias, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Jaqueira',
    em: 'na Jaqueira',
    regiao: 'Zona Norte',
    h1: 'Desentupimento de coluna e emergências na Jaqueira',
    vizinhos: ['Graças', 'Aflitos', 'Parnamirim', 'Tamarineira', 'Santana'],
    referencias: ['Parque da Jaqueira', 'Avenida Rui Barbosa', 'Rua do Futuro'],
    imovel: 'Torres residenciais de alto padrão em volta do parque, com apartamentos amplos e várias cozinhas e áreas de serviço por prumada.',
    problema:
      'Apartamentos grandes têm cozinha, copa, área gourmet e lavanderia despejando na mesma coluna. O sabão em pó e a gordura reagem dentro do tubo e formam uma massa dura, que reduz o diâmetro e provoca retorno de espuma nos andares baixos.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'A Jaqueira cresceu em torno do Parque da Jaqueira, entre a Avenida Rui Barbosa e a Rua do Futuro. O bairro é formado quase só por torres residenciais de muitos andares, com apartamentos de planta ampla. Quanto mais pontos de água por unidade, maior a carga sobre cada coluna do edifício.',
    faq: [
      {
        q: 'Sai espuma pelo ralo da área de serviço do meu apartamento na Jaqueira. O que causa isso?',
        a: 'A espuma das máquinas de lavar dos andares de cima não encontra passagem livre na coluna e escapa pelo ralo mais próximo. É um aviso de obstrução parcial, que tende a piorar.',
      },
      {
        q: 'Sabão em pó em excesso prejudica a tubulação?',
        a: 'Prejudica. O sabão que não se dissolve se combina com a gordura e endurece na parede do cano. Usar a dose indicada e preferir sabão líquido reduz o depósito.',
      },
      {
        q: 'Vocês atendem condomínios próximos ao Parque da Jaqueira à noite?',
        a: 'Sim. Atendemos 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Parnamirim',
    em: 'em Parnamirim',
    regiao: 'Zona Norte',
    h1: 'Desentupidora em Parnamirim, Zona Norte do Recife',
    vizinhos: ['Casa Forte', 'Jaqueira', 'Tamarineira', 'Santana', 'Casa Amarela'],
    referencias: ['Avenida Dezessete de Agosto', 'Rua Desembargador Góis Cavalcanti', 'Avenida Parnamirim'],
    imovel: 'Prédios residenciais, padarias, lanchonetes, restaurantes e lojas em um bairro de uso misto.',
    problema:
      'Padarias, lanchonetes e apartamentos despejam na pia massa, farinha, gordura e restos de alimento. A farinha molhada vira uma cola que fixa os outros resíduos na parede do cano e fecha o ramal da cozinha.',
    servico: 'desentupimento-de-pia',
    abertura:
      'Parnamirim liga as Graças e a Jaqueira a Casa Forte. A Avenida Dezessete de Agosto começa aqui, e a Rua Desembargador Góis Cavalcanti e a Avenida Parnamirim concentram padarias, restaurantes, academias e serviços, cercados por edifícios residenciais. É um bairro de muita cozinha em funcionamento, doméstica e comercial.',
    faq: [
      {
        q: 'Farinha e massa crua podem ir pelo ralo da pia?',
        a: 'Não devem. Em contato com a água, a farinha forma uma pasta que endurece dentro do cano e prende gordura e restos de comida. Raspe as sobras para o lixo antes de lavar.',
      },
      {
        q: 'A pia da cozinha e o tanque entopem ao mesmo tempo. É coincidência?',
        a: 'Não. Quando dois pontos próximos param juntos, a obstrução está depois do encontro dos dois ramais, em um trecho comum. O desentupimento precisa chegar a esse ponto.',
      },
      {
        q: 'Atendem comércios da Dezessete de Agosto durante o expediente?',
        a: 'Sim. Atendemos a qualquer hora, inclusive domingos e feriados, em imóveis residenciais e comerciais.',
      },
    ],
  },
  {
    nome: 'Casa Forte',
    em: 'em Casa Forte',
    regiao: 'Zona Norte',
    h1: 'Desentupidora 24h em Casa Forte',
    vizinhos: ['Parnamirim', 'Poço da Panela', 'Santana', 'Casa Amarela', 'Apipucos'],
    referencias: ['Praça de Casa Forte', 'Avenida Dezessete de Agosto', 'Estrada das Ubaias'],
    imovel: 'Casarões e casas com jardim, edifícios residenciais de alto padrão e restaurantes em volta da praça.',
    problema:
      'Casas grandes e restaurantes do entorno da praça têm caixas de gordura enterradas no jardim ou no quintal, muitas vezes esquecidas. A gordura solidifica, a caixa perde a função e o resíduo passa direto para a tubulação de esgoto.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'Casa Forte é um dos bairros mais arborizados do Recife, com a Praça de Casa Forte no centro e a Avenida Dezessete de Agosto como eixo. Casarões antigos, prédios residenciais e restaurantes dividem as quadras até a Estrada das Ubaias. Em imóveis com quintal e cozinha de muito uso, a caixa de gordura precisa de limpeza regular para não comprometer o restante da rede.',
    faq: [
      {
        q: 'Não sei onde fica a caixa de gordura da minha casa em Casa Forte. Vocês localizam?',
        a: 'Sim. Em casas antigas, a caixa costuma estar sob o piso do quintal, sob o gramado ou coberta por reforma. A equipe identifica o trajeto do cano da cozinha e encontra a caixa.',
      },
      {
        q: 'Raiz de árvore atrapalha a caixa de gordura e o esgoto?',
        a: 'Atrapalha. As raízes procuram umidade e entram pelas frestas das caixas e das emendas dos tubos. Dentro do cano, formam uma trama que retém gordura e papel.',
      },
      {
        q: 'Vocês atendem os restaurantes da Praça de Casa Forte fora do horário de almoço e jantar?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Poço da Panela',
    em: 'no Poço da Panela',
    regiao: 'Zona Norte',
    h1: 'Desentupimento no Poço da Panela, em casas e casarões',
    vizinhos: ['Casa Forte', 'Santana', 'Apipucos', 'Parnamirim'],
    referencias: ['Estrada Real do Poço', 'Igreja de Nossa Senhora da Saúde'],
    imovel: 'Casario antigo, casas térreas com quintal arborizado e poucos edifícios.',
    problema:
      'A tubulação das casas antigas é de manilha de barro ou ferro, com emendas que se abrem com o tempo. Raízes das árvores dos quintais penetram por essas emendas e ocupam o interior do cano.',
    servico: 'desentupimento-de-cano',
    abertura:
      'O Poço da Panela mantém ruas calçadas, casas antigas e muito verde, às margens do Capibaribe. A Estrada Real do Poço e o entorno da Igreja de Nossa Senhora da Saúde formam o núcleo histórico do bairro. Em imóveis dessa idade, cercados de árvores grandes, o cano entupido por raiz ou por tubo desalinhado é o problema esperado.',
    faq: [
      {
        q: 'Como saber se o entupimento da minha casa é causado por raiz?',
        a: 'Os indícios são entupimentos que voltam a intervalos regulares, escoamento lento em toda a casa e árvores ou arbustos perto do trajeto do cano. A máquina de desentupir costuma trazer fiapos de raiz na ponta.',
      },
      {
        q: 'Depois de cortar a raiz dentro do cano, ela cresce de novo?',
        a: 'Pode crescer, porque a fresta por onde ela entrou continua lá. O desentupimento restabelece a vazão. Se o problema se repetir, vale avaliar a troca do trecho danificado.',
      },
      {
        q: 'Vocês atendem as ruas estreitas do Poço da Panela?',
        a: 'Sim. Atendemos todo o bairro 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Santana',
    em: 'em Santana',
    regiao: 'Zona Norte',
    h1: 'Desentupidora em Santana, perto do Parque Santana',
    vizinhos: ['Casa Forte', 'Parnamirim', 'Poço da Panela', 'Jaqueira', 'Torre'],
    referencias: ['Parque Santana', 'Rua Jorge Gomes de Sá'],
    imovel: 'Prédios residenciais e casas em um bairro pequeno, plano e arborizado, na margem do Rio Capibaribe.',
    problema:
      'Folhas das árvores enchem calhas, ralos de cobertura e grelhas de garagem. Como o bairro é baixo e fica ao lado do rio, a água da chuva precisa de tubulação desimpedida para sair, e qualquer obstrução causa alagamento no térreo.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'Santana é um bairro residencial pequeno, entre Casa Forte, Parnamirim e o Rio Capibaribe. O Parque Santana, na Rua Jorge Gomes de Sá, é a principal referência. Com muita arborização e terreno próximo ao nível do rio, a rede de água de chuva de casas e condomínios trabalha no limite durante o inverno recifense.',
    faq: [
      {
        q: 'A garagem do prédio em Santana enche de água quando chove forte. O que verificar?',
        a: 'As grelhas da rampa, as caixas de areia e o tubo que leva a água até a rua. Folhas e terra se acumulam nesses pontos. Se houver bomba de recalque, o poço dela também precisa estar limpo.',
      },
      {
        q: 'Com que frequência as calhas e os ralos de cobertura devem ser desobstruídos?',
        a: 'Em bairro arborizado, o ideal é verificar antes do período de chuvas e depois de ventanias. Quando a água transborda pela borda da calha, o condutor vertical já está obstruído.',
      },
      {
        q: 'Vocês atendem Santana em dias de chuva forte?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Apipucos',
    em: 'em Apipucos',
    regiao: 'Zona Norte',
    h1: 'Desentupidora em Apipucos 24 horas',
    vizinhos: ['Casa Forte', 'Poço da Panela', 'Dois Irmãos', 'Macaxeira'],
    referencias: ['Açude de Apipucos', 'Rua de Apipucos', 'Rua Dois Irmãos'],
    imovel: 'Casas amplas e casarões em terrenos grandes e arborizados, com alguns condomínios residenciais.',
    problema:
      'Quintais extensos, varandas e áreas de piscina têm muitos ralos de piso. Folhas, terra e frutos caídos entram pelas grelhas e se acumulam nas caixas sifonadas e nos ramais longos que cruzam o terreno.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'Apipucos fica no extremo da Zona Norte, em volta do Açude de Apipucos. A Rua de Apipucos e a Rua Dois Irmãos dão acesso a casas antigas e casarões em terrenos amplos, cobertos de árvores. Com tanta área externa, os ralos de quintal e de varanda recebem mais sujeira do que os de dentro de casa.',
    faq: [
      {
        q: 'O ralo do quintal empoça depois de qualquer chuva. Limpar a grelha resolve?',
        a: 'Só se a sujeira estiver na superfície. Quando a água continua parada com a grelha limpa, a terra e as folhas já estão compactadas na caixa ou no cano, e é preciso desobstruir com equipamento.',
      },
      {
        q: 'O ralo ao lado da piscina pode entupir com produtos de tratamento?',
        a: 'Os produtos em si não entopem, mas a água de lavagem do filtro carrega areia e resíduos, que se depositam no ramal. Folhas retiradas da piscina também não devem ser empurradas para o ralo.',
      },
      {
        q: 'Atendem casas da Rua de Apipucos e do entorno do açude?',
        a: 'Sim. Atendemos Apipucos inteiro, 24 horas por dia, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Casa Amarela',
    em: 'em Casa Amarela',
    regiao: 'Zona Norte',
    h1: 'Desentupidora em Casa Amarela: chegamos em 20 minutos',
    vizinhos: ['Tamarineira', 'Parnamirim', 'Casa Forte', 'Rosarinho', 'Macaxeira'],
    referencias: ['Estrada do Arraial', 'Mercado de Casa Amarela', 'Sítio da Trindade', 'Rua Padre Lemos'],
    imovel: 'Comércio de rua intenso, casas, pequenos prédios e vilas, em um dos bairros mais populosos da Zona Norte.',
    problema:
      'Em casas e pontos comerciais, o ralo do banheiro e o da área de serviço acumulam cabelo, fiapos de pano e resíduo de sabão. A caixa sifonada fecha aos poucos, até a água do banho subir no box.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'Casa Amarela tem vida de centro de bairro. O Mercado de Casa Amarela, a Estrada do Arraial e a Rua Padre Lemos concentram feira, lojas e serviços, e o Sítio da Trindade é o espaço público mais conhecido. Em volta, casas, vilas e pequenos edifícios abrigam muita gente, e os ralos de banheiro e de área de serviço são usados sem descanso.',
    faq: [
      {
        q: 'A água do chuveiro sobe no box antes de escoar. O ralo está entupido?',
        a: 'Está parcialmente obstruído. Cabelo e sabonete formam uma manta dentro da caixa sifonada. Retirar a grelha e limpar o que está ao alcance ajuda, mas o trecho seguinte do cano costuma estar comprometido também.',
      },
      {
        q: 'Jogar água quente ou desengordurante no ralo funciona?',
        a: 'Tem efeito limitado. Água quente amolece gordura, mas não desfaz cabelo nem fiapo. Produto químico forte pode danificar o tubo de PVC e a caixa sifonada.',
      },
      {
        q: 'Vocês atendem lojas próximas ao Mercado de Casa Amarela em dia de feira?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, para imóveis residenciais e comerciais.',
      },
    ],
  },
  {
    nome: 'Tamarineira',
    em: 'na Tamarineira',
    regiao: 'Zona Norte',
    h1: 'Desentupimento de cano na Tamarineira',
    vizinhos: ['Casa Amarela', 'Parnamirim', 'Jaqueira', 'Aflitos', 'Rosarinho'],
    referencias: ['Avenida Conselheiro Rosa e Silva', 'Rua Cônego Barata', 'Hospital Ulysses Pernambucano'],
    imovel: 'Edifícios residenciais construídos em épocas diferentes, casas antigas e comércio de bairro.',
    problema:
      'Prédios mais antigos passaram por reformas de cozinha e banheiro em cada apartamento, com trechos novos de PVC emendados em canos velhos. Nos pontos de emenda e nas mudanças de diâmetro, os resíduos param e o cano fecha.',
    servico: 'desentupimento-de-cano',
    abertura:
      'A Tamarineira fica entre os Aflitos e Casa Amarela, servida pela Avenida Conselheiro Rosa e Silva e pela Rua Cônego Barata. O bairro tem prédios residenciais de várias gerações e ainda algumas casas, além do Hospital Ulysses Pernambucano. Em edifícios com décadas de reformas sucessivas, a tubulação embutida guarda emendas que facilitam o entupimento.',
    faq: [
      {
        q: 'Reformei a cozinha e, meses depois, o cano começou a entupir. A obra pode ter causado?',
        a: 'Pode. Restos de argamassa, rejunte e massa corrida lavados na pia durante a obra endurecem dentro do tubo. Emendas mal alinhadas entre o cano novo e o antigo também criam degraus onde a sujeira prende.',
      },
      {
        q: 'Como o técnico descobre em que ponto o cano está entupido?',
        a: 'Pela combinação dos sintomas com o teste em cada ponto de água e pela distância que o cabo da máquina percorre até encontrar resistência. Assim se sabe se a obstrução está no ramal ou mais adiante.',
      },
      {
        q: 'Atendem a Tamarineira em feriados?',
        a: 'Sim. Atendemos 24 horas, inclusive domingos e feriados, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Rosarinho',
    em: 'no Rosarinho',
    regiao: 'Zona Norte',
    h1: 'Desentupidora no Rosarinho para condomínios e casas',
    vizinhos: ['Aflitos', 'Encruzilhada', 'Tamarineira', 'Espinheiro', 'Campo Grande'],
    referencias: ['Avenida Santos Dumont', 'Rua General Abreu e Lima', 'Avenida Norte'],
    imovel: 'Edifícios residenciais altos e recentes ao lado de casas e prédios baixos mais antigos.',
    problema:
      'Em condomínios novos e cheios, a coluna de gordura recebe desde o primeiro dia o despejo de dezenas de cozinhas. Sem limpeza programada, a camada de gordura engrossa em poucos anos e o retorno começa pelos apartamentos mais baixos.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'O Rosarinho passou por forte verticalização. Na Avenida Santos Dumont, na Rua General Abreu e Lima e nas ruas próximas à Avenida Norte, torres residenciais ocuparam o lugar de casas antigas. Prédio novo não está livre de entupimento: muita gente usando as mesmas prumadas produz depósito de gordura em pouco tempo.',
    faq: [
      {
        q: 'Meu prédio no Rosarinho tem poucos anos e a coluna de gordura já entupiu. Isso é normal?',
        a: 'Acontece. A idade do tubo importa menos do que a quantidade de gordura que ele recebe. Edifício com muitos apartamentos por prumada precisa de limpeza da coluna desde os primeiros anos.',
      },
      {
        q: 'O que o condomínio pode fazer para evitar o retorno de gordura nos andares baixos?',
        a: 'Manter a caixa de gordura coletiva limpa, orientar os moradores a não despejar óleo na pia e programar a desobstrução periódica das colunas, em vez de agir só na emergência.',
      },
      {
        q: 'Vocês atendem síndicos do Rosarinho de madrugada?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, para condomínios, casas e comércios.',
      },
    ],
  },
  {
    nome: 'Encruzilhada',
    em: 'na Encruzilhada',
    regiao: 'Zona Norte',
    h1: 'Desentupidora na Encruzilhada 24 horas',
    vizinhos: ['Rosarinho', 'Espinheiro', 'Campo Grande', 'Arruda', 'Hipódromo'],
    referencias: ['Mercado da Encruzilhada', 'Avenida João de Barros', 'Avenida Beberibe', 'Rua Doutor José Maria'],
    imovel: 'Mercado público, lanchonetes, restaurantes e lojas no largo e nas avenidas, com casas e prédios residenciais em volta.',
    problema:
      'Boxes de alimentação, lanchonetes e restaurantes populares fritam e cozinham o dia todo. As caixas de gordura, quando existem, são pequenas e enchem rápido, e a gordura endurecida trava a saída para o esgoto.',
    servico: 'limpeza-de-caixa-de-gordura',
    abertura:
      'A Encruzilhada é ponto de encontro de avenidas da Zona Norte: a João de Barros chega do Espinheiro e a Beberibe segue em direção ao Arruda. O Mercado da Encruzilhada e o comércio do entorno servem refeições desde cedo. Onde se cozinha em quantidade, a caixa de gordura é a primeira parte da instalação a pedir manutenção.',
    faq: [
      {
        q: 'Tenho uma lanchonete perto do Mercado da Encruzilhada e o cheiro de gordura está forte. O que fazer?',
        a: 'O cheiro indica caixa de gordura saturada. A limpeza retira a camada sólida e o lodo do fundo e deve ser acompanhada da desobstrução do tubo de saída, que normalmente está com a passagem reduzida.',
      },
      {
        q: 'Posso derreter a gordura da caixa com água fervente?',
        a: 'Não resolve. A gordura derrete, segue pelo cano e endurece de novo mais adiante, em um ponto de acesso mais difícil. O correto é a remoção física do material.',
      },
      {
        q: 'Vocês atendem a Encruzilhada antes da abertura do comércio?',
        a: 'Sim. Atendemos 24 horas, inclusive domingos e feriados, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Campo Grande',
    em: 'em Campo Grande',
    regiao: 'Zona Norte',
    h1: 'Desentupimento em Campo Grande, Recife',
    vizinhos: ['Encruzilhada', 'Arruda', 'Santo Amaro', 'Hipódromo', 'Torreão'],
    referencias: ['Estrada de Belém', 'Rua Odorico Mendes', 'Praça Campo Grande'],
    imovel: 'Casas térreas e sobrados, vilas, pequenos prédios e comércio ao longo da Estrada de Belém.',
    problema:
      'Em vilas e casas geminadas, os canos de esgoto e de água servida percorrem um corredor comum até a rua. Uma obstrução nesse trecho compartilhado afeta várias casas ao mesmo tempo.',
    servico: 'desentupimento-de-cano',
    abertura:
      'Campo Grande é um bairro residencial antigo da Zona Norte, entre a Encruzilhada e o Arruda. A Estrada de Belém e a Rua Odorico Mendes são as vias de maior movimento, e a Praça Campo Grande é a referência dos moradores. Predominam casas, sobrados e vilas, com tubulações que atravessam mais de um imóvel antes de chegar à rede pública.',
    faq: [
      {
        q: 'Moro em uma vila em Campo Grande e três casas ficaram com a pia e o ralo parados. Onde está o problema?',
        a: 'No cano coletor do corredor da vila, depois do ponto em que as casas se ligam a ele. A desobstrução é feita pela caixa de inspeção do corredor e atende todas as casas de uma vez.',
      },
      {
        q: 'Quem deve chamar a desentupidora quando o cano é compartilhado?',
        a: 'Qualquer morador afetado pode chamar. Como o trecho serve a mais de uma casa, o habitual é que os vizinhos combinem entre si a divisão do serviço.',
      },
      {
        q: 'Atendem na Estrada de Belém e nas ruas internas de Campo Grande à noite?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, em imóveis residenciais e comerciais.',
      },
    ],
  },
  {
    nome: 'Arruda',
    em: 'no Arruda',
    regiao: 'Zona Norte',
    h1: 'Desentupidora no Arruda: ralos, calhas e esgoto',
    vizinhos: ['Campo Grande', 'Encruzilhada', 'Água Fria', 'Ponto de Parada'],
    referencias: ['Estádio do Arruda', 'Avenida Beberibe', 'Canal do Arruda'],
    imovel: 'Casas térreas, sobrados com comércio na frente e oficinas, em terreno plano junto ao canal.',
    problema:
      'O bairro é baixo e drenado pelo Canal do Arruda. Quando calhas, ralos de quintal e a tubulação que leva a água de chuva até a rua estão obstruídos por lama e lixo miúdo, a água acumula dentro do lote a cada chuva forte.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'O Arruda é conhecido pelo estádio do Santa Cruz e pela Avenida Beberibe, que corta o bairro com lojas, oficinas e mercadinhos. As ruas residenciais são de casas térreas e sobrados, muitas próximas ao Canal do Arruda. Por ser área plana e baixa, o escoamento da chuva dentro de cada imóvel depende de ralos e tubos sem obstrução.',
    faq: [
      {
        q: 'Depois de uma chuva forte ficou lama dentro dos ralos do quintal. Precisa desentupir?',
        a: 'Precisa. A lama que entrou seca e endurece dentro da caixa e do cano. Na chuva seguinte, a passagem estará menor e a água vai demorar mais a baixar.',
      },
      {
        q: 'Posso ligar o ralo do quintal no cano de esgoto para a chuva escoar mais depressa?',
        a: 'Não. São redes separadas. Ligar a chuva ao esgoto sobrecarrega o ramal e faz o esgoto voltar pelos ralos e vasos justamente durante o temporal.',
      },
      {
        q: 'Vocês atendem o Arruda em dia de jogo e durante a chuva?',
        a: 'Sim. Atendemos 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },

  // ---------------- ZONA OESTE ----------------
  {
    nome: 'Madalena',
    em: 'na Madalena',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora na Madalena 24 horas',
    vizinhos: ['Torre', 'Derby', 'Ilha do Retiro', 'Prado', 'Graças'],
    referencias: ['Rua Real da Torre', 'Rua Benfica', 'Avenida Visconde de Albuquerque', 'Mercado da Madalena'],
    imovel: 'Edifícios residenciais de várias alturas, casarões antigos, bares, o mercado público e comércio de rua.',
    problema:
      'O bairro tem muitos prédios residenciais das últimas décadas, com colunas que já acumularam anos de gordura e sabão. A redução de diâmetro é gradual e só é percebida quando a pia do primeiro ou do segundo andar começa a devolver água.',
    servico: 'desentupimento-de-coluna',
    abertura:
      'A Madalena fica logo depois da ponte, no caminho do centro para a Zona Oeste. A Rua Real da Torre, a Rua Benfica e a Avenida Visconde de Albuquerque reúnem prédios residenciais, casarões, bares e o Mercado da Madalena. É um bairro que se verticalizou cedo, e muitos edifícios chegaram à idade em que as colunas precisam de desobstrução.',
    faq: [
      {
        q: 'A água da pia volta com gordura escura e cheiro forte. De onde vem isso?',
        a: 'Vem da coluna de gordura do prédio. O material escuro é gordura antiga que estava presa na parede do tubo e foi empurrada para o seu ramal porque a coluna está fechada mais abaixo.',
      },
      {
        q: 'Depois de desentupida, em quanto tempo a coluna volta a fechar?',
        a: 'Depende do número de apartamentos e dos hábitos de uso. Prédios que fazem a limpeza das colunas e da caixa de gordura de forma programada ficam longos períodos sem retorno.',
      },
      {
        q: 'Vocês atendem prédios da Rua Real da Torre e bares perto do Mercado da Madalena?',
        a: 'Sim. Atendemos imóveis residenciais e comerciais da Madalena, 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Torre',
    em: 'na Torre',
    regiao: 'Zona Oeste',
    h1: 'Desentupimento na Torre, do ralo ao esgoto',
    vizinhos: ['Madalena', 'Cordeiro', 'Zumbi', 'Santana', 'Graças'],
    referencias: ['Rua José Bonifácio', 'Rua Real da Torre', 'Rua Conde de Irajá'],
    imovel: 'Torres residenciais novas com área de lazer completa, ao lado de casas antigas e comércio de rua.',
    problema:
      'Condomínios com muitos apartamentos têm ralos em varandas, banheiros, áreas de serviço e áreas comuns. Resíduo de obra em prédios novos, cabelo e sabão em prédios habitados fecham a caixa sifonada e o ramal.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'A Torre foi bairro de casas e de fábrica e hoje é um dos que mais recebem edifícios residenciais na Zona Oeste. A Rua José Bonifácio, a Rua Real da Torre e a Rua Conde de Irajá mostram essa mistura de casas antigas, comércio e torres recém-entregues. Nos apartamentos, o ralo que não escoa é o primeiro sinal de que há resíduo parado na tubulação.',
    faq: [
      {
        q: 'Meu apartamento na Torre é novo e o ralo da varanda já não escoa. Qual o motivo?',
        a: 'Em imóvel recém-entregue ou recém-reformado, a causa mais provável é resto de obra: argamassa, rejunte e gesso lavados para dentro do ralo endurecem na caixa e no cano.',
      },
      {
        q: 'O ralo linear do banheiro entope mais do que o comum?',
        a: 'Ele tem uma calha longa e rasa, onde cabelo e sabonete se depositam com facilidade. Precisa de limpeza frequente da calha. Se mesmo limpo a água não desce, a obstrução está no tubo de saída.',
      },
      {
        q: 'Atendem condomínios da Torre à noite e nos fins de semana?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Ilha do Retiro',
    em: 'na Ilha do Retiro',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora na Ilha do Retiro, a qualquer hora',
    vizinhos: ['Madalena', 'Prado', 'Afogados', 'Ilha do Leite', 'Paissandu'],
    referencias: ['Estádio da Ilha do Retiro', 'Avenida Engenheiro Abdias de Carvalho', 'Avenida Sport Club do Recife'],
    imovel: 'Prédios residenciais, o clube e o estádio do Sport, empresas e casas, em terreno baixo próximo ao Capibaribe.',
    problema:
      'Em área baixa e cercada de água, a rede de chuva dos prédios tem pouca queda até a rua. Sedimento e folhas assentam nos tubos horizontais do térreo e do subsolo, e a garagem alaga quando a chuva aperta.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'A Ilha do Retiro leva o nome que identifica o estádio do Sport. O bairro fica entre a Madalena e Afogados, com acesso pela Avenida Engenheiro Abdias de Carvalho, e tem prédios residenciais, empresas e casas. Como o terreno é plano e vizinho do Rio Capibaribe, a drenagem dos imóveis precisa funcionar bem para a água da chuva sair.',
    faq: [
      {
        q: 'A água da chuva demora horas para baixar no estacionamento do prédio. É normal em área baixa?',
        a: 'Alguma lentidão pode ocorrer quando a rua também está cheia. Mas se a rua já secou e o estacionamento continua com água, a tubulação interna está obstruída e precisa ser limpa.',
      },
      {
        q: 'Caixa de areia cheia causa alagamento?',
        a: 'Causa. A caixa de areia existe para reter o sedimento antes do tubo. Quando enche, a areia passa adiante e se deposita no cano, que perde vazão.',
      },
      {
        q: 'Vocês atendem a Ilha do Retiro durante temporais?',
        a: 'Sim. Atendemos 24 horas, inclusive domingos e feriados, em prédios, casas e empresas.',
      },
    ],
  },
  {
    nome: 'Prado',
    em: 'no Prado',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora no Prado 24 horas',
    vizinhos: ['Madalena', 'Ilha do Retiro', 'Cordeiro', 'Afogados', 'Bongi'],
    referencias: ['Jockey Club de Pernambuco', 'Rua Carlos Gomes', 'Avenida Engenheiro Abdias de Carvalho'],
    imovel: 'Casas térreas com quintal, vilas, oficinas e lojas, e prédios residenciais mais recentes.',
    problema:
      'Casas com quintal, garagem e área de serviço descoberta têm ralos expostos a terra, folhas e água de lavagem de carro e de roupa. O sedimento assenta no ramal, que costuma ser longo e quase sem inclinação.',
    servico: 'desentupimento-de-ralo',
    abertura:
      'O Prado é um bairro de ruas tranquilas e casas antigas, conhecido pelo Jockey Club de Pernambuco, na Rua Carlos Gomes. A Avenida Engenheiro Abdias de Carvalho passa ao lado, com lojas, oficinas e faculdades. Nas casas de quintal, que ainda são maioria, os ralos externos trabalham com muita sujeira e pouca queda.',
    faq: [
      {
        q: 'O ralo da garagem entope depois que lavo o carro. O que desce por ele?',
        a: 'Areia, barro seco dos pneus e resíduo de cera e sabão. A areia é pesada e fica no fundo do cano. Com o tempo, forma uma camada que só sai com desobstrução mecânica ou jato de água.',
      },
      {
        q: 'O tanque de lavar roupa e o ralo do quintal transbordam juntos. Estão ligados?',
        a: 'Em casas antigas, é comum o tanque despejar na caixa sifonada do quintal. Se a caixa ou a saída dela está obstruída, a água do tanque sobe pelo ralo.',
      },
      {
        q: 'Atendem o Prado aos domingos?',
        a: 'Sim. O atendimento no Prado é 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Afogados',
    em: 'em Afogados',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora em Afogados para casas e comércio',
    vizinhos: ['Imbiribeira', 'Estância', 'Prado', 'Ilha do Retiro', 'São José'],
    referencias: ['Largo da Paz', 'Estrada dos Remédios', 'Mercado de Afogados', 'Avenida Sul'],
    imovel: 'Comércio popular denso, galpões, lojas com depósito e casas antigas nas ruas internas.',
    problema:
      'Lojas e galpões têm cobertura extensa e calçadas com muito lixo de rua. Embalagens, folhas e areia descem pelas calhas e pelas grelhas e entopem os condutores e a tubulação enterrada, e a água entra pelas portas.',
    servico: 'desentupimento-de-rede-pluvial',
    abertura:
      'Afogados é um dos centros de comércio popular do Recife. Em volta do Largo da Paz, do Mercado de Afogados e da Estrada dos Remédios, as lojas ocupam cada metro de calçada, e a Avenida Sul liga o bairro ao centro. O terreno é baixo, e nos dias de chuva forte o que protege a mercadoria é uma rede de águas pluviais desobstruída.',
    faq: [
      {
        q: 'A água da chuva desce pela parede da loja em vez de sair pela calha. O que aconteceu?',
        a: 'O condutor vertical está entupido. A calha enche, transborda pela borda e a água escorre pela fachada ou por dentro do forro. É preciso desobstruir o condutor e a caixa na base dele.',
      },
      {
        q: 'Lixo de rua pode entupir a tubulação do meu imóvel?',
        a: 'Pode. Sacos plásticos, copos e embalagens entram pelas grelhas da calçada e da entrada e param dentro do tubo. Manter as grelhas no lugar e limpas reduz o risco.',
      },
      {
        q: 'Vocês atendem o comércio de Afogados aos sábados e em véspera de feriado?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Estância',
    em: 'na Estância',
    regiao: 'Zona Oeste',
    h1: 'Desentupimento de cano e esgoto na Estância',
    vizinhos: ['Areias', 'Afogados', 'Jardim São Paulo', 'Ipsep', 'Jiquiá'],
    referencias: ['Avenida Recife', 'Avenida Doutor José Rufino', 'Rua Rocha Pombo'],
    imovel: 'Casas térreas e sobrados em ruas residenciais, com comércio e serviços nas duas avenidas.',
    problema:
      'Casas ampliadas ao longo dos anos têm canos de épocas e materiais diferentes ligados uns aos outros. Trechos com caimento invertido ou curvas fechadas demais retêm gordura, cabelo e papel até fechar a passagem.',
    servico: 'desentupimento-de-cano',
    abertura:
      'A Estância é um bairro residencial entre Afogados e Areias, atravessado pela Avenida Recife e pela Avenida Doutor José Rufino. Fora das avenidas, ruas como a Rocha Pombo são de casas e sobrados, muitos deles reformados mais de uma vez. Cada ampliação acrescentou canos à instalação original, e é nessas ligações que os entupimentos se formam.',
    faq: [
      {
        q: 'O cano entope sempre no mesmo lugar, mesmo depois de desentupido. Por quê?',
        a: 'Quando o ponto se repete, há um defeito físico ali: uma curva muito fechada, um trecho sem caimento ou uma emenda desalinhada. A desobstrução resolve a emergência e indica onde está o defeito.',
      },
      {
        q: 'Quando a máquina de desentupir é melhor que o desentupidor de borracha?',
        a: 'O desentupidor de borracha só funciona em obstruções próximas e moles. A máquina, com cabo de aço, alcança metros de cano e rompe material endurecido que a pressão manual não desloca.',
      },
      {
        q: 'Vocês atendem casas da Estância à noite?',
        a: 'Sim. Atendemos 24 horas, inclusive domingos e feriados, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Areias',
    em: 'em Areias',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora em Areias 24 horas',
    vizinhos: ['Estância', 'Jardim São Paulo', 'Ipsep', 'Barro', 'Caçote'],
    referencias: ['Avenida Doutor José Rufino', 'Avenida Recife'],
    imovel: 'Casas térreas, muitas com mais de uma moradia no lote, e comércio de bairro nas avenidas.',
    problema:
      'O bairro é plano e próximo ao Rio Tejipió. Com o terreno baixo, o ramal de esgoto das casas tem pouca inclinação até a rua, o material sólido não é arrastado e se acumula nas caixas de inspeção.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'Areias se estende ao longo da Avenida Doutor José Rufino, entre a Estância e o Barro, e é cortado pela Avenida Recife. O bairro é residencial, de casas térreas, com mercadinhos, padarias e oficinas nas vias principais. A proximidade do Rio Tejipió e a pouca declividade fazem do esgoto lento um problema recorrente nesse tipo de imóvel.',
    faq: [
      {
        q: 'O esgoto da minha casa em Areias volta quando chove muito. É entupimento ou é a rua?',
        a: 'Pode ser os dois. Se o retorno acontece só na chuva, a rede da rua pode estar sobrecarregada. Se o ramal da casa já está parcialmente obstruído, qualquer aumento de nível na rua provoca o retorno, e a desobstrução diminui o problema.',
      },
      {
        q: 'Para que serve a caixa de inspeção e por que ela precisa estar acessível?',
        a: 'Ela é o ponto de entrada para limpar o ramal de esgoto. Caixa coberta por piso ou por construção obriga a procurar outro acesso e torna o desentupimento mais demorado.',
      },
      {
        q: 'Atendem Areias de madrugada?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, para casas e comércios.',
      },
    ],
  },
  {
    nome: 'Jardim São Paulo',
    em: 'no Jardim São Paulo',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora no Jardim São Paulo: vaso, pia e esgoto',
    vizinhos: ['Areias', 'Estância', 'Barro', 'Curado', 'San Martin'],
    referencias: ['Avenida Liberdade', 'Avenida São Paulo', 'Praça de Jardim São Paulo'],
    imovel: 'Casas térreas e sobrados, pequenos prédios residenciais e comércio de bairro.',
    problema:
      'Em casas de família grande, com um ou dois banheiros para muita gente, o vaso sanitário recebe mais papel do que o ramal consegue levar. Brinquedos, cotonetes e fio dental completam a obstrução.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'O Jardim São Paulo é um bairro residencial da Zona Oeste, organizado em torno da Praça de Jardim São Paulo, da Avenida Liberdade e da Avenida São Paulo. As casas são, na maioria, térreas ou de dois pavimentos, ocupadas por famílias que moram ali há muito tempo. Com poucos banheiros para muitos moradores, o vaso sanitário é a peça da casa mais exposta a entupimento.',
    faq: [
      {
        q: 'Uma criança jogou um brinquedo no vaso. Dar descarga várias vezes ajuda?',
        a: 'Não. Cada descarga empurra o objeto para mais longe e pode fazer o vaso transbordar. O certo é parar de usar e chamar a desentupidora para retirar ou deslocar o objeto com a ferramenta adequada.',
      },
      {
        q: 'Fio dental e cotonete entopem mesmo sendo tão pequenos?',
        a: 'Entopem. O fio dental não se rompe e se enrosca em qualquer aspereza do cano, formando uma rede que segura papel. Os cotonetes ficam atravessados nas curvas.',
      },
      {
        q: 'Vocês atendem o Jardim São Paulo em feriados?',
        a: 'Sim. Atendemos 24 horas, inclusive domingos e feriados, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Cordeiro',
    em: 'no Cordeiro',
    regiao: 'Zona Oeste',
    h1: 'Hidrojateamento e desentupidora no Cordeiro',
    vizinhos: ['Torre', 'Iputinga', 'Prado', 'Zumbi', 'Engenho do Meio'],
    referencias: ['Avenida Caxangá', 'Avenida General San Martin', 'Parque de Exposições do Cordeiro'],
    imovel: 'Condomínios residenciais de vários blocos, casas, supermercados, postos e lojas na Avenida Caxangá.',
    problema:
      'Condomínios de vários blocos têm rede coletora longa, que passa por baixo de estacionamentos e jardins antes de chegar à rua. Gordura, areia e raízes se distribuem por toda essa extensão, e desentupir um ponto só não devolve a vazão.',
    servico: 'hidrojateamento',
    abertura:
      'O Cordeiro fica no trecho inicial da Avenida Caxangá, corredor de ônibus e de comércio da Zona Oeste, e tem a Avenida General San Martin como outra via importante. O Parque de Exposições do Cordeiro é a referência mais conhecida. O bairro reúne casas e muitos condomínios de blocos, cujas redes internas extensas são bem atendidas pelo hidrojateamento.',
    faq: [
      {
        q: 'O condomínio tem quatro blocos e as caixas de inspeção vivem cheias. O hidrojateamento resolve?',
        a: 'É o método indicado. O jato de alta pressão percorre a rede entre as caixas, solta a gordura e a areia aderidas e arrasta o material até o ponto de coleta. A rede volta a trabalhar com o diâmetro livre.',
      },
      {
        q: 'O hidrojateamento danifica tubos antigos?',
        a: 'A pressão é regulada conforme o material e o estado da tubulação. Em tubos íntegros, não há dano. Em redes muito deterioradas, o técnico avalia antes e ajusta o procedimento.',
      },
      {
        q: 'Atendem comércios da Avenida Caxangá e casas do Cordeiro em emergência?',
        a: 'Sim. O atendimento é 24 horas, todos os dias, residencial e comercial.',
      },
    ],
  },
  {
    nome: 'Iputinga',
    em: 'na Iputinga',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora na Iputinga 24 horas',
    vizinhos: ['Cordeiro', 'Engenho do Meio', 'Várzea', 'Caxangá', 'Monsenhor Fabrício'],
    referencias: ['Avenida Caxangá', 'Rua São Mateus', 'Estrada do Barbalho'],
    imovel: 'Casas térreas, vilas e pequenos prédios, com comércio na Avenida Caxangá e áreas próximas ao Rio Capibaribe.',
    problema:
      'Em casas com banheiro construído longe da saída de esgoto, o vaso depende de um ramal comprido. O papel perde força no caminho, para no meio do tubo e, descarga após descarga, forma um tampão.',
    servico: 'desentupimento-de-vaso-sanitario',
    abertura:
      'A Iputinga ocupa a faixa entre a Avenida Caxangá e o Rio Capibaribe, com acesso por vias como a Rua São Mateus e a Estrada do Barbalho. É um bairro de casas, vilas e pequenos conjuntos, onde muitos banheiros foram construídos nos fundos do terreno. A distância entre o vaso e a rede da rua explica boa parte dos entupimentos.',
    faq: [
      {
        q: 'O vaso do banheiro dos fundos esvazia devagar e faz barulho. O que indica?',
        a: 'Indica obstrução parcial no ramal. O barulho é o ar sendo puxado pela água que passa apertada. Se continuar em uso, o vaso tende a parar de vez.',
      },
      {
        q: 'Vaso com caixa acoplada entope mais que vaso com válvula?',
        a: 'A caixa acoplada libera menos água por descarga. Em ramal longo ou com pouca queda, esse volume pode não bastar para levar o papel até a rede, e o depósito se forma mais rápido.',
      },
      {
        q: 'Vocês atendem as ruas da Iputinga próximas ao rio?',
        a: 'Sim. Atendemos todo o bairro, 24 horas por dia, e chegamos em 20 minutos.',
      },
    ],
  },
  {
    nome: 'Engenho do Meio',
    em: 'no Engenho do Meio',
    regiao: 'Zona Oeste',
    h1: 'Desentupimento de pia e esgoto no Engenho do Meio',
    vizinhos: ['Iputinga', 'Cordeiro', 'Várzea', 'Cidade Universitária', 'Torrões'],
    referencias: ['Avenida Múcio Uchôa Cavalcanti', 'Rua Jornalista Luiz Jatobá'],
    imovel: 'Casas térreas, muitas divididas em quartos e quitinetes para estudantes, e pequenos comércios.',
    problema:
      'Casas divididas em várias moradias ganham uma pia de cozinha em cada unidade, todas ligadas ao ramal que servia a uma cozinha só. A gordura de várias panelas se soma e a pia mais distante da saída é a primeira a parar.',
    servico: 'desentupimento-de-pia',
    abertura:
      'O Engenho do Meio é vizinho da Cidade Universitária e, por isso, abriga muitos estudantes e funcionários do campus. Nas ruas residenciais, como a Jornalista Luiz Jatobá, e na Avenida Múcio Uchôa Cavalcanti, é comum encontrar casas adaptadas com quartos e quitinetes para aluguel. Mais cozinhas no mesmo imóvel significam mais gordura no mesmo cano.',
    faq: [
      {
        q: 'Alugo quitinetes em uma casa do Engenho do Meio e as pias entopem em sequência. O que fazer?',
        a: 'Desentupir uma pia por vez não resolve, porque o depósito está no ramal comum. É preciso desobstruir esse ramal até a caixa de gordura e verificar se a caixa comporta o uso atual.',
      },
      {
        q: 'Óleo de cozinha jogado na pia com água e detergente ainda causa problema?',
        a: 'Causa. O detergente dispersa o óleo por pouco tempo. Mais adiante, a gordura se separa de novo, esfria e gruda na parede do cano.',
      },
      {
        q: 'Atendem repúblicas e casas de aluguel no fim de semana?',
        a: 'Sim. O atendimento é 24 horas, inclusive domingos e feriados.',
      },
    ],
  },
  {
    nome: 'Várzea',
    em: 'na Várzea',
    regiao: 'Zona Oeste',
    h1: 'Desentupidora na Várzea, Zona Oeste do Recife',
    vizinhos: ['Iputinga', 'Engenho do Meio', 'Cidade Universitária', 'Caxangá'],
    referencias: ['Praça da Várzea', 'Avenida Afonso Olindense', 'Rua Azeredo Coutinho', 'Instituto Ricardo Brennand'],
    imovel: 'Casas antigas em lotes grandes e arborizados, casas de vila, repúblicas de estudantes e comércio em volta da praça.',
    problema:
      'Em lotes compridos, o esgoto percorre dezenas de metros de tubo antigo entre a casa e a rua, passando sob quintal com árvores. Raízes, terra e juntas abertas travam o fluxo, e o retorno surge no ralo ou no vaso.',
    servico: 'desentupimento-de-esgoto',
    abertura:
      'A Várzea é um dos bairros mais antigos e extensos do Recife, no limite oeste da cidade. A Praça da Várzea, a Avenida Afonso Olindense e a Rua Azeredo Coutinho formam o núcleo tradicional, e o Instituto Ricardo Brennand fica em área de mata do bairro. Casas velhas, terrenos fundos e muito verde formam o quadro em que o ramal de esgoto entope.',
    faq: [
      {
        q: 'Todos os ralos e o vaso da casa estão lentos ao mesmo tempo. Qual a causa provável?',
        a: 'Quando a casa inteira escoa mal, a obstrução está no ramal principal de esgoto, entre a última caixa de inspeção e a rua. Desentupir cada ponto separadamente não adianta.',
      },
      {
        q: 'Minha casa na Várzea tem quintal grande e nunca achei as caixas de inspeção. É possível desentupir assim?',
        a: 'É. A equipe localiza as caixas pelo trajeto do esgoto ou usa outro ponto de acesso, como a saída do vaso. Achar e destampar as caixas facilita as próximas manutenções.',
      },
      {
        q: 'Vocês chegam rápido à Várzea, mesmo sendo um bairro afastado do centro?',
        a: 'Sim. Atendemos a Várzea 24 horas, todos os dias, e chegamos em 20 minutos.',
      },
    ],
  },
];
