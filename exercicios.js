// Drills de cada técnica. Cada etapa é validada no navegador.
// Tipos: output (prever saída), choice (múltipla escolha), fill (completar lacunas __0__),
//        bug (clicar na linha com defeito, índice 0-based), parsons (montar o código na ordem).

const temporadaUm = [
  {
    id: 1,
    titulo: "A balança",
    conceito: "Variáveis e operadores",
    historia:
      "Chegaram 17 kg de grão verde e o torrador tem 5 cestos. Antes de ligar o fogo, alguém precisa fazer a conta direito — e em Java, dividir inteiros tem pegadinha.",
    etapas: [
      {
        tipo: "output",
        enunciado: "O que este trecho imprime? Uma linha por println.",
        codigo: `int graos = 17;
int cestos = 5;
System.out.println(graos / cestos);
System.out.println(graos % cestos);
System.out.println(graos / 2.0);`,
        resposta: "3\n2\n8.5",
        explicacao: "17 / 5 = 3 (divisão inteira), 17 % 5 = 2 (resto) e 17 / 2.0 = 8.5 porque 2.0 é double.",
      },
      {
        tipo: "fill",
        enunciado: "Troque os valores de copoA e copoB usando uma variável auxiliar.",
        codigo: `int copoA = 10, copoB = 20;
int temp = copoA;
copoA = copoB;
copoB = __0__;
// agora copoA == 20 e copoB == 10`,
        respostas: [["temp"]],
        explicacao: "temp guardou o 10 original de copoA. Depois de copoA = copoB, copoB recebe temp.",
      },
      {
        tipo: "bug",
        enunciado: "A média deveria ser 12.5, mas sai 12.0. Clique na linha com defeito.",
        codigo: `int idade = 20;
int anos = 5;
double media = (idade + anos) / 2;
System.out.println(media);`,
        linhaBug: 2,
        explicacao: "(20 + 5) / 2 é int / int = 12, e só depois vira 12.0. Correção: dividir por 2.0.",
      },
      {
        tipo: "parsons",
        enunciado: "Monte o conversor de Celsius para Fahrenheit. Uma linha sobra.",
        linhas: [
          "Scanner sc = new Scanner(System.in);",
          "double celsius = sc.nextDouble();",
          "double fahrenheit = celsius * 9 / 5 + 32;",
          'System.out.println(celsius + "°C = " + fahrenheit + "°F");',
        ],
        distratores: ["int fahrenheit = celsius * 9 / 5 + 32;"],
        explicacao: "A linha com int fahrenheit nem compila: double → int exige cast explícito (perda de precisão).",
      },
    ],
    bonus: {
      enunciado:
        "Leia um total de segundos (ex.: 3725) e imprima no formato hh:mm:ss (01:02:05). Use só / e %.",
      solucao: `Scanner sc = new Scanner(System.in);
int totalSegundos = sc.nextInt();
int horas = totalSegundos / 3600;
int minutos = (totalSegundos % 3600) / 60;
int segundos = totalSegundos % 60;
System.out.printf("%02d:%02d:%02d%n", horas, minutos, segundos);`,
    },
  },

  {
    id: 2,
    titulo: "O termômetro",
    conceito: "Condicionais",
    historia:
      "O torrador marca a temperatura do tambor e o painel precisa dizer o ponto da torra. Um if fora de ordem e o lote inteiro vira carvão.",
    etapas: [
      {
        tipo: "output",
        enunciado: "O que aparece no painel?",
        codigo: `int temp = 205;
if (temp > 230) {
    System.out.println("QUEIMOU");
} else if (temp > 210) {
    System.out.println("TORRA ESCURA");
} else if (temp > 195) {
    System.out.println("TORRA MEDIA");
} else {
    System.out.println("TORRA CLARA");
}`,
        resposta: "TORRA MEDIA",
        explicacao: "205 não é > 230 nem > 210, mas é > 195. Só esse bloco roda.",
      },
      {
        tipo: "choice",
        enunciado: "Qual o valor de x?",
        codigo: `boolean x = (5 > 3) && !(2 == 2) || (10 % 3 == 1);`,
        opcoes: ["true", "false", "Erro de compilação", "1"],
        resposta: 0,
        explicacao: "(true && false) = false. Depois false || (1 == 1) = true.",
      },
      {
        tipo: "fill",
        enunciado: "Complete a regra de ano bissexto (a cafeteria abre em 29/02?).",
        codigo: `boolean bissexto =
    (ano % 4 == 0 && ano % 100 != 0) || ano % __0__ == 0;`,
        respostas: [["400"]],
        explicacao: "Divisível por 4 e não por 100, OU divisível por 400.",
      },
      {
        tipo: "bug",
        enunciado: "Mesmo digitando a senha certa, o caixa não abre. Ache a linha.",
        codigo: `Scanner sc = new Scanner(System.in);
String senha = sc.nextLine();
if (senha == "moka42") {
    System.out.println("Caixa aberto");
}`,
        linhaBug: 2,
        explicacao: "== compara referências, não conteúdo. Use senha.equals(\"moka42\").",
      },
    ],
    bonus: {
      enunciado:
        "Leia três lados e diga se formam um triângulo e de qual tipo (equilátero, isósceles, escaleno).",
      solucao: `int ladoA = sc.nextInt(), ladoB = sc.nextInt(), ladoC = sc.nextInt();
if (ladoA + ladoB <= ladoC || ladoA + ladoC <= ladoB || ladoB + ladoC <= ladoA) {
    System.out.println("Não é triângulo");
} else if (ladoA == ladoB && ladoB == ladoC) {
    System.out.println("Equilátero");
} else if (ladoA == ladoB || ladoB == ladoC || ladoA == ladoC) {
    System.out.println("Isósceles");
} else {
    System.out.println("Escaleno");
}`,
    },
  },

  {
    id: 3,
    titulo: "A fila de pedidos",
    conceito: "Laço for",
    historia:
      "Manhã de segunda, fila na porta. O for é o barista que atende um por um — desde que você diga onde começa, onde para e de quanto em quanto anda.",
    etapas: [
      {
        tipo: "output",
        enunciado: "Qual o valor final de soma?",
        codigo: `int soma = 0;
for (int i = 1; i <= 10; i += 3) {
    soma += i;
}
System.out.println(soma);`,
        resposta: "22",
        explicacao: "i vale 1, 4, 7, 10. Soma = 22.",
      },
      {
        tipo: "output",
        enunciado: "E este, o que imprime?",
        codigo: `for (int i = 5; i > 0; i -= 2) {
    System.out.print(i + " ");
}`,
        resposta: "5 3 1",
        explicacao: "5, 3, 1 — o próximo seria -1, que falha em i > 0.",
      },
      {
        tipo: "fill",
        enunciado: "Complete o FizzBuzz da cafeteria.",
        codigo: `for (int i = 1; i <= 15; i++) {
    if (i % __0__ == 0) System.out.println("FizzBuzz");
    else if (i % 3 == 0) System.out.println("Fizz");
    else if (i % 5 == 0) System.out.println("Buzz");
    else System.out.println(i);
}`,
        respostas: [["15"]],
        explicacao: "Múltiplo de 3 e de 5 = múltiplo de 15. Ele vem primeiro senão o Fizz ganharia.",
      },
      {
        tipo: "bug",
        enunciado: "Era para chamar as senhas de 1 até 10. A senha 10 nunca é chamada.",
        codigo: `// Deve imprimir de 1 até 10
for (int i = 1; i < 10; i++) {
    System.out.println("Senha " + i);
}`,
        linhaBug: 1,
        explicacao: "i < 10 para em 9. Use i <= 10.",
      },
    ],
    bonus: {
      enunciado: "Leia n e imprima a tabuada de n de 1 a 10 no formato \"7 x 3 = 21\".",
      solucao: `int n = sc.nextInt();
for (int i = 1; i <= 10; i++) {
    System.out.println(n + " x " + i + " = " + (n * i));
}`,
    },
  },

  {
    id: 4,
    titulo: "O cofre",
    conceito: "Laço while",
    historia:
      "O cofre do caixa usa a soma dos dígitos do código como verificação. Você não sabe quantos dígitos virão — trabalho para o while.",
    etapas: [
      {
        tipo: "output",
        enunciado: "Qual a soma dos dígitos impressa?",
        codigo: `int n = 4721;
int soma = 0;
while (n > 0) {
    soma += n % 10;
    n /= 10;
}
System.out.println(soma);`,
        resposta: "14",
        explicacao: "1 + 2 + 7 + 4 = 14.",
      },
      {
        tipo: "choice",
        enunciado: "Quantas vezes \"bip\" é impresso?",
        codigo: `int x = 100;
while (x > 1) {
    System.out.println("bip");
    x /= 3;
}`,
        opcoes: ["3", "4", "5", "33"],
        resposta: 1,
        explicacao: "x passa por 100, 33, 11, 3 (4 bips) e chega a 1, que encerra o laço.",
      },
      {
        tipo: "parsons",
        enunciado: "Monte o código que inverte o número (1234 → 4321). Duas linhas sobram.",
        linhas: [
          "int n = 1234;",
          "int invertido = 0;",
          "while (n > 0) {",
          "    invertido = invertido * 10 + n % 10;",
          "    n /= 10;",
          "}",
          "System.out.println(invertido);",
        ],
        distratores: ["    n %= 10;", "    invertido = n % 10;"],
        explicacao: "invertido * 10 abre espaço para o novo dígito; n /= 10 consome n até zerar.",
      },
      {
        tipo: "bug",
        enunciado: "O cliente tem 3 tentativas, mas o sistema mostra 4. Qual linha?",
        codigo: `int tentativas = 3;
while (tentativas >= 0) {
    System.out.println("Restam " + tentativas);
    tentativas--;
}`,
        linhaBug: 1,
        explicacao: ">= 0 deixa passar o 0. Use tentativas > 0.",
      },
    ],
    bonus: {
      enunciado:
        "Jogo de adivinhação: sorteie um número de 1 a 100 e leia palpites até acertar, dizendo \"maior\" ou \"menor\". No fim, mostre quantas tentativas foram.",
      solucao: `int numeroSecreto = new java.util.Random().nextInt(100) + 1;
int palpite = 0, tentativas = 0;
while (palpite != numeroSecreto) {
    palpite = sc.nextInt();
    tentativas++;
    if (palpite < numeroSecreto) System.out.println("maior");
    else if (palpite > numeroSecreto) System.out.println("menor");
}
System.out.println("Acertou em " + tentativas);`,
    },
  },

  {
    id: 5,
    titulo: "A prova de xícara",
    conceito: "Arrays",
    historia:
      "Cinco provadores deram nota para o lote. O dono quer saber a maior nota e quem deu — sem olhar a planilha.",
    etapas: [
      {
        tipo: "output",
        enunciado: "O que é impresso?",
        codigo: `int[] notas = {3, 8, 1, 9, 4};
int maior = notas[0];
int posicao = 0;
for (int i = 1; i < notas.length; i++) {
    if (notas[i] > maior) {
        maior = notas[i];
        posicao = i;
    }
}
System.out.println(maior + " em " + posicao);`,
        resposta: "9 em 3",
        explicacao: "O 9 está na posição 3 (0:3, 1:8, 2:1, 3:9).",
      },
      {
        tipo: "choice",
        enunciado: "O que acontece ao executar?",
        codigo: `int[] provadores = new int[5];
System.out.println(provadores[5]);`,
        opcoes: ["Imprime 0", "Imprime null", "ArrayIndexOutOfBoundsException", "Erro de compilação"],
        resposta: 2,
        explicacao: "Índices válidos: 0 a 4. O compilador não verifica; o erro estoura em tempo de execução.",
      },
      {
        tipo: "fill",
        enunciado: "Complete o cálculo da média das notas.",
        codigo: `double[] notas = {7.5, 8.0, 9.5};
double soma = 0;
for (double nota : notas) soma += nota;
double media = soma / notas.__0__;`,
        respostas: [["length"]],
        explicacao: "notas.length vale 3. Em String seria length(), com parênteses.",
      },
      {
        tipo: "parsons",
        enunciado: "Conte quantas leituras de umidade vieram negativas (sensor com defeito). Duas linhas sobram.",
        linhas: [
          "int[] dados = {4, -2, 7, -9, 0, -1};",
          "int negativos = 0;",
          "for (int i = 0; i < dados.length; i++) {",
          "    if (dados[i] < 0) {",
          "        negativos++;",
          "    }",
          "}",
          "System.out.println(negativos);",
        ],
        distratores: ["for (int i = 0; i <= dados.length; i++) {", "        negativos = dados[i];"],
        explicacao: "<= dados.length acessaria dados[6] e quebraria. negativos = dados[i] copiaria o valor em vez de contar.",
      },
    ],
    bonus: {
      enunciado: "Leia 10 inteiros num array e imprima-os em ordem inversa, depois a quantidade de pares.",
      solucao: `int[] numeros = new int[10];
int pares = 0;
for (int i = 0; i < numeros.length; i++) {
    numeros[i] = sc.nextInt();
    if (numeros[i] % 2 == 0) pares++;
}
for (int i = numeros.length - 1; i >= 0; i--) {
    System.out.print(numeros[i] + " ");
}
System.out.println("\\nPares: " + pares);`,
    },
  },

  {
    id: 6,
    titulo: "As etiquetas",
    conceito: "Strings",
    historia:
      "A impressora de etiquetas enlouqueceu e está imprimindo os nomes de trás para frente. Hora de entender String por dentro.",
    etapas: [
      {
        tipo: "output",
        enunciado: "Qual etiqueta sai da impressora?",
        codigo: `String nome = "MOKA";
String invertido = "";
for (int i = nome.length() - 1; i >= 0; i--) {
    invertido += nome.charAt(i);
}
System.out.println(invertido);`,
        resposta: "AKOM",
        explicacao: "Lê A, K, O, M nessa ordem e concatena: AKOM.",
      },
      {
        tipo: "choice",
        enunciado: "O que é impresso?",
        codigo: `String bebida = "java";
bebida.toUpperCase();
System.out.println(bebida);`,
        opcoes: ["java", "JAVA", "Java", "Erro de compilação"],
        resposta: 0,
        explicacao: "toUpperCase devolve uma nova String, que foi descartada. Seria preciso bebida = bebida.toUpperCase().",
      },
      {
        tipo: "fill",
        enunciado: "Complete para contar as vogais do pedido.",
        codigo: `String pedido = "expresso duplo";
int vogais = 0;
for (char letra : pedido.toCharArray()) {
    if ("aeiou".__0__(letra) >= 0) vogais++;
}`,
        respostas: [["indexOf"]],
        explicacao: "indexOf(letra) devolve -1 quando a letra não é vogal. Resultado: 5 vogais.",
      },
      {
        tipo: "bug",
        enunciado: "O verificador de palíndromo explode com StringIndexOutOfBoundsException. Qual linha?",
        codigo: `String palavra = "radar";
boolean ehPalindromo = true;
for (int i = 0; i < palavra.length() / 2; i++) {
    if (palavra.charAt(i) != palavra.charAt(palavra.length() - i)) {
        ehPalindromo = false;
    }
}`,
        linhaBug: 3,
        explicacao: "palavra.length() - 0 = 5, fora do intervalo 0..4. O espelho de i é palavra.length() - 1 - i.",
      },
    ],
    bonus: {
      enunciado:
        "Leia uma frase e diga se é palíndromo ignorando espaços e maiúsculas (\"Socorram me subi no onibus em Marrocos\").",
      solucao: `String frase = sc.nextLine().replace(" ", "").toLowerCase();
boolean ehPalindromo = true;
for (int i = 0, j = frase.length() - 1; i < j; i++, j--) {
    if (frase.charAt(i) != frase.charAt(j)) {
        ehPalindromo = false;
        break;
    }
}
System.out.println(ehPalindromo ? "Palíndromo" : "Não é");`,
    },
  },

  {
    id: 7,
    titulo: "O livro de receitas",
    conceito: "Métodos",
    historia:
      "Cada bebida virou uma receita reutilizável. Métodos são isso: escreva uma vez, chame quantas vezes quiser — mas entenda o que entra e o que sai.",
    etapas: [
      {
        tipo: "output",
        enunciado: "O que é impresso?",
        codigo: `static int dobro(int valor) { return valor * 2; }
static int dobroMaisUm(int valor) { return dobro(valor) + 1; }

// dentro do main:
System.out.println(dobroMaisUm(dobro(3)));`,
        resposta: "13",
        explicacao: "dobro(3) = 6; dobroMaisUm(6) = dobro(6) + 1 = 13.",
      },
      {
        tipo: "choice",
        enunciado: "Qual valor é impresso?",
        codigo: `static void zerar(int numero) { numero = 0; }

// dentro do main:
int estoque = 42;
zerar(estoque);
System.out.println(estoque);`,
        opcoes: ["0", "42", "Erro de compilação", "null"],
        resposta: 1,
        explicacao: "numero é uma cópia de estoque. Zerar a cópia não mexe no original.",
      },
      {
        tipo: "fill",
        enunciado: "Complete o método fatorial.",
        codigo: `static long fatorial(int n) {
    long resultado = 1;
    for (int i = 2; i <= n; i++) {
        resultado __0__ i;
    }
    return resultado;
}`,
        respostas: [["*=", "=resultado*"]],
        explicacao: "resultado *= i multiplica o acumulador a cada volta.",
      },
      {
        tipo: "parsons",
        enunciado: "Monte o método ehPrimo. Duas linhas sobram.",
        linhas: [
          "static boolean ehPrimo(int n) {",
          "    if (n < 2) return false;",
          "    for (int i = 2; i * i <= n; i++) {",
          "        if (n % i == 0) return false;",
          "    }",
          "    return true;",
          "}",
        ],
        distratores: ["        else return true;", "    for (int i = 2; i <= n; i++) {"],
        explicacao: "else return true decidiria na primeira volta (9 viraria primo). i <= n testaria n % n e diria que todo número não é primo.",
      },
    ],
    bonus: {
      enunciado:
        "Crie um método mdc(a, b) pelo algoritmo de Euclides e use-o para escrever mmc(a, b).",
      solucao: `static int mdc(int a, int b) {
    while (b != 0) {
        int resto = a % b;
        a = b;
        b = resto;
    }
    return a;
}

static int mmc(int a, int b) {
    return a / mdc(a, b) * b;
}`,
    },
  },

  {
    id: 8,
    titulo: "As prateleiras",
    conceito: "Laços aninhados e matrizes",
    historia:
      "O estoque é uma estante: linhas de prateleiras, colunas de pacotes. Um laço dentro do outro percorre tudo — e é aqui que muita gente se perde.",
    etapas: [
      {
        tipo: "output",
        enunciado: "Desenhe a saída.",
        codigo: `for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`,
        resposta: "*\n**\n***\n****",
        explicacao: "Linha 1 tem 1 estrela, linha 2 tem 2... até 4.",
      },
      {
        tipo: "choice",
        enunciado: "Quantos \"x\" são impressos?",
        codigo: `for (int i = 0; i < 4; i++)
    for (int j = i; j < 4; j++)
        System.out.print("x");`,
        opcoes: ["6", "8", "10", "16"],
        resposta: 2,
        explicacao: "4 + 3 + 2 + 1 = 10.",
      },
      {
        tipo: "fill",
        enunciado: "Some a diagonal principal da matriz.",
        codigo: `int[][] matriz = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
int soma = 0;
for (int i = 0; i < matriz.length; i++) {
    soma += matriz[i][__0__];
}
// soma == 15`,
        respostas: [["i"]],
        explicacao: "matriz[0][0] + matriz[1][1] + matriz[2][2] = 1 + 5 + 9 = 15.",
      },
      {
        tipo: "bug",
        enunciado: "A estante tem 2 prateleiras e 5 colunas, mas só 2 colunas são preenchidas. Ache a linha.",
        codigo: `int[][] estante = new int[2][5];
for (int i = 0; i < estante.length; i++) {
    for (int j = 0; j < estante.length; j++) {
        estante[i][j] = i + j;
    }
}`,
        linhaBug: 2,
        explicacao: "Use estante[i].length (5) no laço interno. estante.length vale 2.",
      },
    ],
    bonus: {
      enunciado: "Imprima uma pirâmide centralizada de altura n com asteriscos (n = 4 → 1, 3, 5, 7 estrelas).",
      solucao: `for (int i = 1; i <= n; i++) {
    for (int espaco = 0; espaco < n - i; espaco++) System.out.print(" ");
    for (int estrela = 0; estrela < 2 * i - 1; estrela++) System.out.print("*");
    System.out.println();
}`,
    },
  },

  {
    id: 9,
    titulo: "O coador",
    conceito: "Recursão",
    historia:
      "A água passa pelo coador, que passa por outro coador, que passa por outro... até o caso base. Recursão parece mágica até você seguir a pilha com o dedo.",
    etapas: [
      {
        tipo: "output",
        enunciado: "Qual o valor de fib(8)?",
        codigo: `static int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

// dentro do main:
System.out.println(fib(8));`,
        resposta: "21",
        explicacao: "0, 1, 1, 2, 3, 5, 8, 13, 21 — o índice 8 é 21.",
      },
      {
        tipo: "output",
        enunciado: "Atenção à ordem: o que é impresso?",
        codigo: `static void conta(int n) {
    if (n == 0) return;
    conta(n - 1);
    System.out.print(n + " ");
}

// dentro do main:
conta(4);`,
        resposta: "1 2 3 4",
        explicacao: "conta(4) desce até conta(0); na volta, imprime 1, depois 2, 3 e 4.",
      },
      {
        tipo: "fill",
        enunciado: "Complete o caso base da potência.",
        codigo: `static int potencia(int base, int expoente) {
    if (expoente == 0) return __0__;
    return base * potencia(base, expoente - 1);
}`,
        respostas: [["1"]],
        explicacao: "base⁰ = 1, o elemento neutro da multiplicação.",
      },
      {
        tipo: "bug",
        enunciado: "somaDigitos(493) causa StackOverflowError. Qual linha?",
        codigo: `static int somaDigitos(int n) {
    if (n < 10) return n;
    return n % 10 + somaDigitos(n);
}`,
        linhaBug: 2,
        explicacao: "somaDigitos(n) chama a si mesmo com o mesmo n para sempre. Correção: somaDigitos(n / 10).",
      },
    ],
    bonus: {
      enunciado: "Resolva a Torre de Hanói recursivamente para n discos, imprimindo cada movimento.",
      solucao: `static void hanoi(int discos, char origem, char destino, char auxiliar) {
    if (discos == 0) return;
    hanoi(discos - 1, origem, auxiliar, destino);
    System.out.println("Disco " + discos + ": " + origem + " -> " + destino);
    hanoi(discos - 1, auxiliar, destino, origem);
}`,
    },
  },

  {
    id: 10,
    titulo: "A grande inauguração",
    conceito: "Ordenação e busca",
    historia:
      "Abriu a segunda loja e o cardápio tem centenas de itens. Ordenar e buscar rápido deixa de ser teoria — é a fila andando ou não.",
    etapas: [
      {
        tipo: "output",
        enunciado: "Depois de UMA passada do bubble sort, como fica o vetor?",
        codigo: `int[] precos = {5, 1, 4, 2};
for (int j = 0; j < precos.length - 1; j++) {
    if (precos[j] > precos[j + 1]) {
        int aux = precos[j]; precos[j] = precos[j + 1]; precos[j + 1] = aux;
    }
}
System.out.println(Arrays.toString(precos));`,
        resposta: "[1, 4, 2, 5]",
        explicacao: "5↔1 → [1,5,4,2]; 5↔4 → [1,4,5,2]; 5↔2 → [1,4,2,5]. O maior \"borbulhou\" para o fim.",
      },
      {
        tipo: "choice",
        enunciado: "Busca binária num vetor ordenado de 1.000.000 itens. No pior caso, quantas comparações, aproximadamente?",
        codigo: `// a cada passo, metade dos candidatos é descartada`,
        opcoes: ["~20", "~1.000", "~500.000", "~1.000.000"],
        resposta: 0,
        explicacao: "log₂(1.000.000) ≈ 20. Por isso busca binária é O(log n).",
      },
      {
        tipo: "parsons",
        enunciado: "Monte a busca binária. Duas linhas sobram.",
        linhas: [
          "static int buscaBinaria(int[] itens, int alvo) {",
          "    int inicio = 0, fim = itens.length - 1;",
          "    while (inicio <= fim) {",
          "        int meio = (inicio + fim) / 2;",
          "        if (itens[meio] == alvo) return meio;",
          "        if (itens[meio] < alvo) inicio = meio + 1;",
          "        else fim = meio - 1;",
          "    }",
          "    return -1;",
          "}",
        ],
        distratores: ["    while (inicio < fim) {", "        if (itens[meio] < alvo) inicio = meio;"],
        explicacao: "inicio < fim pularia o último candidato. inicio = meio pode travar em laço infinito.",
      },
      {
        tipo: "bug",
        enunciado: "O bubble sort completo lança ArrayIndexOutOfBoundsException. Qual linha?",
        codigo: `for (int i = 0; i < precos.length - 1; i++) {
    for (int j = 0; j < precos.length - i; j++) {
        if (precos[j] > precos[j + 1]) {
            int aux = precos[j]; precos[j] = precos[j + 1]; precos[j + 1] = aux;
        }
    }
}`,
        linhaBug: 1,
        explicacao: "j chega a precos.length - 1 e precos[j + 1] estoura. O limite certo é j < precos.length - 1 - i.",
      },
    ],
    bonus: {
      enunciado:
        "Implemente o selection sort e conte quantas trocas ele faz para {64, 25, 12, 22, 11}. Compare com o bubble sort.",
      solucao: `int[] valores = {64, 25, 12, 22, 11};
int trocas = 0;
for (int i = 0; i < valores.length - 1; i++) {
    int indiceMenor = i;
    for (int j = i + 1; j < valores.length; j++) {
        if (valores[j] < valores[indiceMenor]) indiceMenor = j;
    }
    if (indiceMenor != i) {
        int aux = valores[i];
        valores[i] = valores[indiceMenor];
        valores[indiceMenor] = aux;
        trocas++;
    }
}
System.out.println(Arrays.toString(valores) + " trocas: " + trocas);`,
    },
  },
];

// ---------------------------------------------------------------------------
// Técnicas 11 a 20 (faixas roxa, marrom e preta).
// ---------------------------------------------------------------------------
const temporadaDois = [
  {
    id: 11,
    titulo: "O cardápio",
    conceito: "switch",
    historia:
      "A franquia abriu e o cardápio digital escolhe a bebida pelo número do botão. Esqueça um break e o cliente leva três cafés pelo preço de um.",
    etapas: [
      {
        tipo: "output",
        enunciado: "O cliente apertou o botão 2. O que sai na tela?",
        codigo: `int botao = 2;
switch (botao) {
    case 1: System.out.println("Espresso");
    case 2: System.out.println("Cappuccino");
    case 3: System.out.println("Latte");
        break;
    default: System.out.println("Água");
}`,
        resposta: "Cappuccino\nLatte",
        explicacao: "Entra no case 2, imprime, não encontra break e segue para o case 3, que tem break.",
      },
      {
        tipo: "fill",
        enunciado: "Complete o switch moderno (Java 14+) que devolve o tamanho do copo.",
        codigo: `String tamanho = switch (mililitros) {
    case 50 -> "curto";
    case 100 -> "médio";
    __0__ -> "grande";
};`,
        respostas: [["default"]],
        explicacao: "default cobre qualquer valor não listado. Sem ele, o switch-expressão não compila para int.",
      },
      {
        tipo: "choice",
        enunciado: "Qual destes tipos NÃO pode ser usado como seletor de um switch clássico?",
        codigo: `switch (seletor) { ... }`,
        opcoes: ["int", "String", "enum", "double"],
        resposta: 3,
        explicacao: "switch aceita int, char, String, enum e wrappers. double e float não.",
      },
    ],
    bonus: {
      enunciado: "Crie um menu em switch moderno para 4 bebidas que devolve o preço e trate opção inválida.",
      solucao: `double preco = switch (opcao) {
    case 1 -> 6.50;
    case 2 -> 9.00;
    case 3, 4 -> 11.00;
    default -> throw new IllegalArgumentException("Opção inválida: " + opcao);
};`,
    },
  },

  {
    id: 12,
    titulo: "A máquina de senhas",
    conceito: "do-while, break e continue",
    historia:
      "A máquina de senhas precisa imprimir pelo menos uma vez, mesmo se a fila estiver vazia. E às vezes tem que pular números ou parar no meio.",
    etapas: [
      {
        tipo: "output",
        enunciado: "Quantas senhas saem? O que é impresso?",
        codigo: `int senha = 10;
do {
    System.out.println(senha);
    senha++;
} while (senha < 5);`,
        resposta: "10",
        explicacao: "O corpo roda uma vez (imprime 10); depois 11 < 5 é falso e o laço para.",
      },
      {
        tipo: "output",
        enunciado: "O que é impresso?",
        codigo: `for (int i = 1; i <= 6; i++) {
    if (i == 2) continue;
    if (i == 5) break;
    System.out.print(i);
}`,
        resposta: "134",
        explicacao: "1 imprime, 2 é pulado, 3 e 4 imprimem, no 5 o laço termina.",
      },
      {
        tipo: "bug",
        enunciado: "O menu deveria repetir até o usuário digitar 0, mas sai logo na primeira opção. Qual linha?",
        codigo: `int opcao;
do {
    opcao = scanner.nextInt();
    System.out.println("Opção " + opcao);
} while (opcao == 0);`,
        linhaBug: 4,
        explicacao: "Deve continuar enquanto a opção for diferente de 0: while (opcao != 0).",
      },
    ],
    bonus: {
      enunciado: "Leia notas até o usuário digitar -1 (do-while) e mostre a média, ignorando notas fora de 0 a 10 com continue.",
      solucao: `double soma = 0;
int quantidade = 0;
double nota;
do {
    nota = scanner.nextDouble();
    if (nota == -1) break;
    if (nota < 0 || nota > 10) continue;
    soma += nota;
    quantidade++;
} while (true);
System.out.println(quantidade > 0 ? soma / quantidade : 0);`,
    },
  },

  {
    id: 13,
    titulo: "O caixa rápido",
    conceito: "Ternário, incremento e curto-circuito",
    historia:
      "No caixa rápido tudo é numa linha só. Operadores compactos economizam código — e escondem as pegadinhas favoritas das provas.",
    etapas: [
      {
        tipo: "output",
        enunciado: "O que é impresso?",
        codigo: `int quantidade = 7;
String paridade = quantidade % 2 == 0 ? "par" : "impar";
System.out.println(paridade + (quantidade > 5 ? "!" : "?"));`,
        resposta: "impar!",
        explicacao: "7 é ímpar e 7 > 5, então concatena \"impar\" com \"!\".",
      },
      {
        tipo: "output",
        enunciado: "Pegadinha clássica: o que é impresso?",
        codigo: `int contador = 5;
int total = contador++ + ++contador;
System.out.println(contador + " " + total);`,
        resposta: "7 12",
        explicacao: "contador++ vale 5 (contador vira 6); ++contador vira 7 e vale 7. total = 12, contador = 7.",
      },
      {
        tipo: "choice",
        enunciado: "O que acontece?",
        codigo: `int clientes = 0;
if (clientes != 0 && 100 / clientes > 1) {
    System.out.println("A");
} else {
    System.out.println("B");
}`,
        opcoes: ["Imprime A", "Imprime B", "ArithmeticException", "Não imprime nada"],
        resposta: 1,
        explicacao: "clientes != 0 é falso, então 100 / clientes nem é calculado. Curto-circuito evita a divisão por zero.",
      },
      {
        tipo: "fill",
        enunciado: "Complete o ternário que define o conceito do aluno.",
        codigo: `char conceito = media >= 7 __0__ 'A' : 'R';`,
        respostas: [["?"]],
        explicacao: "media >= 7 ? 'A' : 'R'.",
      },
    ],
    bonus: {
      enunciado: "Sem usar if, escreva uma expressão que devolva o maior de três inteiros usando ternários.",
      solucao: `int maior = (a > b) ? (a > c ? a : c) : (b > c ? b : c);
// Em código real, prefira Math.max(a, Math.max(b, c)) — mais legível.`,
    },
  },

  {
    id: 14,
    titulo: "O mural de recados",
    conceito: "String e StringBuilder",
    historia:
      "O mural da loja recebe recados separados por vírgula e precisa montá-los rápido. É hora de quebrar, cortar e construir texto como um profissional.",
    etapas: [
      {
        tipo: "output",
        enunciado: "O que é impresso?",
        codigo: `String recado = "cafe,leite,acucar";
String[] partes = recado.split(",");
System.out.println(partes.length + " " + partes[1].toUpperCase());`,
        resposta: "3 LEITE",
        explicacao: "[\"cafe\", \"leite\", \"acucar\"]: 3 partes, e partes[1] em maiúsculas é LEITE.",
      },
      {
        tipo: "output",
        enunciado: "E agora?",
        codigo: `StringBuilder placa = new StringBuilder("java");
placa.insert(0, "x").append("!").reverse();
System.out.println(placa);`,
        resposta: "!avajx",
        explicacao: "\"java\" → \"xjava\" → \"xjava!\" → invertido \"!avajx\".",
      },
      {
        tipo: "bug",
        enunciado: "Deveria imprimir 2026, mas imprime 202. Qual linha?",
        codigo: `String codigoLote = "LOTE-2026";
String ano = codigoLote.substring(5, 8);
System.out.println(ano);`,
        linhaBug: 1,
        explicacao: "Os dígitos ocupam 5 a 8. Como fim é exclusivo, use substring(5, 9) ou substring(5).",
      },
      {
        tipo: "choice",
        enunciado: "Qual o resultado?",
        codigo: `System.out.println("Café".equals("café"));`,
        opcoes: ["true", "false", "Erro de compilação", "Depende do sistema"],
        resposta: 1,
        explicacao: "\"C\" ≠ \"c\". Para ignorar a caixa existe equalsIgnoreCase.",
      },
    ],
    bonus: {
      enunciado: "Leia um nome completo e gere as iniciais em maiúsculas (\"ana maria braga\" → \"AMB\") usando StringBuilder.",
      solucao: `String[] nomes = scanner.nextLine().trim().split("\\\\s+");
StringBuilder iniciais = new StringBuilder();
for (String nome : nomes) {
    iniciais.append(Character.toUpperCase(nome.charAt(0)));
}
System.out.println(iniciais);`,
    },
  },

  {
    id: 15,
    titulo: "A lista de espera",
    conceito: "ArrayList",
    historia:
      "Sábado de manhã: a lista de espera cresce, encolhe, alguém fura a fila. Array tem tamanho fixo; ArrayList, não.",
    etapas: [
      {
        tipo: "output",
        enunciado: "Como fica a fila?",
        codigo: `List<String> fila = new ArrayList<>();
fila.add("Ana");
fila.add("Bia");
fila.add("Caio");
fila.remove(0);
fila.add(1, "Duda");
System.out.println(fila);`,
        resposta: "[Bia, Duda, Caio]",
        explicacao: "[Ana, Bia, Caio] → [Bia, Caio] → [Bia, Duda, Caio].",
      },
      {
        tipo: "choice",
        enunciado: "O que é impresso?",
        codigo: `List<Integer> mesas = new ArrayList<>(List.of(10, 20, 30));
mesas.remove(1);
System.out.println(mesas);`,
        opcoes: ["[10, 30]", "[20, 30]", "[10, 20, 30]", "Erro de compilação"],
        resposta: 0,
        explicacao: "remove(1) remove a POSIÇÃO 1 (o 20). Para remover o valor 1 seria remove(Integer.valueOf(1)).",
      },
      {
        tipo: "fill",
        enunciado: "Complete o laço que percorre a lista.",
        codigo: `for (int i = 0; i < fila.__0__(); i++) {
    System.out.println((i + 1) + "º: " + fila.get(i));
}`,
        respostas: [["size"]],
        explicacao: "size() devolve a quantidade atual de elementos da lista.",
      },
      {
        tipo: "bug",
        enunciado: "Remover quem desistiu pode lançar ConcurrentModificationException. Qual linha causa isso?",
        codigo: `for (String cliente : fila) {
    if (cliente.startsWith("B")) {
        fila.remove(cliente);
    }
}`,
        linhaBug: 2,
        explicacao: "Remover durante o for-each invalida o iterador. Use fila.removeIf(c -> c.startsWith(\"B\")).",
      },
    ],
    bonus: {
      enunciado: "Leia nomes até digitar \"fim\", guarde numa ArrayList sem repetir nomes e imprima em ordem alfabética.",
      solucao: `List<String> clientes = new ArrayList<>();
String nome = scanner.nextLine();
while (!nome.equalsIgnoreCase("fim")) {
    if (!clientes.contains(nome)) clientes.add(nome);
    nome = scanner.nextLine();
}
Collections.sort(clientes);
System.out.println(clientes);`,
    },
  },

  {
    id: 16,
    titulo: "O estoque",
    conceito: "HashMap",
    historia:
      "Cada tipo de grão tem um saldo no estoque. Procurar item por item numa lista é lento — um mapa vai direto à chave.",
    etapas: [
      {
        tipo: "output",
        enunciado: "O que é impresso?",
        codigo: `Map<String, Integer> estoque = new HashMap<>();
estoque.put("arabica", 5);
estoque.put("robusta", 3);
estoque.put("arabica", estoque.get("arabica") + 2);
System.out.println(estoque.get("arabica") + " " + estoque.size());`,
        resposta: "7 2",
        explicacao: "arabica vira 7 e o mapa continua com 2 chaves.",
      },
      {
        tipo: "choice",
        enunciado: "O que acontece?",
        codigo: `Map<String, Integer> estoque = new HashMap<>();
int saldo = estoque.get("mocha");`,
        opcoes: ["saldo vale 0", "saldo vale null", "NullPointerException", "Erro de compilação"],
        resposta: 2,
        explicacao: "O auto-unboxing de null para int lança NullPointerException. Use getOrDefault(\"mocha\", 0).",
      },
      {
        tipo: "parsons",
        enunciado: "Monte o contador de frequência de letras. Duas linhas sobram.",
        linhas: [
          "Map<Character, Integer> frequencia = new HashMap<>();",
          "for (char letra : texto.toCharArray()) {",
          "    frequencia.put(letra, frequencia.getOrDefault(letra, 0) + 1);",
          "}",
          "System.out.println(frequencia);",
        ],
        distratores: ["    frequencia.put(letra, 1);", "for (char letra : texto) {"],
        explicacao: "put(letra, 1) sempre zeraria a contagem; String não é iterável direto no for-each, precisa de toCharArray().",
      },
    ],
    bonus: {
      enunciado: "Leia uma frase e mostre a palavra mais repetida e quantas vezes aparece.",
      solucao: `Map<String, Integer> contagem = new HashMap<>();
for (String palavra : scanner.nextLine().toLowerCase().split("\\\\s+")) {
    contagem.merge(palavra, 1, Integer::sum);
}
String maisRepetida = null;
int maiorContagem = 0;
for (Map.Entry<String, Integer> entrada : contagem.entrySet()) {
    if (entrada.getValue() > maiorContagem) {
        maiorContagem = entrada.getValue();
        maisRepetida = entrada.getKey();
    }
}
System.out.println(maisRepetida + " (" + maiorContagem + ")");`,
    },
  },

  {
    id: 17,
    titulo: "O barista",
    conceito: "Classes e objetos",
    historia:
      "Cada xícara agora é um objeto com estado próprio. É aqui que o código para de ser receita solta e vira um sistema.",
    etapas: [
      {
        tipo: "output",
        enunciado: "Quanto café tem a xícara?",
        codigo: `class Xicara {
    int mililitros;
    Xicara(int mililitros) { this.mililitros = mililitros; }
    void encher(int quantidade) {
        mililitros = Math.min(mililitros + quantidade, 200);
    }
}

// dentro do main:
Xicara xicara = new Xicara(150);
xicara.encher(80);
System.out.println(xicara.mililitros);`,
        resposta: "200",
        explicacao: "150 + 80 = 230, mas a xícara comporta no máximo 200.",
      },
      {
        tipo: "choice",
        enunciado: "O que é impresso?",
        codigo: `Xicara minha = new Xicara(100);
Xicara sua = minha;
sua.mililitros = 50;
System.out.println(minha.mililitros);`,
        opcoes: ["100", "50", "150", "Erro de compilação"],
        resposta: 1,
        explicacao: "As duas variáveis apontam para a mesma xícara. Mudar por uma muda para a outra.",
      },
      {
        tipo: "bug",
        enunciado: "new Pedido(\"Ana\").cliente imprime null. Qual linha?",
        codigo: `class Pedido {
    String cliente;
    Pedido(String cliente) {
        cliente = cliente;
    }
}`,
        linhaBug: 3,
        explicacao: "O parâmetro sombreia o atributo; a linha atribui o parâmetro a ele mesmo. Use this.cliente = cliente.",
      },
      {
        tipo: "fill",
        enunciado: "Encapsule o saldo do cartão fidelidade: ninguém de fora pode alterá-lo direto.",
        codigo: `class CartaoFidelidade {
    __0__ int pontos;

    public int getPontos() { return pontos; }
    public void adicionarPontos(int quantidade) {
        if (quantidade > 0) pontos += quantidade;
    }
}`,
        respostas: [["private"]],
        explicacao: "private obriga quem está fora a passar pelos métodos, que validam a regra (só pontos positivos).",
      },
    ],
    bonus: {
      enunciado: "Crie a classe ContaCafe com cliente, lista de itens e um método total() que soma os preços. Use encapsulamento.",
      solucao: `class ContaCafe {
    private final String cliente;
    private final List<Double> precos = new ArrayList<>();

    ContaCafe(String cliente) { this.cliente = cliente; }

    void adicionarItem(double preco) {
        if (preco <= 0) throw new IllegalArgumentException("Preço inválido");
        precos.add(preco);
    }

    double total() {
        double soma = 0;
        for (double preco : precos) soma += preco;
        return soma;
    }
}`,
    },
  },

  {
    id: 18,
    titulo: "A fiscalização",
    conceito: "Exceções",
    historia:
      "O fiscal chegou e o sistema não pode cair na frente dele. Erros vão acontecer — o que importa é como o código reage.",
    etapas: [
      {
        tipo: "output",
        enunciado: "O que é impresso?",
        codigo: `try {
    int[] caixas = new int[2];
    caixas[3] = 1;
    System.out.println("A");
} catch (ArrayIndexOutOfBoundsException erro) {
    System.out.println("B");
} finally {
    System.out.println("C");
}`,
        resposta: "B\nC",
        explicacao: "caixas[3] lança a exceção antes do \"A\"; o catch imprime B e o finally imprime C.",
      },
      {
        tipo: "choice",
        enunciado: "O que acontece?",
        codigo: `int quantidade = Integer.parseInt("12a");`,
        opcoes: ["quantidade vale 12", "quantidade vale 0", "NumberFormatException", "Erro de compilação"],
        resposta: 2,
        explicacao: "\"12a\" não é um inteiro válido. O compilador não percebe; o erro é em tempo de execução.",
      },
      {
        tipo: "fill",
        enunciado: "Complete o lançamento da exceção.",
        codigo: `if (quantidade < 0) {
    throw __0__ IllegalArgumentException("Quantidade negativa");
}`,
        respostas: [["new"]],
        explicacao: "throw new IllegalArgumentException(...) cria e lança a exceção.",
      },
      {
        tipo: "output",
        enunciado: "Pegadinha avançada: o que é impresso?",
        codigo: `static int fecharCaixa() {
    try {
        return 1;
    } finally {
        System.out.print("fim ");
    }
}

// dentro do main:
System.out.println(fecharCaixa());`,
        resposta: "fim 1",
        explicacao: "return 1 é preparado, o finally imprime \"fim \" e só então o 1 chega ao println.",
      },
    ],
    bonus: {
      enunciado: "Leia inteiros com Scanner até receber um válido, tratando InputMismatchException e avisando o usuário.",
      solucao: `int idade;
while (true) {
    try {
        idade = scanner.nextInt();
        break;
    } catch (InputMismatchException erro) {
        System.out.println("Digite só números.");
        scanner.nextLine(); // descarta a entrada inválida
    }
}`,
    },
  },

  {
    id: 19,
    titulo: "O depósito",
    conceito: "Matrizes na prática",
    historia:
      "O depósito central é uma grade de corredores e prateleiras. Girar, somar e cruzar linhas com colunas vira rotina.",
    etapas: [
      {
        tipo: "output",
        enunciado: "O que é impresso?",
        codigo: `int[][] deposito = {{1, 2}, {3, 4}, {5, 6}};
System.out.println(deposito.length + "x" + deposito[0].length + " " + deposito[2][1]);`,
        resposta: "3x2 6",
        explicacao: "3 linhas, 2 colunas; a linha 2, coluna 1 guarda o 6.",
      },
      {
        tipo: "output",
        enunciado: "O que é impresso?",
        codigo: `int[][] vendas = {{1, 2, 3}, {4, 5, 6}};
for (int[] dia : vendas) {
    int totalDia = 0;
    for (int venda : dia) totalDia += venda;
    System.out.print(totalDia + " ");
}`,
        resposta: "6 15",
        explicacao: "1 + 2 + 3 = 6 e 4 + 5 + 6 = 15.",
      },
      {
        tipo: "parsons",
        enunciado: "Monte a transposição (linhas viram colunas). Duas linhas sobram.",
        linhas: [
          "int[][] transposta = new int[matriz[0].length][matriz.length];",
          "for (int i = 0; i < matriz.length; i++) {",
          "    for (int j = 0; j < matriz[0].length; j++) {",
          "        transposta[j][i] = matriz[i][j];",
          "    }",
          "}",
        ],
        distratores: [
          "int[][] transposta = new int[matriz.length][matriz[0].length];",
          "        transposta[i][j] = matriz[j][i];",
        ],
        explicacao: "As dimensões se invertem; o distrator com [i][j] = [j][i] estoura o índice em matrizes não quadradas.",
      },
    ],
    bonus: {
      enunciado: "Gire uma matriz quadrada 90° no sentido horário e imprima o resultado.",
      solucao: `int tamanho = matriz.length;
int[][] girada = new int[tamanho][tamanho];
for (int i = 0; i < tamanho; i++) {
    for (int j = 0; j < tamanho; j++) {
        girada[j][tamanho - 1 - i] = matriz[i][j];
    }
}
for (int[] linha : girada) System.out.println(Arrays.toString(linha));`,
    },
  },

  {
    id: 20,
    titulo: "O mestre de torra",
    conceito: "Algoritmos e eficiência",
    historia:
      "Último teste antes do título de Mestre de Torra. Não basta funcionar: tem que ser rápido. Dois ponteiros, crivo e memoização — o trio que separa iniciante de programador.",
    etapas: [
      {
        tipo: "output",
        enunciado: "Dois ponteiros: qual par soma 13?",
        codigo: `int[] precos = {1, 3, 4, 6, 9};
int esquerda = 0, direita = precos.length - 1, alvo = 13;
while (esquerda < direita) {
    int soma = precos[esquerda] + precos[direita];
    if (soma == alvo) break;
    if (soma < alvo) esquerda++;
    else direita--;
}
System.out.println(precos[esquerda] + "+" + precos[direita]);`,
        resposta: "4+9",
        explicacao: "1+9=10 → 3+9=12 → 4+9=13. Achou em 3 passos, sem testar todos os pares.",
      },
      {
        tipo: "choice",
        enunciado: "Qual a complexidade deste trecho?",
        codigo: `for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++)
        contador++;`,
        opcoes: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
        resposta: 2,
        explicacao: "n × n operações: quadrática. Com n = 10.000 já são 100 milhões.",
      },
      {
        tipo: "fill",
        enunciado: "Complete o Crivo de Eratóstenes.",
        codigo: `boolean[] composto = new boolean[limite + 1];
for (int i = 2; i * i <= limite; i++) {
    if (!composto[i]) {
        for (int multiplo = i * i; multiplo <= limite; multiplo += __0__) {
            composto[multiplo] = true;
        }
    }
}`,
        respostas: [["i"]],
        explicacao: "Pulando de i em i marcamos i², i² + i, i² + 2i... todos múltiplos de i.",
      },
      {
        tipo: "bug",
        enunciado: "Este fib \"memoizado\" continua lento para n = 50. Qual linha?",
        codigo: `static long[] memoria = new long[100];
static long fib(int n) {
    if (n <= 1) return n;
    if (memoria[n] != 0) return memoria[n];
    return fib(n - 1) + fib(n - 2);
}`,
        linhaBug: 4,
        explicacao: "O resultado nunca é guardado. Correção: return memoria[n] = fib(n - 1) + fib(n - 2);",
      },
    ],
    bonus: {
      enunciado: "Dado um array de preços diários, encontre o maior lucro comprando em um dia e vendendo depois, em O(n).",
      solucao: `int menorPreco = Integer.MAX_VALUE;
int maiorLucro = 0;
for (int preco : precos) {
    menorPreco = Math.min(menorPreco, preco);
    maiorLucro = Math.max(maiorLucro, preco - menorPreco);
}
System.out.println(maiorLucro);`,
    },
  },
];

// Ordem pedagógica: 4 técnicas por faixa (branca, azul, roxa, marrom, preta).
window.LOTES = [...temporadaUm, ...temporadaDois];
