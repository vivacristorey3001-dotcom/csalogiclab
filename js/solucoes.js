/* ==========================================================================
   CSA Logic Lab — Soluções Didáticas em Python (EXCLUSIVO PARA O PROFESSOR)
   Código simples, passo a passo e amplamente comentado para explicação em
   sala de aula com estudantes de 10 a 17 anos. Nunca exibido aos alunos.
   ========================================================================== */

window.SOLUCOES_OBI = {
  // ---------------- Módulo 1: Entrada, Saída e Expressões
  tomadas: `# Passo 1: Ler os 4 números da mesma linha separados por espaço
texto = input().split()
t1 = int(texto[0])
t2 = int(texto[1])
t3 = int(texto[2])
t4 = int(texto[3])

# Passo 2: Somar todas as entradas das réguas
total_entradas = t1 + t2 + t3 + t4

# Passo 3: Descontar as 3 entradas usadas para ligar uma régua na outra
aparelhos = total_entradas - 3

# Passo 4: Mostrar o resultado final
print(aparelhos)`,

  domino: `# Passo 1: Ler o número N
n = int(input())

# Passo 2: Aplicar a fórmula (N + 1) * (N + 2) / 2
# Usamos // (divisão inteira) para o resultado sair sem ".0"
total_pecas = (n + 1) * (n + 2) // 2

# Passo 3: Mostrar a resposta
print(total_pecas)`,

  piso: `# Passo 1: Ler a largura L e o comprimento C (um por linha)
largura = int(input())
comprimento = int(input())

# Passo 2: Calcular as lajotas inteiras (Tipo 1)
tipo1 = largura * comprimento + (largura - 1) * (comprimento - 1)

# Passo 3: Calcular as meias lajotas das bordas (Tipo 2)
tipo2 = 2 * (largura - 1) + 2 * (comprimento - 1)

# Passo 4: Imprimir uma resposta por linha
print(tipo1)
print(tipo2)`,

  bondinho: `# Passo 1: Ler a quantidade de alunos e de monitores
alunos = int(input())
monitores = int(input())

# Passo 2: Somar o total de pessoas na cabine
total_pessoas = alunos + monitores

# Passo 3: Conferir se cabe na capacidade máxima de 50 pessoas
if total_pessoas <= 50:
    print("S")
else:
    print("N")`,

  monica: `# Passo 1: Ler a idade de Dona Mônica e de dois filhos
monica = int(input())
filho1 = int(input())
filho2 = int(input())

# Passo 2: Descobrir a idade do terceiro filho
filho3 = monica - filho1 - filho2

# Passo 3: Encontrar qual dos três é o mais velho
mais_velho = filho1
if filho2 > mais_velho:
    mais_velho = filho2
if filho3 > mais_velho:
    mais_velho = filho3

print(mais_velho)`,

  teleferico: `# Passo 1: Ler a capacidade C da cabine e o número de alunos A
capacidade = int(input())
alunos = int(input())

# Passo 2: Em toda viagem vai 1 monitor, então sobram (C - 1) vagas para alunos
vagas_por_viagem = capacidade - 1

# Passo 3: Dividir os alunos pelas vagas por viagem
viagens = alunos // vagas_por_viagem
sobra = alunos % vagas_por_viagem

# Se sobrou algum aluno, precisamos de mais 1 viagem
if sobra > 0:
    viagens = viagens + 1

print(viagens)`,

  // ---------------- Módulo 2: Estruturas Condicionais
  basquete: `# Passo 1: Ler a distância do arremesso
distancia = int(input())

# Passo 2: Verificar em qual faixa de pontuação a distância se encaixa
if distancia <= 800:
    print(1)
elif distancia <= 1400:
    print(2)
else:
    print(3)`,

  fliper: `# Passo 1: Ler as posições das portinhas P e R na mesma linha
linha = input().split()
p = int(linha[0])
r = int(linha[1])

# Passo 2: Seguir o caminho da bolinha passo a passo
if p == 0:
    print("C")
else:
    if r == 0:
        print("B")
    else:
        print("A")`,

  gangorra: `# Passo 1: Ler os 4 valores da linha
dados = input().split()
p1 = int(dados[0])
c1 = int(dados[1])
p2 = int(dados[2])
c2 = int(dados[3])

# Passo 2: Calcular a força de cada lado da gangorra
lado_esquerdo = p1 * c1
lado_direito = p2 * c2

# Passo 3: Comparar os dois lados
if lado_esquerdo == lado_direito:
    print(0)
elif lado_esquerdo > lado_direito:
    print(-1)
else:
    print(1)`,

  parimpar: `# Passo 1: Ler a escolha de Alice (0 = par, 1 = ímpar)
escolha_alice = int(input())

# Passo 2: Ler os dedos mostrados na segunda linha
dedos = input().split()
d1 = int(dedos[0])
d2 = int(dedos[1])

# Passo 3: Somar os dedos e ver o resto da divisão por 2 (0 = par, 1 = ímpar)
soma = d1 + d2
resto = soma % 2

# Passo 4: Se o resto bater com a escolha de Alice, ela venceu
if resto == escolha_alice:
    print("Alice")
else:
    print("Bob")`,

  triangulo: `# Passo 1: Ler os três lados do triângulo
lados = input().split()
a = int(lados[0])
b = int(lados[1])
c = int(lados[2])

# Passo 2: Cada lado precisa ser menor que a soma dos outros dois
if a < b + c and b < a + c and c < a + b:
    print("S")
else:
    print("N")`,

  bissexto: `# Passo 1: Ler o ano
ano = int(input())

# Passo 2: Conferir a regra do calendário gregoriano
if ano % 400 == 0:
    print("S")
elif ano % 4 == 0 and ano % 100 != 0:
    print("S")
else:
    print("N")`,

  // ---------------- Módulo 3: Estruturas de Repetição
  garcom: `# Passo 1: Ler quantas bandejas o garçom levou
n = int(input())

# Passo 2: Criar um contador para os copos quebrados
copos_quebrados = 0

# Passo 3: Ler cada bandeja uma por uma
for i in range(n):
    bandeja = input().split()
    latas = int(bandeja[0])
    copos = int(bandeja[1])

    # Se havia mais latas que copos, os copos quebraram
    if latas > copos:
        copos_quebrados = copos_quebrados + copos

print(copos_quebrados)`,

  saldo: `# Passo 1: Ler a quantidade de dias N e o saldo inicial S
linha = input().split()
n = int(linha[0])
saldo_atual = int(linha[1])

# Passo 2: O menor saldo começa sendo o próprio saldo inicial
menor_saldo = saldo_atual

# Passo 3: Aplicar cada movimentação e atualizar o menor saldo
for i in range(n):
    movimento = int(input())
    saldo_atual = saldo_atual + movimento

    if saldo_atual < menor_saldo:
        menor_saldo = saldo_atual

print(menor_saldo)`,

  lampadas: `# Passo 1: Ler N e a lista de interruptores apertados
n = int(input())
comandos = input().split()

# Passo 2: As duas lâmpadas começam apagadas (0)
lampada_a = 0
lampada_b = 0

# Passo 3: Percorrer cada comando
for item in comandos:
    botao = int(item)
    if botao == 1:
        # Inverte apenas a lâmpada A
        lampada_a = 1 - lampada_a
    else:
        # Botão 2 inverte A e B
        lampada_a = 1 - lampada_a
        lampada_b = 1 - lampada_b

print(lampada_a)
print(lampada_b)`,

  codigo100: `# Passo 1: Ler a quantidade N e a sequência de bits
n = int(input())
bits = input().split()

# Passo 2: Contar quantas vezes aparece "1", "0", "0" seguidos
contador = 0
for i in range(n - 2):
    if bits[i] == "1" and bits[i + 1] == "0" and bits[i + 2] == "0":
        contador = contador + 1

print(contador)`,

  consecutivos: `# Passo 1: Ler N e a sequência de números
n = int(input())
numeros = input().split()

# Passo 2: Guardar a maior sequência encontrada e a sequência atual
maior = 1
atual = 1

# Passo 3: Comparar cada número com o anterior
for i in range(1, n):
    if numeros[i] == numeros[i - 1]:
        atual = atual + 1
    else:
        atual = 1

    if atual > maior:
        maior = atual

print(maior)`,

  zero: `# Passo 1: Ler quantos números serão ditados
n = int(input())

# Passo 2: Usar uma lista como pilha para guardar os números válidos
pilha = []

for i in range(n):
    numero = int(input())
    if numero == 0:
        # O zero apaga o último número válido
        if len(pilha) > 0:
            pilha.pop()
    else:
        pilha.append(numero)

# Passo 3: Somar os números que permaneceram na pilha
soma = 0
for valor in pilha:
    soma = soma + valor

print(soma)`,

  // ---------------- Módulo 4: Vetores e Matrizes
  milhao: `# Passo 1: Ler o total de dias
n = int(input())

soma = 0
dia_alcancado = 0

# Passo 2: Somar os acessos dia após dia
for dia in range(1, n + 1):
    acessos = int(input())
    soma = soma + acessos

    # Guarda o primeiro dia em que atingiu 1 milhão
    if soma >= 1000000 and dia_alcancado == 0:
        dia_alcancado = dia

print(dia_alcancado)`,

  picos: `# Passo 1: Ler N e as altitudes convertidas para inteiros
n = int(input())
altitudes = [int(x) for x in input().split()]

# Passo 2: Verificar apenas os pontos internos (de 1 até n - 2)
qtd_picos = 0
for i in range(1, n - 1):
    if altitudes[i] > altitudes[i - 1] and altitudes[i] > altitudes[i + 1]:
        qtd_picos = qtd_picos + 1

print(qtd_picos)`,

  campo_minado: `# Passo 1: Ler N e o tabuleiro (uma célula por linha)
n = int(input())
tabuleiro = []
for i in range(n):
    tabuleiro.append(int(input()))

# Passo 2: Para cada posição, somar a própria célula e seus vizinhos válidos
for i in range(n):
    minas = tabuleiro[i]
    if i > 0:
        minas = minas + tabuleiro[i - 1]
    if i + 1 < n:
        minas = minas + tabuleiro[i + 1]
    print(minas)`,

  quadrado: `# Passo 1: Ler a matriz 3x3
m = []
for i in range(3):
    linha = [int(x) for x in input().split()]
    m.append(linha)

# Passo 2: Usar a soma da primeira linha como referência
alvo = m[0][0] + m[0][1] + m[0][2]
eh_magico = True

# Conferir as 3 linhas e as 3 colunas
for i in range(3):
    soma_linha = m[i][0] + m[i][1] + m[i][2]
    soma_col = m[0][i] + m[1][i] + m[2][i]
    if soma_linha != alvo or soma_col != alvo:
        eh_magico = False

# Conferir as 2 diagonais
diag1 = m[0][0] + m[1][1] + m[2][2]
diag2 = m[0][2] + m[1][1] + m[2][0]
if diag1 != alvo or diag2 != alvo:
    eh_magico = False

if eh_magico:
    print(alvo)
else:
    print(-1)`,

  fita: `# Passo 1: Ler N e a fita inicial
n = int(input())
fita = [int(x) for x in input().split()]

# Começamos supondo distância 9 (o máximo permitido) para todas as casas
dist = [9] * n

# Passo 2: Varredura da esquerda para a direita
atual = 9
for i in range(n):
    if fita[i] == 0:
        atual = 0
    elif atual < 9:
        atual = atual + 1
    dist[i] = atual

# Passo 3: Varredura da direita para a esquerda, mantendo a menor distância
atual = 9
for i in range(n - 1, -1, -1):
    if fita[i] == 0:
        atual = 0
    elif atual < 9:
        atual = atual + 1
    if atual < dist[i]:
        dist[i] = atual

# Passo 4: Imprimir separado por espaço
print(" ".join(str(x) for x in dist))`,

  torre: `# Passo 1: Ler o tamanho N e a matriz N×N
n = int(input())
matriz = []
for i in range(n):
    linha = [int(x) for x in input().split()]
    matriz.append(linha)

# Passo 2: Pré-calcular a soma de cada linha e de cada coluna
soma_linha = [0] * n
soma_coluna = [0] * n
for i in range(n):
    for j in range(n):
        soma_linha[i] = soma_linha[i] + matriz[i][j]
        soma_coluna[j] = soma_coluna[j] + matriz[i][j]

# Passo 3: Testar cada casa (i, j) subtraindo 2x o valor dela
melhor = -1
for i in range(n):
    for j in range(n):
        peso = soma_linha[i] + soma_coluna[j] - 2 * matriz[i][j]
        if peso > melhor:
            melhor = peso

print(melhor)`,

  // ---------------- Módulo 5: Cadeias de Caracteres
  vestibular: `# Passo 1: Ler N, o gabarito e as respostas do candidato
n = int(input())
gabarito = input().strip()
respostas = input().strip()

# Passo 2: Comparar letra por letra na mesma posição
acertos = 0
for i in range(n):
    if gabarito[i] == respostas[i]:
        acertos = acertos + 1

print(acertos)`,

  palindromo: `# Passo 1: Ler a frase, deixar tudo minúsculo e remover espaços
frase = input().lower().replace(" ", "")

# Passo 2: Inverter a frase lendo de trás para frente
invertida = frase[::-1]

# Passo 3: Comparar a frase limpa com ela invertida
if frase == invertida:
    print("S")
else:
    print("N")`,

  risada: `# Passo 1: Ler a risada
risada = input().strip().lower()

# Passo 2: Guardar apenas as vogais na ordem em que aparecem
vogais = ""
for letra in risada:
    if letra in "aeiou":
        vogais = vogais + letra

# Passo 3: Conferir se a sequência de vogais é palíndromo
if vogais == vogais[::-1]:
    print("S")
else:
    print("N")`,

  anagrama: `# Passo 1: Ler as duas frases, limpar espaços e deixar em minúsculas
f1 = input().lower().replace(" ", "")
f2 = input().lower().replace(" ", "")

# Passo 2: Se as letras ordenadas forem idênticas, são anagramas
if sorted(f1) == sorted(f2):
    print("S")
else:
    print("N")`,

  freq_letra: `# Passo 1: Ler o texto e contar cada letra em um dicionário
texto = input().lower()
contagem = {}

for letra in texto:
    if letra.isalpha():
        if letra in contagem:
            contagem[letra] = contagem[letra] + 1
        else:
            contagem[letra] = 1

# Passo 2: Achar a letra com maior contagem (em empate, menor no alfabeto)
melhor_letra = ""
maior_qtd = -1
for letra in sorted(contagem.keys()):
    if contagem[letra] > maior_qtd:
        maior_qtd = contagem[letra]
        melhor_letra = letra

print(melhor_letra, maior_qtd)`,

  cesar: `# Passo 1: Ler o deslocamento K e a mensagem
k = int(input()) % 26
mensagem = input()

resultado = ""
# Passo 2: Deslocar cada letra mantendo maiúsculas, minúsculas e espaços
for c in mensagem:
    if "a" <= c <= "z":
        pos = ord(c) - ord("a")
        nova_pos = (pos + k) % 26
        resultado = resultado + chr(ord("a") + nova_pos)
    elif "A" <= c <= "Z":
        pos = ord(c) - ord("A")
        nova_pos = (pos + k) % 26
        resultado = resultado + chr(ord("A") + nova_pos)
    else:
        resultado = resultado + c

print(resultado)`,

  // ---------------- Módulo 6: Aritmética e Divisibilidade
  multiplos_ab: `# Passo 1: Ler A, B e K
a, b, k = [int(x) for x in input().split()]

# Passo 2: Contar múltiplos de 1 até B e subtrair os de 1 até (A - 1)
ate_b = b // k
antes_de_a = (a - 1) // k

print(ate_b - antes_de_a)`,

  divisores: `# Passo 1: Ler o número N
n = int(input())

# Passo 2: Testar divisores apenas até a raiz quadrada de N
# Cada divisor d menor que raiz(N) traz seu par (n // d)
total = 0
d = 1
while d * d <= n:
    if n % d == 0:
        if d * d == n:
            total = total + 1
        else:
            total = total + 2
    d = d + 1

print(total)`,

  mdc_fracao: `import math

# Passo 1: Ler as duas frações A/B e C/D
a, b, c, d = [int(x) for x in input().split()]

# Passo 2: Somar as frações: (A*D + C*B) / (B*D)
numerador = a * d + c * b
denominador = b * d

# Passo 3: Simplificar dividindo ambos pelo Máximo Divisor Comum (MDC)
mdc = math.gcd(numerador, denominador)
print(numerador // mdc, denominador // mdc)`,

  primos_ate: `# Passo 1: Ler N
n = int(input())

if n < 2:
    print(0)
else:
    # Passo 2: Criar uma tabela marcando todos de 2 até N como candidatos a primo
    eh_primo = [True] * (n + 1)
    eh_primo[0] = False
    eh_primo[1] = False

    # Passo 3: Crivo de Eratóstenes — riscar os múltiplos de cada primo
    p = 2
    while p * p <= n:
        if eh_primo[p]:
            multiplo = p * p
            while multiplo <= n:
                eh_primo[multiplo] = False
                multiplo = multiplo + p
        p = p + 1

    # Passo 4: Contar quantos permaneceram marcados como True
    qtd = 0
    for valor in eh_primo:
        if valor:
            qtd = qtd + 1
    print(qtd)`,

  potencia_mod: `# Passo 1: Ler base A, expoente B e módulo M
a, b, m = [int(x) for x in input().split()]

# Passo 2: Exponenciação binária passo a passo (rápida mesmo para B = 10^9)
resultado = 1 % m
base = a % m
expoente = b

while expoente > 0:
    # Se o expoente é ímpar, multiplicamos a base atual no resultado
    if expoente % 2 == 1:
        resultado = (resultado * base) % m
    # Elevamos a base ao quadrado e dividimos o expoente por 2
    base = (base * base) % m
    expoente = expoente // 2

print(resultado)`,

  soma_mult: `import math

# Passo 1: Ler N, A e B
n, a, b = [int(x) for x in input().split()]

# Função auxiliar: soma dos múltiplos de k de 1 até N usando fórmula de PA
def soma_multiplos(k):
    qtd = n // k
    return k * qtd * (qtd + 1) // 2

# Passo 2: Somar múltiplos de A + múltiplos de B e tirar os repetidos (MMC)
mmc = (a * b) // math.gcd(a, b)
resposta = soma_multiplos(a) + soma_multiplos(b) - soma_multiplos(mmc)

print(resposta)`,

  // ---------------- Módulo 7: Ordenação e Estratégia Gulosa
  fila_recreio: `# Passo 1: Ler N e as notas na ordem de chegada
n = int(input())
chegada = [int(x) for x in input().split()]

# Passo 2: Criar uma cópia ordenada da maior nota para a menor
ordenada = sorted(chegada, reverse=True)

# Passo 3: Contar quantos alunos ficaram na mesma posição
mesmo_lugar = 0
for i in range(n):
    if chegada[i] == ordenada[i]:
        mesmo_lugar = mesmo_lugar + 1

print(mesmo_lugar)`,

  troco: `# Passo 1: Ler o valor V do troco
valor = int(input())

# Passo 2: Testar sempre da maior moeda para a menor (estratégia gulosa)
moedas = [100, 50, 25, 10, 5, 1]
total_moedas = 0

for moeda in moedas:
    qtd = valor // moeda
    total_moedas = total_moedas + qtd
    valor = valor % moeda

print(total_moedas)`,

  olimpiadas: `# Passo 1: Ler número de países N e modalidades M
n, m = [int(x) for x in input().split()]

ouro = [0] * (n + 1)
prata = [0] * (n + 1)
bronze = [0] * (n + 1)

# Passo 2: Contar as medalhas de cada país
for i in range(m):
    o, p, b = [int(x) for x in input().split()]
    ouro[o] = ouro[o] + 1
    prata[p] = prata[p] + 1
    bronze[b] = bronze[b] + 1

# Passo 3: Ordenar por mais ouro, mais prata, mais bronze e menor número do país
paises = list(range(1, n + 1))
paises.sort(key=lambda id_pais: (-ouro[id_pais], -prata[id_pais], -bronze[id_pais], id_pais))

print(" ".join(str(p) for p in paises))`,

  fechadura: `# Passo 1: Ler N pinos, altura alvo M e as alturas atuais
n, m = [int(x) for x in input().split()]
pinos = [int(x) for x in input().split()]

# Passo 2: Ajustar da esquerda para a direita um pino de cada vez
movimentos = 0
for i in range(n - 1):
    diferenca = m - pinos[i]
    movimentos = movimentos + abs(diferenca)
    pinos[i] = pinos[i] + diferenca
    pinos[i + 1] = pinos[i + 1] + diferenca

print(movimentos)`,

  caixas_pilha: `# Passo 1: Ler N caixas, capacidade C e os pesos
n, cap = [int(x) for x in input().split()]
pesos = [int(x) for x in input().split()]

# Passo 2: Ordenar os pesos do mais leve para o mais pesado
pesos.sort()

# Passo 3: Tentar juntar a caixa mais leve (esq) com a mais pesada (dir)
esq = 0
dir_ = n - 1
viagens = 0

while esq <= dir_:
    if esq < dir_ and pesos[esq] + pesos[dir_] <= cap:
        esq = esq + 1
    dir_ = dir_ - 1
    viagens = viagens + 1

print(viagens)`,

  dentista: `# Passo 1: Ler todas as N consultas (início, fim)
n = int(input())
consultas = []
for i in range(n):
    ini, fim = [int(x) for x in input().split()]
    consultas.append((fim, ini))

# Passo 2: Ordenar pelo horário de TÉRMINO mais cedo
consultas.sort()

# Passo 3: Escolher sempre a próxima consulta que começa depois da última escolhida
atendidas = 0
ultimo_fim = -1
for fim, ini in consultas:
    if ini >= ultimo_fim:
        atendidas = atendidas + 1
        ultimo_fim = fim

print(atendidas)`,

  // ---------------- Módulo 8: Prefixos, Dois Ponteiros e Busca Binária
  soma_prefixo: `# Passo 1: Ler N, Q e o vetor de números
n, q = [int(x) for x in input().split()]
arr = [int(x) for x in input().split()]

# Passo 2: Montar o vetor de somas acumuladas (prefixos)
prefixo = [0] * (n + 1)
for i in range(n):
    prefixo[i + 1] = prefixo[i] + arr[i]

# Passo 3: Responder cada consulta [L, R] em uma única subtração
for _ in range(q):
    l, r = [int(x) for x in input().split()]
    print(prefixo[r] - prefixo[l - 1])`,

  janela_minima: `# Passo 1: Ler N, alvo K e a lista de números positivos
n, k = [int(x) for x in input().split()]
arr = [int(x) for x in input().split()]

# Passo 2: Usar janela deslizante (dois ponteiros: inicio e fim)
inicio = 0
soma_atual = 0
menor_tam = n + 1

for fim in range(n):
    soma_atual = soma_atual + arr[fim]

    # Enquanto a soma já atingiu K, tentamos encolher pelo início
    while soma_atual >= k:
        tamanho = fim - inicio + 1
        if tamanho < menor_tam:
            menor_tam = tamanho
        soma_atual = soma_atual - arr[inicio]
        inicio = inicio + 1

if menor_tam <= n:
    print(menor_tam)
else:
    print(-1)`,

  soma_casas: `# Passo 1: Ler N, a lista ordenada de casas e a soma desejada K
n = int(input())
casas = [int(x) for x in input().split()]
k = int(input())

# Passo 2: Colocar um ponteiro no começo e outro no final
esq = 0
dir_ = n - 1

while esq < dir_:
    soma = casas[esq] + casas[dir_]
    if soma == k:
        print(casas[esq], casas[dir_])
        break
    elif soma < k:
        esq = esq + 1
    else:
        dir_ = dir_ - 1`,

  busca_binaria: `# Passo 1: Ler N, Q, o vetor ordenado e as consultas
n, q = [int(x) for x in input().split()]
lista = [int(x) for x in input().split()]
consultas = [int(x) for x in input().split()]

# Função de busca binária clássica (retorna posição de 1 a N ou -1)
def buscar(alvo):
    ini = 0
    fim = n - 1
    while ini <= fim:
        meio = (ini + fim) // 2
        if lista[meio] == alvo:
            return meio + 1
        elif lista[meio] < alvo:
            ini = meio + 1
        else:
            fim = meio - 1
    return -1

for x in consultas:
    print(buscar(x))`,

  ogros: `import bisect

# Passo 1: Ler N faixas, M ogros, os limites, os prêmios e as forças
n, m = [int(x) for x in input().split()]
faixas = [int(x) for x in input().split()]
premios = [int(x) for x in input().split()]
forcas = [int(x) for x in input().split()]

# Passo 2: bisect_right acha direto o índice da faixa de cada força em O(log N)
respostas = []
for f in forcas:
    indice = bisect.bisect_right(faixas, f)
    respostas.append(str(premios[indice]))

print(" ".join(respostas))`,

  corte_madeira: `# Passo 1: Ler N árvores, meta M de madeira e as alturas
n, m = [int(x) for x in input().split()]
alturas = [int(x) for x in input().split()]

# Passo 2: Busca binária na altura H da serra (entre 0 e a maior árvore)
menor_h = 0
maior_h = max(alturas)
resposta = 0

while menor_h <= maior_h:
    meio = (menor_h + maior_h) // 2

    # Calcular quanta madeira colhemos cortando na altura "meio"
    madeira = 0
    for h in alturas:
        if h > meio:
            madeira = madeira + (h - meio)

    if madeira >= m:
        resposta = meio       # Funcionou! Tentamos subir ainda mais a serra
        menor_h = meio + 1
    else:
        maior_h = meio - 1    # Faltou madeira, precisamos abaixar a serra

print(resposta)`,

  // ---------------- Módulo 9: Grafos (BFS, DFS e Componentes)
  costa: `# Passo 1: Ler dimensões M×N e o mapa de '#' e '.'
m, n = [int(x) for x in input().split()]
mapa = [input().strip() for _ in range(m)]

# Direções: cima, baixo, esquerda, direita
direcoes = [(-1, 0), (1, 0), (0, -1), (0, 1)]
costas = 0

# Passo 2: Conferir cada célula de terra '#'
for i in range(m):
    for j in range(n):
        if mapa[i][j] == "#":
            eh_costa = False
            for di, dj in direcoes:
                ni = i + di
                nj = j + dj
                # Se sair do mapa ou encostar em '.', é costa
                if ni < 0 or ni >= m or nj < 0 or nj >= n or mapa[ni][nj] == ".":
                    eh_costa = True
            if eh_costa:
                costas = costas + 1

print(costas)`,

  familias_troia: `from collections import deque

# Passo 1: Ler N pessoas e M ligações de parentesco
n, m = [int(x) for x in input().split()]
vizinhos = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = [int(x) for x in input().split()]
    vizinhos[a].append(b)
    vizinhos[b].append(a)

# Passo 2: Contar componentes conexas usando BFS
visitado = [False] * (n + 1)
familias = 0

for pessoa in range(1, n + 1):
    if not visitado[pessoa]:
        familias = familias + 1
        fila = deque([pessoa])
        visitado[pessoa] = True
        while fila:
            atual = fila.popleft()
            for prox in vizinhos[atual]:
                if not visitado[prox]:
                    visitado[prox] = True
                    fila.append(prox)

print(familias)`,

  ilhas_grade: `from collections import deque

# Passo 1: Ler a grade M×N
m, n = [int(x) for x in input().split()]
grade = [list(input().strip()) for _ in range(m)]
direcoes = [(-1, 0), (1, 0), (0, -1), (0, 1)]

# Passo 2: Sempre que achar '1', contar +1 e marcar toda a região conectada
total = 0
for i in range(m):
    for j in range(n):
        if grade[i][j] == "1":
            total = total + 1
            grade[i][j] = "0"
            fila = deque([(i, j)])
            while fila:
                ci, cj = fila.popleft()
                for di, dj in direcoes:
                    ni, nj = ci + di, cj + dj
                    if 0 <= ni < m and 0 <= nj < n and grade[ni][nj] == "1":
                        grade[ni][nj] = "0"
                        fila.append((ni, nj))

print(total)`,

  labirinto_bfs: `from collections import deque

# Passo 1: Ler o labirinto e localizar S (início) e T (destino)
m, n = [int(x) for x in input().split()]
grade = [input().strip() for _ in range(m)]
si = sj = ti = tj = 0
for i in range(m):
    for j in range(n):
        if grade[i][j] == "S":
            si, sj = i, j
        if grade[i][j] == "T":
            ti, tj = i, j

# Passo 2: BFS guarda a menor distância em passos desde S
dist = [[-1] * n for _ in range(m)]
dist[si][sj] = 0
fila = deque([(si, sj)])
direcoes = [(-1, 0), (1, 0), (0, -1), (0, 1)]

while fila:
    ci, cj = fila.popleft()
    for di, dj in direcoes:
        ni, nj = ci + di, cj + dj
        if 0 <= ni < m and 0 <= nj < n and grade[ni][nj] != "#" and dist[ni][nj] == -1:
            dist[ni][nj] = dist[ci][cj] + 1
            fila.append((ni, nj))

print(dist[ti][tj])`,

  bipartido: `from collections import deque

# Passo 1: Ler o grafo de conflitos
n, m = [int(x) for x in input().split()]
adj = [[] for _ in range(n + 1)]
for _ in range(m):
    a, b = [int(x) for x in input().split()]
    adj[a].append(b)
    adj[b].append(a)

# Passo 2: Tentar pintar os nós com time 1 e time -1
time = [0] * (n + 1)
possivel = True

for i in range(1, n + 1):
    if time[i] == 0:
        time[i] = 1
        fila = deque([i])
        while fila and possivel:
            u = fila.popleft()
            for v in adj[u]:
                if time[v] == 0:
                    time[v] = -time[u]
                    fila.append(v)
                elif time[v] == time[u]:
                    possivel = False

print("S" if possivel else "N")`,

  diametro_arvore: `from collections import deque

# Passo 1: Ler os N nós e as N - 1 arestas da árvore
n = int(input())
adj = [[] for _ in range(n + 1)]
for _ in range(n - 1):
    a, b = [int(x) for x in input().split()]
    adj[a].append(b)
    adj[b].append(a)

# Função BFS que devolve o nó mais distante e a distância até ele
def bfs_mais_longe(inicio):
    dist = [-1] * (n + 1)
    dist[inicio] = 0
    fila = deque([inicio])
    mais_longe = inicio
    while fila:
        u = fila.popleft()
        if dist[u] > dist[mais_longe]:
            mais_longe = u
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                fila.append(v)
    return mais_longe, dist[mais_longe]

# Passo 2: Dupla BFS — ponta mais distante do nó 1, e ponta mais distante dela
ponta, _ = bfs_mais_longe(1)
_, diametro = bfs_mais_longe(ponta)
print(diametro)`,

  // ---------------- Módulo 10: Programação Dinâmica
  escada_dp: `# Passo 1: Ler a quantidade de degraus N
n = int(input())
MOD = 1000000007

# Passo 2: dp[i] guarda de quantas formas chegamos ao degrau i
if n == 1:
    print(1)
else:
    dp = [0] * (n + 1)
    dp[0] = 1
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = (dp[i - 1] + dp[i - 2]) % MOD
    print(dp[n])`,

  kadane: `# Passo 1: Ler N e a lista de inteiros (pode ter negativos)
n = int(input())
numeros = [int(x) for x in input().split()]

# Passo 2: Algoritmo de Kadane — a cada número, decidimos continuar ou recomeçar
soma_atual = numeros[0]
melhor_soma = numeros[0]

for i in range(1, n):
    x = numeros[i]
    if soma_atual + x > x:
        soma_atual = soma_atual + x
    else:
        soma_atual = x

    if soma_atual > melhor_soma:
        melhor_soma = soma_atual

print(melhor_soma)`,

  caminho_grade: `# Passo 1: Ler dimensões M×N e os valores da grade
m, n = [int(x) for x in input().split()]
grade = [[int(x) for x in input().split()] for _ in range(m)]

# Passo 2: Criar tabela dp com a maior soma para chegar em cada casa (i, j)
dp = [[0] * n for _ in range(m)]
for i in range(m):
    for j in range(n):
        if i == 0 and j == 0:
            dp[i][j] = grade[i][j]
        elif i == 0:
            dp[i][j] = dp[i][j - 1] + grade[i][j]
        elif j == 0:
            dp[i][j] = dp[i - 1][j] + grade[i][j]
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]) + grade[i][j]

print(dp[m - 1][n - 1])`,

  moedas_dp: `# Passo 1: Ler quantidade de moedas N, alvo V e os valores das moedas
n, alvo = [int(x) for x in input().split()]
moedas = [int(x) for x in input().split()]

# Passo 2: dp[s] guarda o menor número de moedas para formar o valor s
INFINITO = 1000000000
dp = [INFINITO] * (alvo + 1)
dp[0] = 0

for s in range(1, alvo + 1):
    for moeda in moedas:
        if s >= moeda and dp[s - moeda] + 1 < dp[s]:
            dp[s] = dp[s - moeda] + 1

if dp[alvo] == INFINITO:
    print(-1)
else:
    print(dp[alvo])`,

  lis_dp: `import bisect

# Passo 1: Ler N e a sequência
n = int(input())
seq = [int(x) for x in input().split()]

# Passo 2: finais[k] guarda o menor último valor de uma subsequência crescente de tamanho k+1
finais = []
for x in seq:
    pos = bisect.bisect_left(finais, x)
    if pos == len(finais):
        finais.append(x)
    else:
        finais[pos] = x

print(len(finais))`,

  mochila_dp: `# Passo 1: Ler número de itens N e capacidade W da mochila
n, capacidade = [int(x) for x in input().split()]

# Passo 2: dp[c] guarda o maior valor que cabe com peso total até c
dp = [0] * (capacidade + 1)

for _ in range(n):
    peso, valor = [int(x) for x in input().split()]
    # Percorremos de trás para frente para não usar o mesmo item 2 vezes
    for c in range(capacidade, peso - 1, -1):
        novo_valor = dp[c - peso] + valor
        if novo_valor > dp[c]:
            dp[c] = novo_valor

print(max(dp))`,
};
