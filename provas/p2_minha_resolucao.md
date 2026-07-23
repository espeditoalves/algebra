# MAT0231 — Álgebra II — Minha Prova 2 (questões reais)

> Registro das questões que **de fato caíram** na minha prova (diferente da versão de treino em `P2_resolucao.md`, que usa os enunciados originais da Lista 2). Mantive a numeração exatamente como apareceu na prova.

---

## Questão 1

> Enuncie a definição de: (a) Extensão de corpos; (b) elemento algébrico sobre um corpo; (c) extensão de corpos algébrica.

**(a) Extensão de corpos.** Se $F\subseteq E$ são corpos, com as mesmas operações, dizemos que $E/F$ é uma extensão de corpos.

**(b) Elemento algébrico sobre um corpo.** Dada uma extensão $E/F$ e $u\in E$, dizemos que $u$ é algébrico sobre $F$ se existe um polinômio não-nulo $f(X)\in F[X]$ tal que $f(u)=0$.

**(c) Extensão de corpos algébrica.** Uma extensão $E/F$ é algébrica se todo elemento de $E$ é algébrico sobre $F$.

---

## Questão 2

> $F/\mathbb{Q}$ com $[F:\mathbb{Q}]=2$. Prove que existe $d\in\mathbb{Z}$ com $F=\mathbb{Q}[\sqrt d]$.

**Solução.** Tome $u\in F\setminus\mathbb{Q}$ (existe pois $[F:\mathbb{Q}]=2>1$). Então $\mathbb{Q}\subsetneq\mathbb{Q}(u)\subseteq F$, e $[\mathbb{Q}(u):\mathbb{Q}]$ divide $[F:\mathbb{Q}]=2$ e é $>1$ (pois $u\notin\mathbb{Q}$), logo $[\mathbb{Q}(u):\mathbb{Q}]=2=[F:\mathbb{Q}]$. Pela torre, $[F:\mathbb{Q}(u)]=1$, ou seja $F=\mathbb{Q}(u)$.

O polinômio mínimo de $u$ tem grau 2: $u^2+bu+c=0$ com $b,c\in\mathbb{Q}$. Pela fórmula de Bhaskara,
$$u = \frac{-b\pm\sqrt{b^2-4c}}{2} \quad\Longrightarrow\quad F=\mathbb{Q}(u)=\mathbb{Q}(\sqrt r), \qquad r:=b^2-4c\in\mathbb{Q}.$$

Escreva $r=\dfrac{m}{n}$ com $m,n\in\mathbb{Z}$, $n>0$. Então $\sqrt r=\dfrac{\sqrt{mn}}{n}$, logo $\mathbb{Q}(\sqrt r)=\mathbb{Q}(\sqrt{mn})$. Tomando $d:=mn\in\mathbb{Z}$:
$$F=\mathbb{Q}(\sqrt d)=\mathbb{Q}[\sqrt d]$$
(a última igualdade pois $\sqrt d$ é algébrico, e para elementos algébricos $F[\,\cdot\,]=F(\,\cdot\,)$ — ver seção 7). $\blacksquare$

### Resolução alternativa (vista em aula, quadro do professor)

Essa é a versão do professor para a mesma questão (no quadro aparece numerada 6.5, e usa a letra $E$ em vez de $F$ — aqui traduzo para $F$ para bater com a numeração da prova). A ideia central é a mesma — completar quadrado no polinômio mínimo de grau 2 — mas em vez de invocar a fórmula de Bhaskara pronta, ela reconstrói o "completar quadrado" na mão, direto em termos da base.

> **Nota sobre notação.** No quadro original, as letras $a,b$ são reaproveitadas para dois papéis diferentes: primeiro como coordenadas genéricas de um elemento qualquer de $F$ (Passo 1), depois como os coeficientes fixos e específicos que aparecem em $u^2$ (Passo 2). É fácil ler isso rápido demais e achar que é o "mesmo $a,b$" nos dois lugares — não é. Abaixo uso letras diferentes para cada papel ($x,y$ para coordenadas genéricas; $p,q$ para os coeficientes fixos de $u^2$) para deixar isso inconfundível.

**Estratégia, em uma frase, antes dos detalhes:** queremos achar um único elemento $d\in F$, fora de $\mathbb{Q}$, cujo quadrado $d^2$ já seja um número **inteiro** — porque, se conseguirmos isso, os Passos 6 mostra que esse $d$ sozinho já gera $F$ inteiro (i.e. $F=\mathbb{Q}(d)$), e $d=\sqrt{d^2}$ com $d^2\in\mathbb{Z}$ é exatamente o que o enunciado pede. Cada passo abaixo é uma etapa rumo a esse $d$.

**Passo 1 — montar uma base explícita de $F$.** Como $[F:\mathbb{Q}]=2$, existe uma $\mathbb{Q}$-base de $F$ com exatamente 2 elementos; denote-a por $\{1,u\}$ (aqui $u$ é só *algum* elemento fixado de $F\setminus\mathbb{Q}$ — qualquer um serve). Ou seja, todo elemento de $F$ se escreve de forma única como
$$F = \{\,x+yu \ :\ x,y\in\mathbb{Q}\,\}$$
(aqui $x,y$ variam livremente — é a descrição de **todos** os elementos de $F$, não de um elemento específico).

**Passo 2 — usar que $u^2$ também está em $F$.** Como $u\in F$ e $F$ é corpo (fechado sob produto), $u\cdot u=u^2$ também está em $F$. Mas $u^2$ é só **mais um** elemento de $F$ — logo, pela descrição do Passo 1, ele também se escreve como $x+yu$ para alguma escolha de coordenadas. Chame essas coordenadas específicas (fixas, determinadas por $u$) de $p,q\in\mathbb{Q}$:
$$u^2 = p\cdot1+q\cdot u.$$
(Esse é exatamente o mesmo fato de "$u$ satisfaz um polinômio de grau 2 com coeficientes racionais" da resolução acima — $u^2-qu-p=0$ — só que obtido direto da base, sem precisar invocar "polinômio mínimo" antes. $p,q$ aqui são números fixos, não variam mais.)

**Passo 3 — completar o quadrado.** Lembrando da álgebra do ensino médio: para "resolver" $u^2-qu-p=0$ na mão (sem fórmula pronta), o truque é subtrair metade do coeficiente de $u$, isto é, definir um novo elemento
$$d' := u-\frac q2.$$
A ideia é que, ao subtrair essa constante, o termo em $u^1$ desaparece quando elevamos ao quadrado — sobrando só uma constante racional (veja o Passo 4). Antes de calcular isso, precisamos confirmar que $d'$ ainda serve como gerador, ou seja, que $d'\notin\mathbb{Q}$ (senão estaríamos "descartando" a parte que carrega toda a informação de $u$).

*Por que $d'\notin\mathbb{Q}$?* Suponha, por contradição, que $d'\in\mathbb{Q}$, digamos $d'=c$ com $c\in\mathbb{Q}$. Então $u-\frac q2=c$, ou seja
$$1\cdot u - \Big(\frac q2+c\Big)\cdot 1 = 0,$$
uma combinação $\mathbb{Q}$-linear de $1$ e $u$ que dá zero **sem que os dois coeficientes sejam nulos** (o coeficiente de $u$ é $1\ne0$). Isso contradiz $\{1,u\}$ ser base (logo linearmente independente sobre $\mathbb{Q}$: a única combinação que dá zero é a trivial, $0\cdot1+0\cdot u$). Portanto $d'\notin\mathbb{Q}$, e como $d'=u-\frac q2$ é combinação de elementos de $F$, $d'\in F$. Logo $d'\in F\setminus\mathbb{Q}$ — $d'$ ainda é um gerador válido.

**Passo 4 — o quadrado de $d'$ já é um número racional puro.** Calculando, e usando $u^2=p+qu$ do Passo 2 para substituir $u^2$:
$$(d')^2 = \Big(u-\frac q2\Big)^2 = u^2-qu+\Big(\frac q2\Big)^2 = \underbrace{(p+qu)}_{=\,u^2}-\,qu+\Big(\frac q2\Big)^2 = p+\Big(\frac q2\Big)^2 \ \in\ \mathbb{Q}.$$
Repare: o termo $qu$ que sobrava se cancelou exatamente contra o $-qu$ — esse cancelamento é a razão de termos escolhido subtrair $q/2$ (e não qualquer outro número) no Passo 3. O resultado, $p+(q/2)^2$, não tem mais nenhum $u$: é um número puramente racional.

**Passo 5 — limpar denominadores para obter um inteiro.** $(d')^2$ já é racional, mas pode ter denominador (frações). Escreva $(d')^2=\dfrac rs$ com $r,s\in\mathbb{Z}$, $s\ne0$ (o "$r/s$" nada mais é que $p+(q/2)^2$ reescrito como fração de inteiros). Defina
$$d := d'\cdot s.$$
Como $s\in\mathbb{Q}\setminus\{0\}$ e $d'\notin\mathbb{Q}$, também $d\notin\mathbb{Q}$ (se $d\in\mathbb{Q}$, então $d'=d/s$ também estaria em $\mathbb{Q}$, contradição). Logo $d\in F\setminus\mathbb{Q}$. E agora, multiplicando $(d')^2$ por $s^2$, o denominador $s$ desaparece:
$$d^2 = (d's)^2 = s^2\cdot\frac rs = sr \ \in\ \mathbb{Z}.$$
Ou seja, $d$ é o elemento de $F$ que procurávamos desde o início: fora de $\mathbb{Q}$, e com **quadrado já um número inteiro**. Chame esse inteiro de $D:=d^2=sr\in\mathbb{Z}$. Isso é literalmente dizer que $d=\sqrt D$ (a menos de sinal).

**Passo 6 — fechar com a Torre.** Como $d\in F\setminus\mathbb{Q}$, temos $\mathbb{Q}\subsetneq\mathbb{Q}(d)\subseteq F$. Pelo Teorema da Torre:
$$\underbrace{[F:\mathbb{Q}]}_{=\,2} = [F:\mathbb{Q}(d)]\cdot\underbrace{[\mathbb{Q}(d):\mathbb{Q}]}_{\ge\,2}$$
(o $\ge2$ vale porque $d\notin\mathbb{Q}$, então a extensão $\mathbb{Q}(d)/\mathbb{Q}$ não é trivial). Um produto de dois inteiros positivos dar $2$, com um dos fatores já sendo $\ge2$, só é possível se esse fator for exatamente $2$ e o outro seja $1$: logo $[F:\mathbb{Q}(d)]=1$, ou seja,
$$F = \mathbb{Q}(d) = \mathbb{Q}(\sqrt D) = \mathbb{Q}[\sqrt D], \qquad D=d^2\in\mathbb{Z}. \qquad\blacksquare$$

**Conferindo com um exemplo numérico concreto.** Suponha que, nesse $F$, o elemento $u$ escolhido satisfizesse $u^2 = \frac14+u$ (ou seja, $p=\frac14$, $q=1$ — esses seriam os valores concretos do Passo 2).
- **Passo 3:** $d' := u-\frac q2 = u-\frac12$.
- **Passo 4:** $(d')^2 = p+\big(\frac q2\big)^2 = \frac14+\frac14=\frac12$.
- **Passo 5:** $\frac12=\frac rs$ com $r=1,s=2$. Então $d:=d's = 2u-1$, e $d^2 = s\cdot r = 2\cdot1=2$.
- **Conclusão:** $F=\mathbb{Q}(d)=\mathbb{Q}(\sqrt2)$, ou seja $D=2$.

(Conferência direta: de $u^2=u+\frac14$ vem $4u^2-4u-1=0$, e por Bhaskara $u=\frac{4\pm\sqrt{32}}{8}=\frac{1\pm\sqrt2}{2}$. De fato $2u-1=\pm\sqrt2$, batendo com $d=2u-1$ e $d^2=2$ calculados acima pelo caminho do professor — sem nunca ter usado Bhaskara.)

**Comparando as duas resoluções.** São a mesma ideia de fundo (todo elemento fora de $\mathbb{Q}$ gera $F$ inteiro, e o polinômio mínimo de grau 2 pode ser "completado ao quadrado" para virar uma raiz quadrada pura), mas com uma diferença de execução:
- A resolução de cima usa a fórmula de Bhaskara pronta (que já é, ela mesma, uma versão empacotada de completar quadrado) e só limpa denominadores no final, depois de já ter a raiz.
- A do professor completa o quadrado "na mão" via $d':=u-\frac q2$, prova que $d'\notin\mathbb{Q}$ direto da independência linear da base $\{1,u\}$ (em vez de invocar $u\notin\mathbb{Q}$ genericamente), e escala por $s$ **antes** de saber que é raiz de inteiro — o que já entrega $d^2\in\mathbb{Z}$ diretamente, sem precisar do passo separado "escreva $r=m/n$, tome $d:=mn$".

---

## Questão 3

> Prove que $\mathbb{Q}[\sqrt2,\sqrt3]=\mathbb{Q}[\sqrt2+\sqrt3]$. Calcule $[\mathbb{Q}[\sqrt2,\sqrt3]:\mathbb{Q}]$.
>
> *(Mesma ideia da questão clássica $\mathbb{Q}[\sqrt3,i]=\mathbb{Q}[\sqrt3+i]$, mas aqui com $\sqrt2$ e $\sqrt3$ no lugar de $\sqrt3$ e $i$ — a estratégia é idêntica, só as contas mudam.)*

**Solução.** Seja $\beta:=\sqrt2+\sqrt3$.

**Inclusão $\mathbb{Q}[\beta]\subseteq\mathbb{Q}[\sqrt2,\sqrt3]$, em detalhe:**

O que é $\mathbb{Q}[\beta]$, exatamente? É o conjunto de **todas as expressões polinomiais em $\beta$ com coeficientes racionais**:
$$\mathbb{Q}[\beta] = \{\, a_0+a_1\beta+a_2\beta^2+\cdots+a_n\beta^n \ :\ n\ge0,\ a_i\in\mathbb{Q}\,\}.$$

E o que é $\mathbb{Q}[\sqrt2,\sqrt3]$? É o **menor** anel que contém $\mathbb{Q}$, contém $\sqrt2$, e contém $\sqrt3$, todos ao mesmo tempo — e, por ser anel, é fechado sob soma e produto.

**Passo 1 — $\beta$ está em $\mathbb{Q}[\sqrt2,\sqrt3]$.** Por definição $\beta=\sqrt2+\sqrt3$. Tanto $\sqrt2$ quanto $\sqrt3$ já pertencem a $\mathbb{Q}[\sqrt2,\sqrt3]$ (foi construído justamente para conter os dois). Como $\mathbb{Q}[\sqrt2,\sqrt3]$ é fechado sob soma, a soma também está lá dentro:
$$\beta=\sqrt2+\sqrt3 \ \in\ \mathbb{Q}[\sqrt2,\sqrt3].$$

**Passo 2 — todas as potências de $\beta$ também estão lá.** Como $\beta\in\mathbb{Q}[\sqrt2,\sqrt3]$ e esse conjunto é fechado sob produto, $\beta\cdot\beta=\beta^2$ também está lá, e $\beta^2\cdot\beta=\beta^3$ também, e assim por diante:
$$\beta,\ \beta^2,\ \beta^3,\ \dots,\ \beta^n \ \in\ \mathbb{Q}[\sqrt2,\sqrt3] \quad\text{para todo } n.$$

**Passo 3 — qualquer combinação racional dessas potências também está lá.** Como $\mathbb{Q}[\sqrt2,\sqrt3]$ contém todos os racionais e é fechado sob soma e produto, para quaisquer $a_0,\dots,a_n\in\mathbb{Q}$:
$$a_0+a_1\beta+a_2\beta^2+\cdots+a_n\beta^n \ \in\ \mathbb{Q}[\sqrt2,\sqrt3].$$

**Passo 4 — concluir.** O Passo 3 descreve exatamente os elementos de $\mathbb{Q}[\beta]$ (é a mesma expressão da definição no topo). Logo todo elemento de $\mathbb{Q}[\beta]$ está em $\mathbb{Q}[\sqrt2,\sqrt3]$:
$$\mathbb{Q}[\beta] \ \subseteq\ \mathbb{Q}[\sqrt2,\sqrt3].$$

Em outras palavras: nessa direção, estou mostrando que $\beta$ (e qualquer expressão construída a partir dele) pode ser construído em função de $\sqrt2$ e $\sqrt3$ — não o contrário. Por isso $\mathbb{Q}[\beta]$ não pode ser maior que $\mathbb{Q}[\sqrt2,\sqrt3]$: tudo que existe dentro de $\mathbb{Q}[\beta]$ já era, desde o início, construtível dentro de $\mathbb{Q}[\sqrt2,\sqrt3]$.

**Inclusão reversa — calculando potências de $\beta$:**
$$\beta^2 = (\sqrt2+\sqrt3)^2 = 2+2\sqrt6+3 = 5+2\sqrt6.$$
$$\beta^3 = \beta\cdot\beta^2 = (\sqrt2+\sqrt3)(5+2\sqrt6) = 5\sqrt2+2\sqrt{12}+5\sqrt3+2\sqrt{18}.$$
Simplificando os radicais ($\sqrt{12}=2\sqrt3$, $\sqrt{18}=3\sqrt2$):
$$\beta^3 = 5\sqrt2+4\sqrt3+5\sqrt3+6\sqrt2 = 11\sqrt2+9\sqrt3.$$

Agora temos um sistema linear nas incógnitas $\sqrt2,\sqrt3$:
$$\sqrt2+\sqrt3=\beta, \qquad 11\sqrt2+9\sqrt3=\beta^3.$$

Resolvendo (por exemplo, eliminação): da primeira equação, $\sqrt3=\beta-\sqrt2$. Substituindo na segunda:
$$11\sqrt2+9(\beta-\sqrt2)=\beta^3 \ \Longrightarrow\ 2\sqrt2+9\beta=\beta^3 \ \Longrightarrow\ \sqrt2=\frac{\beta^3-9\beta}{2}.$$
E então:
$$\sqrt3=\beta-\sqrt2=\beta-\frac{\beta^3-9\beta}{2}=\frac{11\beta-\beta^3}{2}.$$

Ambas as expressões, $\sqrt2=\dfrac{\beta^3-9\beta}{2}$ e $\sqrt3=\dfrac{11\beta-\beta^3}{2}$, são polinômios em $\beta$ com coeficientes racionais — logo $\sqrt2,\sqrt3\in\mathbb{Q}[\beta]$.

> **Em outras palavras: aqui estou mostrando que $\sqrt2$ e $\sqrt3$ podem ser construídos em função de $\beta$** — a direção oposta à do Passo 1 (onde $\beta$ era construído em função de $\sqrt2$ e $\sqrt3$). É exatamente essa direção que exige trabalho, porque não é óbvio "desmontar" a soma $\beta=\sqrt2+\sqrt3$ de volta nas duas partes.

Portanto $\mathbb{Q}[\sqrt2,\sqrt3]\subseteq\mathbb{Q}[\beta]$, e concluímos
$$\mathbb{Q}[\sqrt2,\sqrt3] = \mathbb{Q}[\sqrt2+\sqrt3]. \qquad\blacksquare$$

**Grau.**

**Passo 1 — montar a cadeia de corpos.** Para calcular $[\mathbb{Q}[\sqrt2,\sqrt3]:\mathbb{Q}]$ sem precisar achar uma base de 4 elementos na unha, usamos o corpo intermediário $\mathbb{Q}[\sqrt2]$:
$$\mathbb{Q} \ \subseteq\ \mathbb{Q}[\sqrt2] \ \subseteq\ \mathbb{Q}[\sqrt2,\sqrt3].$$
Pelo **Teorema da Torre**, para qualquer cadeia $F\subseteq E\subseteq K$ vale $[K:F]=[K:E]\cdot[E:F]$. Aqui, com $F=\mathbb{Q}$, $E=\mathbb{Q}[\sqrt2]$, $K=\mathbb{Q}[\sqrt2,\sqrt3]$:
$$[\mathbb{Q}[\sqrt2,\sqrt3]:\mathbb{Q}] = [\mathbb{Q}[\sqrt2,\sqrt3]:\mathbb{Q}[\sqrt2]]\cdot[\mathbb{Q}[\sqrt2]:\mathbb{Q}].$$
Ou seja: em vez de calcular o grau grande de uma vez, calculamos os dois "degraus" separadamente e multiplicamos.

**Passo 2 — grau do primeiro degrau.** $[\mathbb{Q}[\sqrt2]:\mathbb{Q}]=2$, pois $\sqrt2$ é raiz de $X^2-2$, irredutível por Eisenstein ($p=2$).

**Passo 3 — grau do segundo degrau.** Precisamos de $[\mathbb{Q}[\sqrt2,\sqrt3]:\mathbb{Q}[\sqrt2]]$, ou seja, o grau do polinômio mínimo de $\sqrt3$ **sobre o corpo maior** $\mathbb{Q}[\sqrt2]$ (não sobre $\mathbb{Q}$). Checamos se $\sqrt3\in\mathbb{Q}[\sqrt2]$: se $\sqrt3=a+b\sqrt2$ com $a,b\in\mathbb{Q}$, elevando ao quadrado, $3=a^2+2b^2+2ab\sqrt2$; como $\sqrt2$ é irracional, precisa $ab=0$.
- Se $b=0$: $\sqrt3=a\in\mathbb{Q}$, falso ($\sqrt3$ é irracional).
- Se $a=0$: $3=2b^2\Rightarrow b^2=3/2\notin\mathbb{Q}$, também impossível.

Logo $\sqrt3\notin\mathbb{Q}[\sqrt2]$, e como $X^2-3$ tem grau 2 e não tem raiz em $\mathbb{Q}[\sqrt2]$, ele é irredutível sobre $\mathbb{Q}[\sqrt2]$ (grau 2 redutível $\Leftrightarrow$ tem raiz). Logo
$$[\mathbb{Q}[\sqrt2,\sqrt3]:\mathbb{Q}[\sqrt2]] = 2.$$

**Passo 4 — multiplicar (a Torre em si).** Substituindo os dois graus na fórmula do Passo 1:
$$[\mathbb{Q}[\sqrt2,\sqrt3]:\mathbb{Q}] = \underbrace{2}_{[\mathbb{Q}[\sqrt2,\sqrt3]:\mathbb{Q}[\sqrt2]]}\cdot\underbrace{2}_{[\mathbb{Q}[\sqrt2]:\mathbb{Q}]} = 4.$$

**Passo 5 — transportar o resultado para $\beta$.** Como já provamos $\mathbb{Q}[\sqrt2,\sqrt3]=\mathbb{Q}[\beta]$ (são o mesmo conjunto), o grau que acabamos de calcular vale igualmente para o outro lado da igualdade:
$$[\mathbb{Q}[\sqrt2+\sqrt3]:\mathbb{Q}] = [\mathbb{Q}[\sqrt2,\sqrt3]:\mathbb{Q}] = 4.$$

**Conferência (opcional):** isso implica que o polinômio mínimo de $\beta=\sqrt2+\sqrt3$ sobre $\mathbb{Q}$ tem grau 4. Vamos conferir isso em detalhe.

**Achando a equação.** De $\beta^2=5+2\sqrt6$, isolamos o radical: $\beta^2-5=2\sqrt6$. Elevando ao quadrado de novo para eliminar o $\sqrt6$:
$$(\beta^2-5)^2 = (2\sqrt6)^2 = 4\cdot6 = 24 \ \Longrightarrow\ \beta^4-10\beta^2+25=24 \ \Longrightarrow\ \beta^4-10\beta^2+1=0.$$

**Checando irredutibilidade de $X^4-10X^2+1$ sobre $\mathbb{Q}$:**

- *Raiz racional:* candidatos são os divisores do termo constante $1$, ou seja $\pm1$. Testando: $1^4-10\cdot1^2+1=1-10+1=-8\ne0$; $(-1)^4-10(-1)^2+1=1-10+1=-8\ne0$. Sem raiz racional.

- *Fatoração em quadráticas:* como o polinômio não tem raiz racional mas tem grau 4, ainda é preciso descartar uma fatoração em dois fatores de grau 2. Tente $(X^2+aX+b)(X^2-aX+c)$ com $a,b,c\in\mathbb{Q}$. Expandindo e comparando com $X^4+0X^3-10X^2+0X+1$:
$$b+c-a^2=-10,\qquad a(c-b)=0,\qquad bc=1.$$
  - **Caso $a=0$:** $b+c=-10$ e $bc=1$, então $b,c$ são raízes de $t^2+10t+1=0$. Discriminante: $100-4=96$. Como $\sqrt{96}=4\sqrt6$ é irracional, $b,c\notin\mathbb{Q}$.
  - **Caso $c=b$ (com $a\ne0$):** $b^2=1\Rightarrow b=\pm1$.
    - Se $b=1$: $2b-a^2=-10 \Rightarrow 2-a^2=-10 \Rightarrow a^2=12$. Como $\sqrt{12}=2\sqrt3$ é irracional, $a\notin\mathbb{Q}$.
    - Se $b=-1$: $2b-a^2=-10 \Rightarrow -2-a^2=-10 \Rightarrow a^2=8$. Como $\sqrt8=2\sqrt2$ é irracional, $a\notin\mathbb{Q}$.

Nenhum dos casos dá coeficientes racionais — o polinômio não fatora. Logo $X^4-10X^2+1$ é irredutível sobre $\mathbb{Q}$, e como $\beta$ é raiz dele, esse é o polinômio mínimo de $\beta$:
$$\mathrm{Irr}(\beta,\mathbb{Q}) = X^4-10X^2+1, \qquad [\mathbb{Q}[\beta]:\mathbb{Q}]=4,$$
consistente com o grau $4$ já calculado pela Torre.

### O que foi feito, em palavras

A questão pede duas coisas: (1) provar que adjuntar $\sqrt2$ e $\sqrt3$ separadamente dá o mesmo corpo que adjuntar só a soma $\beta=\sqrt2+\sqrt3$; e (2) calcular o grau desse corpo sobre $\mathbb{Q}$.

Para a **igualdade dos corpos**, uma direção é imediata: se você já tem $\sqrt2$ e $\sqrt3$, formar a soma $\beta$ é trivial, então $\mathbb{Q}[\beta]$ não pode ser maior que $\mathbb{Q}[\sqrt2,\sqrt3]$. Em outras palavras: nessa direção, estou mostrando que $\beta$ pode ser construído em função de $\sqrt2$ e $\sqrt3$ — não o contrário. A parte que exige trabalho é a **volta**: mostrar que, tendo só $\beta$ em mãos, dá pra "desmontar" a soma e recuperar $\sqrt2$ e $\sqrt3$ separadamente. A estratégia foi calcular $\beta^2$ e $\beta^3$ e observar que isso gera duas equações lineares diferentes envolvendo $\sqrt2$ e $\sqrt3$ (uma vinda de $\beta$, outra de $\beta^3$) — com duas equações lineares e duas incógnitas, dá pra resolver o sistema e isolar $\sqrt2$ e $\sqrt3$ em função só de $\beta$ (usando as quatro operações básicas, que é tudo que $\mathbb{Q}[\beta]$ permite). Isso prova que $\sqrt2,\sqrt3\in\mathbb{Q}[\beta]$, fechando as duas inclusões.

**Dizendo de outro jeito, com uma analogia:** imagine que $\sqrt2$ e $\sqrt3$ são dois "ingredientes puros" que você não tem acesso direto — só tem duas "misturas" prontas deles: a mistura $\beta=1\cdot\sqrt2+1\cdot\sqrt3$ (uma parte de cada) e a mistura $\beta^3=11\cdot\sqrt2+9\cdot\sqrt3$ (11 partes de um, 9 do outro). Como as **proporções são diferentes** nas duas misturas ($1:1$ numa, $11:9$ na outra), você consegue combinar as duas misturas em quantidades certas (multiplicando cada uma por um número e somando/subtraindo) para **cancelar um dos ingredientes e sobrar só o outro puro** — é exatamente o que a conta faz ao isolar $\sqrt2=\frac{\beta^3-9\beta}{2}$ (aqui, "$9$ vezes a mistura $\beta$" cancela o $\sqrt3$ que estava em $\beta^3$, sobrando só $\sqrt2$ multiplicado por um número). Se as duas misturas tivessem a **mesma proporção** ($1:1$ nas duas, por exemplo), isso não funcionaria — é crucial que $\beta$ e $\beta^3$ misturem $\sqrt2$ e $\sqrt3$ em proporções diferentes, senão não haveria como separar os ingredientes de volta.

Para o **grau**, em vez de tentar calcular $[\mathbb{Q}[\beta]:\mathbb{Q}]$ diretamente (o que exigiria achar o polinômio mínimo de $\beta$ na unha), foi mais fácil ir por um caminho indireto: montar a cadeia $\mathbb{Q}\subseteq\mathbb{Q}[\sqrt2]\subseteq\mathbb{Q}[\sqrt2,\sqrt3]$, calcular o grau de cada "degrau" separadamente (2 e 2), e multiplicar pelo Teorema da Torre. Como já tínhamos provado que $\mathbb{Q}[\sqrt2,\sqrt3]=\mathbb{Q}[\beta]$, esse grau 4 vale automaticamente para $\mathbb{Q}[\beta]$ também — sem precisar mexer com o polinômio mínimo de $\beta$ diretamente (ele só apareceu no final, como conferência extra).
