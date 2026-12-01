// Aula do mestre para cada técnica (chave = id do lote).
// Ordem pedagógica: analogia → explicação → exemplo comentado → pontos-chave → armadilha.

window.AULAS = {
  1: {
    titulo: "Variáveis e operadores",
    analogia: "Antes de qualquer técnica vem a base. Sem base, você cai no primeiro empurrão. Em programação, a base é saber guardar valores e fazer conta com eles sem surpresa.",
    explicacao: [
      "Uma variável é uma caixa com nome e tipo. O tipo decide o que cabe nela: int guarda inteiros, double guarda números com casas decimais, boolean guarda true ou false, String guarda texto.",
      "Os operadores aritméticos são + − * / e %. O detalhe que derruba iniciante: quando os dois lados de / são int, o resultado também é int e a parte decimal é descartada (não arredonda). O % devolve o resto da divisão.",
      "Basta um dos lados ser double para a conta inteira virar double.",
    ],
    exemplo: `int cestos = 5;
int graos = 17;

int porCesto = graos / cestos;   // 3   (int / int descarta o .4)
int sobra = graos % cestos;      // 2   (resto da divisão)
double media = graos / 2.0;      // 8.5 (um lado double → resultado double)

boolean cabe = sobra == 0;       // false: comparações viram boolean`,
    pontosChave: [
      "O tipo de um resultado é decidido pelos tipos dos operandos, não pela variável que recebe.",
      "/ entre inteiros corta o decimal; % entrega o resto.",
      "Para trocar duas variáveis você precisa de uma terceira, a auxiliar.",
    ],
    armadilha: "double media = (a + b) / 2; continua fazendo divisão inteira. A conversão para double só acontece depois, quando o decimal já foi perdido.",
  },
  2: {
    titulo: "Condicionais",
    analogia: "No rola você lê o oponente e reage: se ele empurra, você puxa; senão, se ele puxa, você empurra. O if é a sua leitura de cenário.",
    explicacao: [
      "if executa um bloco quando a condição é true. else if testa outra condição só se as anteriores falharam. else pega todo o resto.",
      "Numa cadeia if / else if / else, no máximo UM bloco roda: o primeiro verdadeiro, de cima para baixo. Por isso a ordem das condições importa.",
      "Condições se combinam com && (E), || (OU) e ! (NÃO). && tem prioridade sobre ||. E para comparar o conteúdo de Strings use equals, nunca ==.",
    ],
    exemplo: `int temperatura = 205;

if (temperatura > 230) {          // testado primeiro
    System.out.println("Passou do ponto");
} else if (temperatura > 195) {   // só testado se o de cima falhou
    System.out.println("No ponto");
} else {
    System.out.println("Frio");
}

String senha = "oss";
boolean certa = senha.equals("oss");   // compara o conteúdo`,
    pontosChave: [
      "Na cadeia de else if, o primeiro verdadeiro ganha e o resto é ignorado.",
      "Coloque as condições mais específicas primeiro.",
      "Strings se comparam com equals; == compara se é o mesmo objeto.",
    ],
    armadilha: "Testar x > 10 antes de x > 100: o segundo nunca acontece, porque todo número maior que 100 já entrou no primeiro.",
  },
  3: {
    titulo: "Laço for",
    analogia: "Drill é repetir a mesma técnica um número definido de vezes. O for é o drill: você sabe onde começa, quando para e quanto avança a cada repetição.",
    explicacao: [
      "O for tem três partes separadas por ponto e vírgula: início (roda uma vez), condição (testada antes de cada volta) e passo (roda depois de cada volta).",
      "O laço para quando a condição fica falsa. Por isso a pergunta-chave é: qual o último valor que ainda passa na condição?",
      "Para ler um for sem errar, faça um teste de mesa: uma tabela com o valor das variáveis a cada volta.",
    ],
    exemplo: `int soma = 0;
for (int i = 1; i <= 5; i++) {   // i vale 1, 2, 3, 4, 5
    soma += i;                   // soma = soma + i
}
System.out.println(soma);        // 15

// passo diferente: de 10 até 0, de 5 em 5
for (int i = 10; i >= 0; i -= 5) {
    System.out.print(i + " ");   // 10 5 0
}`,
    pontosChave: [
      "< para antes do limite; <= inclui o limite.",
      "O passo pode ser qualquer conta: i += 3, i -= 2, i *= 2.",
      "Teste de mesa: i | condição | variáveis. Sempre.",
    ],
    armadilha: "O erro de um (off-by-one): usar < quando precisava de <=, ou começar em 1 quando precisava começar em 0.",
  },
  4: {
    titulo: "Laço while",
    analogia: "Na finalização você mantém a pressão até o oponente bater. Não sabe quantos segundos vai levar, só sabe a condição de parada. Isso é o while.",
    explicacao: [
      "while repete enquanto a condição for verdadeira. Use quando não sabe de antemão quantas voltas serão necessárias.",
      "Alguma coisa dentro do laço PRECISA mudar a condição. Se nada muda, o laço é infinito.",
      "Um padrão clássico: desmontar um número dígito a dígito com % 10 (pega o último dígito) e / 10 (remove o último dígito).",
    ],
    exemplo: `int numero = 482;
int quantidadeDigitos = 0;

while (numero > 0) {        // repete enquanto ainda houver dígitos
    numero /= 10;           // 482 → 48 → 4 → 0  (muda a condição!)
    quantidadeDigitos++;
}
System.out.println(quantidadeDigitos);   // 3`,
    pontosChave: [
      "while é para quando a parada depende de uma condição, não de uma contagem.",
      "Cada volta precisa aproximar o laço do fim.",
      "% 10 pega o último dígito; / 10 remove o último dígito.",
    ],
    armadilha: "Esquecer de atualizar a variável da condição: o programa trava num laço infinito.",
  },
  5: {
    titulo: "Arrays",
    analogia: "Uma sequência de posições encadeadas: cada uma tem seu lugar e você precisa saber exatamente em qual está. Array é uma fileira de caixas numeradas.",
    explicacao: [
      "Um array guarda vários valores do mesmo tipo, com tamanho fixo. Cada posição tem um índice que começa em 0.",
      "Num array de tamanho N, os índices válidos vão de 0 até N - 1. Acessar fora disso lança ArrayIndexOutOfBoundsException em tempo de execução.",
      "array.length (sem parênteses) informa o tamanho. Para percorrer, use for com índice quando precisar da posição, ou for-each quando só precisar do valor.",
    ],
    exemplo: `int[] notas = {7, 9, 4};          // índices 0, 1, 2

System.out.println(notas[0]);      // 7
System.out.println(notas.length);  // 3

int maior = notas[0];              // padrão "melhor até agora"
for (int i = 1; i < notas.length; i++) {
    if (notas[i] > maior) maior = notas[i];
}

for (int nota : notas) {           // for-each: só o valor
    System.out.print(nota + " ");
}`,
    pontosChave: [
      "Índice começa em 0; o último é length - 1.",
      "Em array, length é atributo (sem parênteses).",
      "Padrões que se repetem: contador, acumulador e \"melhor até agora\".",
    ],
    armadilha: "for (int i = 0; i <= v.length; i++) acessa uma posição além do fim na última volta.",
  },
  6: {
    titulo: "Strings",
    analogia: "A pegada certa muda tudo. Saber pegar exatamente o caractere certo, na posição certa, é a pegada da String.",
    explicacao: [
      "String é uma sequência de caracteres. charAt(i) devolve o char da posição i, length() (com parênteses) devolve o tamanho, e os índices também começam em 0.",
      "Strings são imutáveis: métodos como toUpperCase, replace e substring NÃO alteram a String original. Eles devolvem uma String nova, que você precisa guardar.",
      "indexOf procura um caractere ou trecho e devolve a posição, ou -1 se não achar.",
    ],
    exemplo: `String golpe = "Kimura";

char primeira = golpe.charAt(0);      // 'K'
int tamanho = golpe.length();         // 6
int posicao = golpe.indexOf('m');     // 2
int nada = golpe.indexOf('z');        // -1

golpe.toUpperCase();                  // resultado descartado!
golpe = golpe.toUpperCase();          // agora sim: "KIMURA"`,
    pontosChave: [
      "Último caractere: s.charAt(s.length() - 1).",
      "Métodos de String devolvem uma String nova; guarde o retorno.",
      "length() em String tem parênteses; length em array não tem.",
    ],
    armadilha: "Espelhar índices com s.length() - i em vez de s.length() - 1 - i: estoura o índice na primeira volta.",
  },
  7: {
    titulo: "Métodos",
    analogia: "Uma técnica bem treinada vira um movimento que você chama pelo nome no meio do rola, sem pensar nos detalhes. Método é isso: um bloco com nome que você reutiliza.",
    explicacao: [
      "Um método recebe parâmetros, executa e pode devolver um valor com return. O tipo antes do nome diz o que ele devolve; void significa que não devolve nada.",
      "Chamadas aninhadas como f(g(3)) são resolvidas de dentro para fora.",
      "Java passa argumentos por valor: para tipos primitivos, o método recebe uma CÓPIA. Alterar o parâmetro lá dentro não muda a variável de quem chamou.",
    ],
    exemplo: `static int dobro(int valor) {
    return valor * 2;
}

static boolean ehPar(int numero) {
    return numero % 2 == 0;
}

// dentro do main:
int resultado = dobro(dobro(3));   // dobro(6) = 12
boolean par = ehPar(resultado);    // true`,
    pontosChave: [
      "Um método deve fazer UMA coisa e ter um nome que diga qual.",
      "return encerra o método na hora.",
      "Primitivos são passados como cópia.",
    ],
    armadilha: "Colocar return true dentro do laço de uma verificação: o método decide na primeira volta, antes de testar tudo.",
  },
  8: {
    titulo: "Laços aninhados e matrizes",
    analogia: "Uma sequência dentro da sequência: para cada passagem de guarda, você encadeia vários ajustes. É um laço dentro de outro: o de dentro roda inteiro a cada volta do de fora.",
    explicacao: [
      "Com laços aninhados, o total de execuções do corpo interno é a soma (ou o produto) das voltas internas. Se o interno depende de i, ele muda de tamanho a cada volta.",
      "Uma matriz é um array de arrays: int[][] m = new int[linhas][colunas]. m.length é o número de linhas; m[i].length é o número de colunas da linha i.",
      "Percorra com i nas linhas e j nas colunas. Na diagonal principal, i == j.",
    ],
    exemplo: `int[][] tatame = new int[2][3];   // 2 linhas, 3 colunas

for (int i = 0; i < tatame.length; i++) {          // linhas
    for (int j = 0; j < tatame[i].length; j++) {   // colunas
        tatame[i][j] = i * 10 + j;
    }
}
// tatame = {{0, 1, 2}, {10, 11, 12}}

for (int i = 1; i <= 3; i++) {     // triângulo
    for (int j = 1; j <= i; j++) System.out.print("*");
    System.out.println();
}`,
    pontosChave: [
      "O laço interno roda completo a cada volta do externo.",
      "matriz.length conta linhas; matriz[i].length conta colunas.",
      "Para contar execuções, liste as voltas internas para cada i e some.",
    ],
    armadilha: "Usar matriz.length no laço das colunas: só funciona por acaso em matrizes quadradas.",
  },
  9: {
    titulo: "Recursão",
    analogia: "Uma raspagem que leva à outra, que leva à outra, até chegar na posição final. Recursão é um método que se chama com um problema menor até chegar no caso base.",
    explicacao: [
      "Todo método recursivo tem duas partes: o caso base (resolve direto, sem chamar a si mesmo) e o passo recursivo (chama a si mesmo com um problema MENOR).",
      "Cada chamada fica empilhada esperando a de baixo terminar. O que vem DEPOIS da chamada recursiva só executa na volta, de baixo para cima.",
      "Se o argumento não diminui rumo ao caso base, a pilha cresce até estourar: StackOverflowError.",
    ],
    exemplo: `static int fatorial(int n) {
    if (n <= 1) return 1;           // caso base
    return n * fatorial(n - 1);     // problema menor
}
// fatorial(4) = 4 * fatorial(3)
//             = 4 * 3 * fatorial(2)
//             = 4 * 3 * 2 * fatorial(1)
//             = 4 * 3 * 2 * 1 = 24`,
    pontosChave: [
      "Sem caso base, sem fim.",
      "Cada chamada precisa chegar mais perto do caso base.",
      "Código antes da chamada roda na ida; depois da chamada, na volta.",
    ],
    armadilha: "Chamar a recursão com o mesmo argumento (f(n) em vez de f(n - 1)): a pilha estoura.",
  },
  10: {
    titulo: "Ordenação e busca",
    analogia: "Faixa preta não é quem sabe mais golpes, é quem gasta menos energia. Ordenar e buscar bem é fazer o mesmo trabalho com muito menos esforço.",
    explicacao: [
      "Bubble sort compara vizinhos e troca os que estão fora de ordem. A cada passada, o maior elemento restante \"borbulha\" para o fim. É simples, mas lento: O(n²).",
      "A busca binária só funciona em dados ORDENADOS: olha o meio, descarta a metade que não pode conter o alvo e repete. Em 1 milhão de itens, faz cerca de 20 comparações: O(log n).",
      "Sempre que um laço acessa v[j + 1], o limite precisa garantir que j + 1 existe.",
    ],
    exemplo: `static int buscaBinaria(int[] ordenado, int alvo) {
    int inicio = 0, fim = ordenado.length - 1;
    while (inicio <= fim) {                 // ainda há candidatos
        int meio = (inicio + fim) / 2;
        if (ordenado[meio] == alvo) return meio;
        if (ordenado[meio] < alvo) inicio = meio + 1;  // descarta a esquerda
        else fim = meio - 1;                            // descarta a direita
    }
    return -1;                              // não achou
}`,
    pontosChave: [
      "Busca binária exige array ordenado.",
      "inicio <= fim: um intervalo com um só elemento ainda precisa ser testado.",
      "O(log n) cresce devagar; O(n²) explode.",
    ],
    armadilha: "Fazer inicio = meio em vez de meio + 1: o intervalo pode parar de encolher e o laço nunca termina.",
  },
  11: {
    titulo: "switch",
    analogia: "Quando cada posição pede uma resposta pronta e específica, você não analisa condição por condição: reconhece e executa. O switch escolhe o caminho pelo valor exato.",
    explicacao: [
      "O switch compara um valor com vários case. No switch clássico (com :), a execução começa no case que bate e CONTINUA nos seguintes até encontrar um break. Isso se chama fall-through.",
      "O switch moderno (Java 14+) usa -> e não tem fall-through. Ele também pode devolver um valor, e nesse caso precisa cobrir todas as possibilidades (normalmente com default).",
      "Funciona com int, char, String e enum. Não funciona com double ou float.",
    ],
    exemplo: `int faixa = 2;

switch (faixa) {                    // clássico
    case 1: System.out.println("branca"); break;
    case 2: System.out.println("azul");   break;   // sem break, cairia no 3
    case 3: System.out.println("roxa");   break;
    default: System.out.println("outra");
}

String cor = switch (faixa) {       // moderno: devolve valor
    case 1 -> "branca";
    case 2, 3 -> "colorida";
    default -> "avançada";
};`,
    pontosChave: [
      "No switch clássico, esquecer o break faz a execução cair no case seguinte.",
      "Switch com -> não tem fall-through.",
      "Switch que devolve valor precisa de default (ou cobrir todos os casos).",
    ],
    armadilha: "Esquecer um break e imprimir duas ou três opções quando era para imprimir uma.",
  },
  12: {
    titulo: "do-while, break e continue",
    analogia: "Tem posição em que você executa primeiro e avalia depois. E tem hora de abortar a técnica (break) ou pular uma repetição e seguir o drill (continue).",
    explicacao: [
      "do-while executa o corpo e SÓ DEPOIS testa a condição. Por isso roda pelo menos uma vez, mesmo que a condição seja falsa desde o início. Ideal para menus.",
      "break encerra o laço imediatamente. continue pula o resto da volta atual e vai para a próxima.",
      "A condição do while diz quando CONTINUAR, não quando parar.",
    ],
    exemplo: `int opcao;
do {
    opcao = scanner.nextInt();          // roda pelo menos uma vez
    System.out.println("Opção " + opcao);
} while (opcao != 0);                   // continua enquanto não for 0

for (int i = 1; i <= 5; i++) {
    if (i == 2) continue;               // pula só o 2
    if (i == 4) break;                  // encerra no 4
    System.out.print(i);                // imprime 13
}`,
    pontosChave: [
      "do-while: corpo primeiro, teste depois.",
      "continue pula a volta; break sai do laço.",
      "Leia a condição em voz alta: \"repete enquanto...\".",
    ],
    armadilha: "Escrever while (opcao == 0) querendo \"até ser 0\": inverte a lógica e o menu fecha na primeira opção.",
  },
  13: {
    titulo: "Ternário, incremento e curto-circuito",
    analogia: "Detalhes pequenos decidem luta: uma pegada meio segundo antes ou depois. Os operadores compactos são esses detalhes, e é neles que as provas e entrevistas pegam.",
    explicacao: [
      "Ternário: condicao ? valorSeVerdadeiro : valorSeFalso. É um if que devolve valor, numa linha.",
      "x++ (pós) usa o valor atual e DEPOIS incrementa. ++x (pré) incrementa ANTES e usa o novo valor. Sozinhos numa linha, os dois fazem a mesma coisa; dentro de uma expressão, não.",
      "&& e || são de curto-circuito: se o lado esquerdo já decide o resultado, o direito nem é avaliado. Isso permite proteções como divisor != 0 && total / divisor > 1.",
    ],
    exemplo: `int pontos = 7;
String resultado = pontos >= 5 ? "venceu" : "perdeu";   // "venceu"

int contador = 5;
int a = contador++;   // a = 5, contador = 6
int b = ++contador;   // contador = 7, b = 7

int lutas = 0;
if (lutas != 0 && 10 / lutas > 1) { }   // seguro: a divisão nem roda`,
    pontosChave: [
      "Ternário é expressão: devolve um valor.",
      "Pós-incremento: usa e depois soma. Pré: soma e depois usa.",
      "Curto-circuito protege a expressão da direita.",
    ],
    armadilha: "Misturar x++ e ++x na mesma expressão. Funciona, mas é ilegível. Em código real, separe em linhas.",
  },
  14: {
    titulo: "String e StringBuilder",
    analogia: "Montar uma sequência longa de movimentos peça por peça exige fluidez. Concatenar String num laço cria um objeto novo a cada volta; o StringBuilder monta tudo num só.",
    explicacao: [
      "split(separador) quebra uma String num array de partes. substring(inicio, fim) recorta do índice inicio até fim - 1 (o fim é exclusivo). substring(inicio) vai até o final.",
      "StringBuilder é a versão mutável: append (adiciona no fim), insert (insere numa posição), reverse (inverte). Os métodos devolvem o próprio objeto, então dá para encadear.",
      "equals diferencia maiúsculas de minúsculas; equalsIgnoreCase não.",
    ],
    exemplo: `String linha = "armlock,kimura,triangulo";
String[] golpes = linha.split(",");        // 3 partes
String meio = golpes[1].substring(0, 3);    // "kim" (índices 0, 1, 2)

StringBuilder sequencia = new StringBuilder();
for (String golpe : golpes) {
    sequencia.append(golpe.charAt(0));      // sem criar Strings novas
}
System.out.println(sequencia);              // "akt"`,
    pontosChave: [
      "Em substring(inicio, fim), o fim não entra.",
      "Concatenar num laço? Use StringBuilder.",
      "equals diferencia maiúsculas; equalsIgnoreCase não.",
    ],
    armadilha: "substring(5, 8) para pegar 4 caracteres: pega só 3, porque o fim é exclusivo.",
  },
  15: {
    titulo: "ArrayList",
    analogia: "O tatame enche e esvazia o treino todo: gente chega, gente sai. Array tem tamanho fixo; ArrayList cresce e encolhe conforme precisa.",
    explicacao: [
      "List<String> lista = new ArrayList<>(); cria uma lista vazia. add(x) adiciona no fim, add(i, x) insere na posição i e empurra o resto, get(i) lê, set(i, x) troca, remove(i) tira e puxa o resto, size() informa o tamanho.",
      "Pegadinha com List<Integer>: remove(1) remove a POSIÇÃO 1. Para remover o valor 1, use remove(Integer.valueOf(1)).",
      "Não remova elementos de dentro de um for-each que está percorrendo a mesma lista: use removeIf ou um Iterator.",
    ],
    exemplo: `List<String> fila = new ArrayList<>();
fila.add("Ana");          // [Ana]
fila.add("Bia");          // [Ana, Bia]
fila.add(0, "Caio");      // [Caio, Ana, Bia]
fila.remove(1);           // [Caio, Bia]
System.out.println(fila.size());   // 2

fila.removeIf(nome -> nome.startsWith("B"));   // remoção segura: [Caio]`,
    pontosChave: [
      "size() para listas, length para arrays, length() para Strings.",
      "add(i, x) e remove(i) deslocam os elementos seguintes.",
      "Para remover durante a iteração, use removeIf.",
    ],
    armadilha: "fila.remove(nome) dentro de for (String nome : fila): pode lançar ConcurrentModificationException.",
  },
  16: {
    titulo: "HashMap",
    analogia: "Você não procura o nome de cada colega olhando o tatame inteiro: chama pelo nome e ele aparece. O Map vai direto pela chave, sem percorrer tudo.",
    explicacao: [
      "Map<Chave, Valor> associa chaves únicas a valores. put(chave, valor) grava ou SUBSTITUI, get(chave) lê, containsKey verifica, size() conta as chaves.",
      "get de uma chave que não existe devolve null. Atribuir isso a um int primitivo lança NullPointerException. Use getOrDefault(chave, padrao).",
      "Padrão clássico de contagem: mapa.put(x, mapa.getOrDefault(x, 0) + 1), ou mapa.merge(x, 1, Integer::sum).",
    ],
    exemplo: `Map<String, Integer> vitorias = new HashMap<>();
vitorias.put("Ana", 3);
vitorias.put("Bia", 1);
vitorias.put("Ana", vitorias.get("Ana") + 1);    // substitui: Ana = 4

int caio = vitorias.getOrDefault("Caio", 0);      // 0, sem exceção

for (Map.Entry<String, Integer> entrada : vitorias.entrySet()) {
    System.out.println(entrada.getKey() + ": " + entrada.getValue());
}`,
    pontosChave: [
      "Chave repetida no put substitui; não duplica.",
      "Chave ausente no get vira null; prefira getOrDefault.",
      "HashMap não garante ordem de iteração.",
    ],
    armadilha: "int saldo = mapa.get(\"chaveQueNaoExiste\"); compila, mas lança NullPointerException ao rodar.",
  },
  17: {
    titulo: "Classes e objetos",
    analogia: "Cada atleta tem sua faixa, seu peso e seu histórico, mas todos seguem o mesmo regulamento. A classe é o regulamento; cada objeto é um atleta com estado próprio.",
    explicacao: [
      "Uma classe define atributos (estado) e métodos (comportamento). new cria um objeto, e o construtor inicializa o estado.",
      "Variáveis de objeto guardam REFERÊNCIAS. Em a = b, as duas apontam para o mesmo objeto: mudar por uma muda para a outra.",
      "Encapsulamento: deixe os atributos private e exponha métodos que validam as regras. Dentro do construtor, this.atributo diferencia o atributo do parâmetro de mesmo nome.",
    ],
    exemplo: `class Atleta {
    private final String nome;
    private int vitorias;

    Atleta(String nome) {
        this.nome = nome;          // this.nome = atributo; nome = parâmetro
    }

    void registrarVitoria() { vitorias++; }
    int getVitorias() { return vitorias; }
}

// dentro do main:
Atleta ana = new Atleta("Ana");
Atleta mesma = ana;                // mesma referência, não uma cópia
mesma.registrarVitoria();
System.out.println(ana.getVitorias());   // 1`,
    pontosChave: [
      "Classe é o molde; objeto é a instância criada com new.",
      "Atribuir um objeto copia a referência, não o objeto.",
      "Atributos private + métodos que validam = encapsulamento.",
    ],
    armadilha: "nome = nome; no construtor atribui o parâmetro a ele mesmo. O atributo continua null.",
  },
  18: {
    titulo: "Exceções",
    analogia: "Todo mundo vai para posições ruins. O faixa preta não é quem nunca cai: é quem tem a saída treinada. try/catch é a saída treinada do seu código.",
    explicacao: [
      "Quando uma exceção é lançada, o resto do bloco try é pulado e o controle vai para o primeiro catch compatível. finally roda SEMPRE, com ou sem exceção, e até quando há return.",
      "Exceções são objetos: você as lança com throw new TipoDaExcecao(\"mensagem\").",
      "Capture só o que você sabe tratar. Um catch vazio esconde o problema em vez de resolver.",
    ],
    exemplo: `static int lerIdade(String texto) {
    try {
        int idade = Integer.parseInt(texto);   // pode lançar exceção
        if (idade < 0) throw new IllegalArgumentException("Idade negativa");
        return idade;
    } catch (NumberFormatException erro) {
        System.out.println("Não é número: " + texto);
        return -1;
    } finally {
        System.out.println("Leitura finalizada");   // roda sempre
    }
}`,
    pontosChave: [
      "Depois da exceção, o resto do try não roda.",
      "finally roda sempre, inclusive antes de um return.",
      "throw new: exceção é objeto.",
    ],
    armadilha: "catch (Exception e) { } vazio: o programa segue quebrado e ninguém fica sabendo.",
  },
  19: {
    titulo: "Matrizes na prática",
    analogia: "O tatame tem linhas e colunas de placas. Girar, somar e cruzar linhas com colunas é saber se mover no espaço inteiro, não só numa direção.",
    explicacao: [
      "Uma matriz pode ser percorrida linha por linha com for-each: cada linha é um int[].",
      "Transpor troca linhas por colunas: uma matriz L×C vira C×L, e o elemento [i][j] vai para [j][i].",
      "Pense sempre nas dimensões antes de criar a matriz de destino. A maioria dos erros vem de inverter linhas e colunas.",
    ],
    exemplo: `int[][] placar = {{1, 2, 3}, {4, 5, 6}};   // 2x3

for (int[] linha : placar) {                 // cada linha é um int[]
    int total = 0;
    for (int ponto : linha) total += ponto;
    System.out.print(total + " ");           // 6 15
}

int[][] transposta = new int[3][2];          // dimensões invertidas
for (int i = 0; i < 2; i++)
    for (int j = 0; j < 3; j++)
        transposta[j][i] = placar[i][j];`,
    pontosChave: [
      "Linhas: matriz.length. Colunas: matriz[0].length.",
      "Transposta: L×C vira C×L e [i][j] vai para [j][i].",
      "Desenhe a grade no papel antes de codar.",
    ],
    armadilha: "Criar a transposta com as dimensões originais: estoura o índice em matrizes não quadradas.",
  },
  20: {
    titulo: "Algoritmos e eficiência",
    analogia: "Faixa preta é eficiência: mínimo de energia, máximo de resultado. Aqui o código não precisa só funcionar, precisa funcionar rápido quando os dados crescem.",
    explicacao: [
      "Big-O mede como o trabalho cresce com n. Um laço: O(n). Dois laços aninhados sobre n: O(n²). Dividir pela metade a cada passo: O(log n).",
      "Dois ponteiros: num array ordenado, um ponteiro em cada ponta que se aproximam conforme a soma fica pequena ou grande. Troca O(n²) por O(n).",
      "Memoização: guardar resultados já calculados para não recalcular. Transforma o Fibonacci recursivo de exponencial em linear, mas só se você GUARDAR o resultado.",
    ],
    exemplo: `static long[] memoria = new long[100];

static long fib(int n) {
    if (n <= 1) return n;
    if (memoria[n] != 0) return memoria[n];          // já calculado
    return memoria[n] = fib(n - 1) + fib(n - 2);     // calcula e guarda
}
// sem memória: fib(50) faz bilhões de chamadas
// com memória: cerca de 100`,
    pontosChave: [
      "Laços aninhados sobre n = O(n²).",
      "Dois ponteiros em dados ordenados evitam testar todos os pares.",
      "Memoização = consultar antes e guardar depois.",
    ],
    armadilha: "Consultar a memória mas esquecer de gravar nela: a otimização nunca acontece.",
  },
};
