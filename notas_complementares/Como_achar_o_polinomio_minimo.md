# Como achar o polinômio mínimo de um elemento algébrico

> Nota complementar a `material_estudo/07_Extensao_Algebrica.md` (exercício 7.2) e a `Como_saber_o_grau.md`.

---

## O processo, em 3 passos

### Passo 1 — Achar uma equação polinomial que $x$ satisfaz

Se $x$ é dado por uma expressão com radicais, **isole o radical** e **eleve ao quadrado (ou cubo)** para eliminá-lo. Se sobrar outro radical, repita o processo. O objetivo é chegar numa equação só com coeficientes racionais, sem nenhuma raiz aparecendo.

- Se há só um radical (ex: $x=\sqrt p$): isole-o e eleve ao quadrado uma vez.
- Se há um radical dentro de outro (ex: $x=\sqrt{3-\sqrt6}$): eleve ao quadrado, isole o radical que sobrou, eleve ao quadrado de novo.
- Se há soma de dois termos, um deles com $i$ ou outro radical (ex: $x=\sqrt2+i$, $x=\dfrac{\sqrt5+1}{2}$): isole o termo irracional de um lado antes de elevar ao quadrado, para que o quadrado do outro lado não vire uma bagunça.

Ao final, você tem um polinômio $f(X)\in\mathbb{Q}[X]$ com $f(x)=0$.

### Passo 2 — Verificar se $f(X)$ é irredutível sobre $\mathbb{Q}$

Isso é essencial: o grau de $f$ só é o grau da extensão **se $f$ for irredutível**. Ferramentas, em ordem de simplicidade:

1. **Teste de raiz racional:** liste os candidatos a raiz racional (divisores do termo constante sobre divisores do coeficiente líder) e teste se algum anula $f$. Se **nenhum** anular e $\deg f\le 3$, isso **já basta** para concluir irredutibilidade (um polinômio de grau $\le3$ redutível precisa ter um fator linear, ou seja, uma raiz racional).
2. **Critério de Eisenstein:** se existe primo $p$ que divide todos os coeficientes exceto o líder, e $p^2$ não divide o termo constante, $f$ é irredutível. Rápido quando aplicável (funciona bem para $X^n-p$ ou variações simples).
3. **Fatoração em polinômios de grau menor com coeficientes indeterminados:** quando $\deg f=4$ e as duas ferramentas acima não resolvem sozinhas, tente $f(X)=(X^2+aX+b)(X^2-aX+c)$ (a forma mais geral de fatorar um quártico sem termo cúbico em duas quadráticas), expanda, iguale coeficientes, e mostre que o sistema resultante não tem solução racional para $a,b,c$.

### Passo 3 — Concluir

Se $f$ passou pelo Passo 2 sem fatorar, ele **é** o polinômio mínimo: $\mathrm{Irr}(x,\mathbb{Q})=f(X)$, e o grau da extensão $[\mathbb{Q}(x):\mathbb{Q}]$ é $\deg f$.

Se $f$ fatorar, o polinômio mínimo é o **fator** do qual $x$ é raiz (de grau menor que $f$) — nesse caso repita o Passo 2 nesse fator.

---

## Aplicando o processo aos 4 casos do exercício 7.2

**(a) $x=\dfrac{\sqrt5+1}{2}$.** Isolar: $2x-1=\sqrt5$. Elevar ao quadrado: $4x^2-4x+1=5 \Rightarrow x^2-x-1=0$. Só um radical, uma elevação ao quadrado resolve. Irredutibilidade: discriminante $5$ não é quadrado perfeito racional $\Rightarrow$ sem raiz racional $\Rightarrow$ grau 2 irredutível.

**(b) $x=\sqrt{3-\sqrt6}$.** Radical dentro de radical: eleve ao quadrado uma vez ($x^2=3-\sqrt6$), isole o radical que sobrou ($x^2-3=-\sqrt6$), eleve ao quadrado de novo ($x^4-6x^2+3=0$). Duas elevações porque havia radical aninhado. Irredutibilidade: sem raiz racional (grau 4, então isso não basta sozinho); tentativa de fatoração em quadráticas leva a sistema sem solução racional $\Rightarrow$ irredutível.

**(c) $x=\sqrt2+i$.** Soma de dois termos irracionais: isole um deles antes de elevar ($x-i=\sqrt2$), eleve ao quadrado ($x^2-2ix-1=2$), isole o termo com $i$ que sobrou ($x^2-3=2ix$), eleve ao quadrado de novo para eliminar o $i$ ($x^4-2x^2+9=0$). Duas elevações porque, depois da primeira, ainda sobrava um $i$ multiplicando $x$. Irredutibilidade: mesmo processo do item (b) — sem raiz racional, fatoração em quadráticas exige $a^2=8$ ou $a^2=-4$, impossíveis em $\mathbb{Q}$.

**(d) $x=\sqrt p$, $p$ primo.** Caso mais direto: $x^2=p$, uma elevação ao quadrado só. Irredutibilidade: Eisenstein direto no primo $p$ (coeficientes $1,0,-p$: $p\mid p$, $p\nmid1$, $p^2\nmid p$).

---

## Regra de bolso para saber quantas vezes elevar ao quadrado

Cada elevação ao quadrado elimina **um** radical, mas pode introduzir um radical novo se houver termos cruzados (produto de dois radicais diferentes, ou de radical com $i$). Continue isolando e elevando **até a equação não ter mais nenhum símbolo de raiz ou $i$** — só coeficientes racionais. É por isso que (a) e (d) precisam de uma elevação só, enquanto (b) e (c) precisam de duas: nesses dois últimos, a primeira elevação ainda deixa um radical (ou um $i$) multiplicando o resto, e só a segunda elevação limpa de vez.

---

## E se eu não conseguir achar nenhum polinômio que $u$ satisfaça? O que acontece?

Isso significa que $u$ é **transcendente** sobre $F$ (ver `Elemento_algebrico_vs_transcendente.md`): por definição, não existe nenhum polinômio não-nulo em $F[X]$ que $u$ satisfaça. Consequências diretas:

1. **Não existe polinômio mínimo.** $\mathrm{Irr}(u,F)$ só é definido para elementos algébricos — para $u$ transcendente, esse conceito simplesmente não se aplica.
2. **$[F(u):F]=\infty$.** Não há base finita, então a extensão é infinita (ver `Grau_de_uma_extensao_exemplo.md`).
3. **$F[u]\subsetneq F(u)$, estritamente.** Sem polinômio mínimo, o algoritmo de Euclides usado em `Fu_anel_vs_corpo.md` não tem onde se apoiar, e o inverso de $u$ genuinamente não cabe como polinômio em $u$. $F[u]$ fica isomorfo ao anel $F[X]$ inteiro (nenhuma relação colapsa nada), e $F(u)$ vira o corpo de frações $F(X)$.

**Um alerta prático, específico para os exercícios da lista:** todos os números que aparecem na Lista 2 (raízes, radicais, $i$, etc.) são **algébricos por construção** — o enunciado já garante isso (ex: "$u^3-u^2+u+2=0$" já é a equação). Então, se você tentar o Passo 1 e não conseguir eliminar os radicais, o mais provável é que você **ainda não tentou o suficiente** (faltou isolar de outro jeito, ou elevar mais uma vez) — não que o número seja transcendente. Transcendência é um fenômeno raro e geralmente **difícil de provar** (os casos clássicos, $\pi$ e $e$, levaram décadas para serem provados transcendentes). Na dúvida, revise o Passo 1 antes de suspeitar que o elemento é transcendente.
