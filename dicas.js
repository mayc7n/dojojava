// Trilha de aprendizagem de cada desafio (chave "idDoLote-indiceDaEtapa").
// dicas: [relembre o conceito, como pensar, empurrão] — nenhuma entrega a resposta.
// porqueNao: explicação para cada alternativa errada (múltipla escolha).
// errosComuns: respostas erradas típicas → diagnóstico (prever saída).

window.TRILHA = {
  // ---------------- Temporada 1 ----------------
  "1-0": {
    dicas: [
      "Em Java, o tipo do resultado depende dos tipos dos operandos. Que tipo sai de int com int? E de int com double?",
      "Resolva cada println separado. Antes de calcular, anote o tipo de cada lado do operador.",
      "Só um dos três println envolve um double. Os outros dois ou descartam ou devolvem a parte que sobra da divisão.",
    ],
    errosComuns: {
      "3.4\n2\n8.5": "17 / 5 com dois int não gera decimal: a parte fracionária é descartada.",
      "3\n2\n8": "17 / 2.0 tem um double na conta, então o resultado mantém a parte decimal.",
      "3.4\n2\n8": "Reveja os tipos: int / int corta o decimal, int / double mantém.",
    },
  },
  "1-1": {
    dicas: [
      "Atribuir copoA = copoB apaga o valor antigo de copoA. Onde esse valor sobreviveu?",
      "Faça uma tabela com as colunas copoA, copoB e temp e preencha linha a linha.",
      "A linha 2 existe só para guardar algo antes que se perca.",
    ],
  },
  "1-2": {
    dicas: [
      "A conversão para double acontece antes ou depois da divisão?",
      "Avalie a expressão por partes: primeiro o parêntese, depois a divisão e só no fim a atribuição.",
      "O tipo da variável que recebe o resultado não muda como a conta é feita.",
    ],
  },
  "1-3": {
    dicas: [
      "Todo programa simples segue entrada → processamento → saída.",
      "Para cada linha, pergunte: ela usa alguma variável? Essa variável já foi criada antes?",
      "Compare as duas linhas de cálculo parecidas: qual tipo consegue guardar o resultado de uma conta com double?",
    ],
  },
  "2-0": {
    dicas: [
      "Numa cadeia if / else if, quantos blocos podem rodar no máximo?",
      "Teste cada condição com temp = 205, de cima para baixo, e pare na primeira verdadeira.",
      "As duas primeiras condições são falsas para 205.",
    ],
  },
  "2-1": {
    dicas: [
      "Qual operador tem precedência maior: && ou ||? E o ! age sobre o quê?",
      "Troque cada parêntese pelo seu valor booleano e depois resolva os operadores na ordem de precedência.",
      "Calcule 10 % 3 com cuidado: ele decide o lado direito do ||.",
    ],
    porqueNao: {
      1: "Você provavelmente parou no && e esqueceu de avaliar o || com o lado direito.",
      2: "A expressão é válida: só combina comparações com operadores booleanos.",
      3: "Em Java, boolean não é número: true nunca vira 1.",
    },
  },
  "2-2": {
    dicas: [
      "A regra tem uma exceção da exceção: múltiplos de 100 não são bissextos, salvo alguns.",
      "Teste a regra com 1900 (não bissexto) e 2000 (bissexto). Que número faria os dois resultados darem certo?",
      "É um múltiplo de 100 que divide 2000 mas não divide 1900.",
    ],
  },
  "2-3": {
    dicas: [
      "String é tipo primitivo ou objeto? O que == compara quando os dois lados são objetos?",
      "Pense em duas folhas com o mesmo texto escrito: são a mesma folha?",
      "Existe um método de String feito para comparar conteúdo.",
    ],
  },
  "3-0": {
    dicas: [
      "Um for tem três partes: início, condição e passo. Qual delas é diferente do i++ comum?",
      "Monte um teste de mesa: i | i <= 10? | soma.",
      "O 10 entra ou não? Confira a condição com cuidado.",
    ],
    errosComuns: { "55": "Isso seria somar de 1 em 1. O passo aqui é outro." },
  },
  "3-1": {
    dicas: [
      "Contagem regressiva: o laço para quando a condição fica falsa.",
      "Liste os valores de i até a condição falhar.",
      "Depois do 1, qual seria o próximo valor de i? Ele passa na condição?",
    ],
  },
  "3-2": {
    dicas: [
      "Numa cadeia de ifs, o primeiro verdadeiro ganha. A ordem importa.",
      "Desça pelos ifs com o número 15. Ele precisa cair no primeiro.",
      "Qual o menor número que é múltiplo de 3 e de 5 ao mesmo tempo?",
    ],
  },
  "3-3": {
    dicas: [
      "Erros de \"um a mais\" ou \"um a menos\" costumam morar nas condições de laço.",
      "Simule a última volta: com i = 9 o corpo roda? E com i = 10?",
      "Compare o que o comentário promete com o operador da condição.",
    ],
  },
  "4-0": {
    dicas: [
      "% 10 e / 10 são as ferramentas para desmontar um número dígito a dígito.",
      "Teste de mesa: n | n % 10 | soma | n / 10. Repita até n virar 0.",
      "Quanto dá 4 / 10 em divisão inteira? É isso que encerra o laço.",
    ],
  },
  "4-1": {
    dicas: [
      "Cada volta divide x por 3 e descarta a parte decimal.",
      "Liste o valor de x no começo de cada volta e conte quantas vezes a condição foi verdadeira.",
      "A condição é x > 1, não x > 0. O que acontece quando x chega a 1?",
    ],
    porqueNao: {
      0: "Quase: conte também a volta em que x vale 3 (3 > 1 é verdadeiro).",
      2: "Com x = 1 a condição x > 1 já é falsa, então não há mais bip.",
      3: "33 é o valor de x depois da primeira divisão, não a quantidade de voltas.",
    },
  },
  "4-2": {
    dicas: [
      "Inverter = tirar o último dígito de n e colocá-lo no fim de invertido.",
      "Simule com n = 12: quanto vale invertido depois de cada volta?",
      "Para \"colocar no fim\" um dígito, o número atual precisa abrir uma casa decimal.",
    ],
  },
  "4-3": {
    dicas: [
      "Quantas vezes um laço roda depende de onde ele começa e de onde para.",
      "Liste os valores impressos e conte.",
      "Aparecem 3, 2, 1 e mais um. De onde vem o extra?",
    ],
  },
  "5-0": {
    dicas: [
      "Este é o padrão \"guardar o melhor até agora\" — guardando também a posição.",
      "Teste de mesa: i | notas[i] | maior | posicao.",
      "Índices começam em 0. Conte a posição com calma.",
    ],
    errosComuns: { "9 em 4": "Você contou a posição a partir de 1. Em Java, o primeiro índice é 0." },
  },
  "5-1": {
    dicas: [
      "Um array de tamanho N tem índices de 0 até…?",
      "Escreva os índices válidos de new int[5] e veja se 5 está entre eles.",
      "O compilador não confere índices: isso só é descoberto rodando.",
    ],
    porqueNao: {
      0: "Seria 0 para um índice válido: new int[5] zera as posições 0 a 4. Mas 5 não é uma delas.",
      1: "Arrays de int nunca guardam null; o valor padrão é 0.",
      3: "O compilador não verifica índices; o código compila normalmente.",
    },
  },
  "5-2": {
    dicas: [
      "Arrays sabem o próprio tamanho.",
      "Diferença importante: propriedade (sem parênteses) versus método (com parênteses).",
      "Você usou isso no desafio 1 deste lote, na condição do for.",
    ],
  },
  "5-3": {
    dicas: [
      "Padrão contador: começa em 0 e só sobe quando a condição bate.",
      "Para cada peça que pode sobrar, pergunte: o que ela faz na última volta? E com o contador?",
      "Uma peça vai um índice além do fim; a outra copia em vez de contar.",
    ],
  },
  "6-0": {
    dicas: [
      "charAt(i) devolve o caractere da posição i; o laço anda de trás para frente.",
      "Teste de mesa: i | nome.charAt(i) | invertido.",
      "O primeiro i vale nome.length() - 1. Que letra está lá?",
    ],
  },
  "6-1": {
    dicas: [
      "Strings em Java são imutáveis: nenhum método altera a String original.",
      "Procure se o resultado de toUpperCase foi guardado em alguma variável.",
      "Uma linha que chama um método e ignora o retorno não muda nada.",
    ],
    porqueNao: {
      1: "toUpperCase devolveu \"JAVA\", mas esse valor foi descartado.",
      2: "Nenhum método aqui capitaliza só a primeira letra.",
      3: "Chamar um método e ignorar o retorno é permitido.",
    },
  },
  "6-2": {
    dicas: [
      "Você precisa de um método que procura um caractere dentro de uma String e diz onde ele está.",
      "Pense no que o método devolve quando NÃO encontra: é por isso que existe o >= 0.",
      "Em inglês o nome do método significa \"índice de\".",
    ],
  },
  "6-3": {
    dicas: [
      "Índices válidos vão de 0 até length() - 1.",
      "Simule a primeira volta (i = 0) e calcule cada índice acessado.",
      "O espelho da posição 0 deveria ser a última posição.",
    ],
  },
  "7-0": {
    dicas: [
      "Chamadas aninhadas são resolvidas de dentro para fora.",
      "Resolva dobro(3) primeiro, substitua pelo valor e só então resolva a função de fora.",
      "dobroMaisUm também chama dobro por dentro.",
    ],
    errosComuns: { "7": "Você resolveu dobroMaisUm(3). Primeiro resolva o argumento: dobro(3)." },
  },
  "7-1": {
    dicas: [
      "Java passa argumentos por valor. Para primitivos, o método recebe uma cópia.",
      "Desenhe duas caixinhas: estoque no main e numero dentro de zerar.",
      "Algum valor volta do método? Ele é void.",
    ],
    porqueNao: {
      0: "zerar alterou a cópia numero, não a variável estoque.",
      2: "O código é válido.",
      3: "int nunca é null.",
    },
  },
  "7-2": {
    dicas: [
      "Fatorial é produto acumulado; é por isso que o acumulador começa em 1.",
      "Escreva o valor de resultado a cada volta para n = 4: 1, 2, 6, 24.",
      "É um operador de atribuição composta, irmão do += que você já usou.",
    ],
  },
  "7-3": {
    dicas: [
      "Para afirmar que é primo, você precisa ter testado TODOS os divisores possíveis.",
      "Teste sua montagem de cabeça com n = 9 e com n = 7.",
      "A decisão \"é primo\" só pode acontecer depois que o laço termina.",
    ],
  },
  "8-0": {
    dicas: [
      "No laço aninhado, o de dentro roda inteiro a cada volta do de fora.",
      "Para cada i, conte quantas vezes o j roda e o que é impresso antes do println.",
      "O limite do laço de dentro depende de i.",
    ],
  },
  "8-1": {
    dicas: [
      "Quando j começa em i, o laço de dentro encolhe a cada volta.",
      "Para i = 0, 1, 2 e 3, escreva quantas voltas o j dá. Depois some.",
      "Não é 4 × 4: o j não começa em 0.",
    ],
    porqueNao: {
      0: "Você somou 3 + 2 + 1. Faltou a primeira volta (i = 0).",
      1: "Recalcule as voltas internas para cada i.",
      3: "16 seria se j começasse em 0 em todas as voltas.",
    },
  },
  "8-2": {
    dicas: [
      "Na diagonal principal, linha e coluna têm o mesmo índice.",
      "Escreva as posições dos valores 1, 5 e 9 como [linha][coluna].",
      "O índice da coluna já existe dentro do laço.",
    ],
  },
  "8-3": {
    dicas: [
      "Numa matriz, estante.length e estante[i].length medem coisas diferentes.",
      "Para new int[2][5], quanto vale cada um dos dois?",
      "Confira qual limite controla as colunas.",
    ],
  },
  "9-0": {
    dicas: [
      "Fibonacci: cada termo é a soma dos dois anteriores, começando em 0 e 1.",
      "Em vez de abrir a árvore de chamadas, monte a sequência de baixo para cima: fib(0), fib(1), fib(2)…",
      "Conte com cuidado: fib(0) é o primeiro termo.",
    ],
    errosComuns: { "13": "13 é fib(7). Conte de novo começando em fib(0) = 0.", "34": "34 é fib(9). Conte de novo começando em fib(0) = 0." },
  },
  "9-1": {
    dicas: [
      "Na recursão, o que vem depois da chamada só executa na volta.",
      "Desenhe a pilha: conta(4) → conta(3) → … → conta(0). Depois volte, imprimindo.",
      "Quem imprime primeiro é a chamada que termina primeiro.",
    ],
    errosComuns: { "4 3 2 1": "Essa seria a ordem se o print viesse ANTES da chamada recursiva." },
  },
  "9-2": {
    dicas: [
      "O caso base é o menor problema que você resolve sem recursão.",
      "Expanda potencia(2, 2) = 2 * potencia(2, 1) = 2 * 2 * potencia(2, 0). Que valor faz isso dar 4?",
      "Pense no elemento neutro da multiplicação.",
    ],
  },
  "9-3": {
    dicas: [
      "Toda chamada recursiva precisa chegar mais perto do caso base.",
      "Siga somaDigitos(493): com que argumento é feita a próxima chamada?",
      "Se o argumento nunca muda, o caso base nunca chega.",
    ],
  },
  "10-0": {
    dicas: [
      "Uma passada do bubble sort compara vizinhos e troca os que estão fora de ordem.",
      "Reescreva o array depois de cada comparação (j = 0, 1, 2).",
      "Depois de uma passada, só o maior valor tem garantia de estar no lugar.",
    ],
    errosComuns: { "[1, 2, 4, 5]": "Isso é o array totalmente ordenado. Uma passada só não garante isso." },
  },
  "10-1": {
    dicas: [
      "A busca binária descarta metade dos candidatos a cada passo.",
      "Quantas vezes você divide por 2 até chegar em 1? Use 2¹⁰ ≈ 1.000.",
      "1.000.000 ≈ 1.000 × 1.000.",
    ],
    porqueNao: {
      1: "~1.000 seria a raiz quadrada de n, não o logaritmo.",
      2: "Esse é o caso médio da busca linear.",
      3: "Esse é o pior caso da busca linear, item por item.",
    },
  },
  "10-2": {
    dicas: [
      "O intervalo [inicio, fim] encolhe a cada volta, e o meio já testado sai da busca.",
      "Teste a montagem procurando o último elemento de um array de 3 posições.",
      "Compare os pares de peças parecidas: quando inicio == fim ainda existe candidato?",
    ],
  },
  "10-3": {
    dicas: [
      "Quem acessa j + 1 precisa garantir que j + 1 existe.",
      "Com i = 0 e um array de 4 posições, qual o último j? Quanto vale j + 1?",
      "O limite do laço interno precisa deixar espaço para o vizinho.",
    ],
  },

  // ---------------- Temporada 2 ----------------
  "11-0": {
    dicas: [
      "No switch clássico, sem break a execução continua no próximo case.",
      "Entre no case 2 e siga linha a linha até achar um break ou o fim do switch.",
      "Onde está o primeiro break depois do case 2?",
    ],
    errosComuns: { "Cappuccino": "Sem break no case 2, a execução continua no case seguinte." },
  },
  "11-1": {
    dicas: [
      "Um switch que devolve valor precisa cobrir todos os valores possíveis.",
      "O que acontece se mililitros for 300? Algum case cobre?",
      "É a mesma palavra do switch clássico para \"qualquer outro caso\".",
    ],
  },
  "11-2": {
    dicas: [
      "O switch compara igualdade exata.",
      "Para cada tipo, pense: igualdade exata é confiável?",
      "Em Java, 0.1 + 0.2 == 0.3 dá false.",
    ],
    porqueNao: {
      0: "int é o tipo clássico do switch.",
      1: "String é aceita no switch desde o Java 7.",
      2: "enum é aceito e é um dos usos mais comuns.",
    },
  },
  "12-0": {
    dicas: [
      "do-while executa o corpo antes de testar a condição.",
      "Execute o corpo uma vez e só então avalie senha < 5.",
      "A condição já é falsa desde o começo. Isso impede a primeira volta?",
    ],
  },
  "12-1": {
    dicas: [
      "continue pula o resto da volta atual; break sai do laço inteiro.",
      "Teste de mesa: i | continue? | break? | imprime?",
      "O 5 não chega a ser impresso, e o 6 nunca é testado.",
    ],
    errosComuns: { "1345": "O break no 5 acontece antes do print." },
  },
  "12-2": {
    dicas: [
      "A condição do while diz quando CONTINUAR, não quando parar.",
      "Leia a condição em voz alta: \"repete enquanto…\". Bate com o que o enunciado pede?",
      "Repetir até digitar 0 é o mesmo que repetir enquanto não for 0.",
    ],
  },
  "13-0": {
    dicas: [
      "Ternário: condição ? valorSeVerdadeiro : valorSeFalso.",
      "Resolva cada ternário separado e depois concatene.",
      "Há dois ternários e duas Strings juntadas.",
    ],
  },
  "13-1": {
    dicas: [
      "Pós-incremento usa o valor e depois soma; pré-incremento soma e depois usa.",
      "Avalie da esquerda para a direita, anotando o valor de contador depois de cada operador.",
      "O primeiro termo vale 5, mas o contador já mudou antes do segundo termo.",
    ],
    errosComuns: {
      "7 11": "contador++ devolve o valor ANTES de somar, mas ++contador parte do valor já incrementado.",
      "6 11": "Os dois operadores incrementam: contador termina maior que 6.",
      "7 13": "O primeiro termo usa o valor antigo, não o incrementado.",
    },
  },
  "13-2": {
    dicas: [
      "&& não avalia o lado direito se o esquerdo já for false.",
      "Avalie só o lado esquerdo primeiro. Precisa olhar o direito?",
      "A divisão por zero só explode se for executada.",
    ],
    porqueNao: {
      0: "A condição é falsa: clientes != 0 já falha.",
      2: "Só aconteceria se 100 / clientes fosse avaliado, e não é.",
      3: "Existe um else, então algo sempre é impresso.",
    },
  },
  "13-3": {
    dicas: [
      "O ternário tem dois símbolos: um antes do valor verdadeiro e outro antes do falso.",
      "O : já está no código. Falta o outro.",
      "É o mesmo sinal que você usa para fazer uma pergunta.",
    ],
  },
  "14-0": {
    dicas: [
      "split corta a String nos separadores e devolve um array.",
      "Escreva o array resultante e numere as posições a partir de 0.",
      "partes[1] é o segundo pedaço.",
    ],
  },
  "14-1": {
    dicas: [
      "StringBuilder é mutável, e cada método devolve o próprio objeto (encadeamento).",
      "Aplique insert, append e reverse em ordem, reescrevendo o texto a cada passo.",
      "insert(0, x) põe x no começo.",
    ],
  },
  "14-2": {
    dicas: [
      "Em substring(inicio, fim), o índice fim não é incluído.",
      "Numere os caracteres de \"LOTE-2026\" a partir de 0.",
      "O ano tem 4 dígitos. Quantos caracteres substring(5, 8) pega?",
    ],
  },
  "14-3": {
    dicas: [
      "equals compara caractere por caractere, inclusive maiúsculas e minúsculas.",
      "Compare a primeira letra das duas Strings.",
      "Existe uma versão de equals que ignora a caixa — e não é esta.",
    ],
    porqueNao: {
      0: "equals diferencia maiúsculas: 'C' ≠ 'c'.",
      2: "Comparar Strings com equals é válido.",
      3: "equals não depende do sistema; compara os caracteres.",
    },
  },
  "15-0": {
    dicas: [
      "remove(índice) tira e puxa os outros para trás; add(índice, x) insere e empurra.",
      "Reescreva a lista depois de cada linha.",
      "Depois do remove(0), quem está na posição 1?",
    ],
  },
  "15-1": {
    dicas: [
      "List tem remove(int índice) e remove(Object valor). Qual é escolhido com um int literal?",
      "O argumento 1 é int primitivo ou Integer?",
      "Com int, o Java escolhe a versão por posição.",
    ],
    porqueNao: {
      1: "Isso seria remover a posição 0.",
      2: "Algo foi removido: remove(1) atua sobre a posição 1.",
      3: "Compila: remove(int) existe em List.",
    },
  },
  "15-2": {
    dicas: [
      "Coleções informam quantos elementos têm por meio de um método.",
      "Array usa um atributo, String usa length(); coleções usam um método com outro nome.",
      "Em inglês, o nome do método significa \"tamanho\".",
    ],
  },
  "15-3": {
    dicas: [
      "Não se altera a estrutura de uma coleção enquanto um for-each a percorre.",
      "Pense no que o iterador do for-each espera encontrar na próxima volta.",
      "Existe removeIf justamente para este caso.",
    ],
  },
  "16-0": {
    dicas: [
      "put com chave já existente substitui o valor; não cria duplicata.",
      "Desenhe o mapa como uma tabela chave | valor depois de cada put.",
      "size() conta chaves distintas.",
    ],
    errosComuns: { "7 3": "put com a mesma chave substitui o valor; não cria uma terceira entrada." },
  },
  "16-1": {
    dicas: [
      "get de uma chave ausente devolve null.",
      "Pergunte: null cabe num int primitivo?",
      "Integer → int é unboxing automático. E unboxing de null…?",
    ],
    porqueNao: {
      0: "get não devolve 0 para chave ausente; quem faz isso é getOrDefault.",
      1: "int primitivo não pode valer null.",
      3: "Compila: Integer é convertido para int automaticamente.",
    },
  },
  "16-2": {
    dicas: [
      "Contar = valor atual + 1, mas o valor atual pode ainda não existir.",
      "Simule com o texto \"aa\": quanto vale a frequência de 'a' depois de cada volta?",
      "for-each funciona com arrays e coleções. String é qual dos dois?",
    ],
  },
  "17-0": {
    dicas: [
      "Métodos alteram o estado do objeto; Math.min impõe um teto.",
      "Calcule mililitros + quantidade e só depois aplique o Math.min.",
      "A xícara tem uma capacidade máxima.",
    ],
    errosComuns: { "230": "Você esqueceu o Math.min: ele limita o valor." },
  },
  "17-1": {
    dicas: [
      "Variáveis de objeto guardam referências (endereços), não o objeto em si.",
      "Desenhe uma seta saindo de minha e outra de sua. Para onde apontam?",
      "Quantas vezes new foi chamado?",
    ],
    porqueNao: {
      0: "Seria 100 se sua fosse outro objeto, mas não houve new.",
      2: "Não há soma: houve uma atribuição.",
      3: "O código é válido.",
    },
  },
  "17-2": {
    dicas: [
      "Quando parâmetro e atributo têm o mesmo nome, o parâmetro \"esconde\" o atributo.",
      "Na linha de atribuição, a qual \"cliente\" cada lado se refere?",
      "Existe uma palavra-chave para dizer \"o atributo deste objeto\".",
    ],
  },
  "17-3": {
    dicas: [
      "Encapsulamento: esconda o estado e exponha métodos que validam as regras.",
      "Quais modificadores de acesso você conhece? Qual é o mais restrito?",
      "É o oposto de public.",
    ],
  },
  "18-0": {
    dicas: [
      "Quando uma exceção é lançada, o restante do try é pulado.",
      "Siga linha a linha: qual instrução lança a exceção? O que vem depois dela não roda.",
      "finally sempre roda, com ou sem exceção.",
    ],
    errosComuns: { "A\nB\nC": "A linha que imprime A vem depois da exceção, então não roda.", "B": "O finally também roda." },
  },
  "18-1": {
    dicas: [
      "parseInt exige que a String inteira seja um número válido.",
      "O compilador conhece o conteúdo da String? Então o erro aparece quando?",
      "O nome da exceção fala em \"formato de número\".",
    ],
    porqueNao: {
      0: "parseInt não aproveita só o pedaço numérico; a String inteira precisa ser válida.",
      1: "Não existe valor padrão: o método lança exceção.",
      3: "O compilador não analisa o conteúdo da String.",
    },
  },
  "18-2": {
    dicas: [
      "Exceções são objetos como quaisquer outros.",
      "Como você criou objetos Xicara no lote anterior?",
      "throw recebe um objeto que precisa ser criado ali mesmo.",
    ],
  },
  "18-3": {
    dicas: [
      "finally roda antes de o método realmente devolver o controle a quem chamou.",
      "Ordem: preparar o return → executar o finally → entregar o valor ao println.",
      "print sem ln não quebra linha.",
    ],
    errosComuns: { "1 fim": "O finally roda antes de o valor chegar ao println.", "1": "O finally também imprime algo." },
  },
  "19-0": {
    dicas: [
      "deposito.length conta linhas; deposito[0].length conta colunas.",
      "Desenhe a matriz como grade e numere linhas e colunas a partir de 0.",
      "deposito[2] é a terceira linha.",
    ],
  },
  "19-1": {
    dicas: [
      "for-each numa matriz pega uma linha (um array) por vez.",
      "Some cada linha separadamente.",
      "São duas linhas, então são dois números impressos.",
    ],
    errosComuns: { "21": "O total é zerado a cada linha: são duas somas separadas." },
  },
  "19-2": {
    dicas: [
      "Transpor: o elemento da linha i, coluna j vai para a linha j, coluna i.",
      "Teste com uma matriz 2x3: qual o tamanho da transposta?",
      "As dimensões se invertem já na criação.",
    ],
  },
  "20-0": {
    dicas: [
      "Dois ponteiros num array ordenado: soma pequena → avança a esquerda; soma grande → recua a direita.",
      "Teste de mesa: esquerda | direita | soma | ação.",
      "O laço para quando a soma é exatamente o alvo.",
    ],
  },
  "20-1": {
    dicas: [
      "Complexidade conta quantas operações acontecem em função de n.",
      "Para cada volta de fora, quantas voltas de dentro? Multiplique.",
      "Laços aninhados independentes multiplicam.",
    ],
    porqueNao: {
      0: "Seria O(n) com um único laço.",
      1: "n log n aparece em ordenações eficientes, como o merge sort.",
      3: "Exponencial aparece em recursões que se ramificam, como o fib ingênuo.",
    },
  },
  "20-2": {
    dicas: [
      "O crivo marca todos os múltiplos de cada primo encontrado.",
      "Liste os múltiplos de 3 a partir de 9: 9, 12, 15… Qual a distância entre eles?",
      "O passo é o próprio número cujos múltiplos você está marcando.",
    ],
  },
  "20-3": {
    dicas: [
      "Memoização = consultar a memória antes e GUARDAR o resultado depois.",
      "Procure onde memoria[n] é lido e onde é escrito.",
      "Se ninguém escreve na memória, ela continua sempre zerada.",
    ],
  },
};
