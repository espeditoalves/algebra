# Meu resumo — Grau de extensão (versão corrigida)

> Nota pessoal de estudo, revisada. Complementa `F_espaco_vetorial_exemplo.md`, `Grau_de_uma_extensao_exemplo.md` e `Como_saber_o_grau.md`.

---

## O resumo (ajeitado)

$E=\mathbb{Q}(\sqrt[3]2)$, $F=\mathbb{Q}$.

Quando eu tenho isso, eu sei que $E/F$ é uma **extensão de corpos**, e que $E$ é um **$F$-espaço vetorial**: todo vetor (elemento) de $E$ é escrito como combinação linear de alguns "vetores base", usando coeficientes de $F$.

Concretamente: $u=\sqrt[3]2$ é raiz do polinômio **irredutível**
$$p(X) = X^3-2 \in \mathbb{Q}[X].$$

Então a **base de $E$** é formada pelas potências de $u$:
$$\{1,\ u,\ u^2\} = \{1,\ \sqrt[3]2,\ \sqrt[3]4\}.$$

**Quantos elementos tem essa base?** Exatamente o **grau do polinômio** do qual $u$ é raiz — aqui, $\deg(X^3-2)=3$, então são 3 elementos: $u^0, u^1, u^2$ (do expoente $0$ até $n-1=2$).

Ou seja, todo elemento de $E$ se escreve, de forma única, como
$$a\cdot 1 + b\cdot\sqrt[3]2 + c\cdot\sqrt[3]4, \qquad a,b,c\in\mathbb{Q}.$$

*(Pequeno ajuste de vocabulário em relação ao rascunho: os vetores de $E$ não são "criados" pelos coeficientes de $F$ — eles são as **potências de $u$**; os coeficientes de $F$ são só os "pesos" que você usa para combinar essas potências e formar qualquer elemento de $E$.)*

---

## E o que significa $[E:F] := \dim_F E$, na forma mais simples possível?

**Em uma frase:** é **quantos números de $F$ você precisa** para escrever, sem ambiguidade, qualquer elemento de $E$.

- No exemplo acima, você precisa de **3 números racionais** ($a,b,c$) para escrever qualquer elemento de $\mathbb{Q}(\sqrt[3]2)$. Por isso $[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]=3$.
- É o mesmíssimo tipo de contagem que você já faz em $\mathbb{R}^3$: um ponto $(a,b,c)$ precisa de 3 números para ser descrito. Aqui é igual, só que o "ponto" é o número $a+b\sqrt[3]2+c\sqrt[3]4$, e os "eixos" são $1$, $\sqrt[3]2$, $\sqrt[3]4$ em vez de $(1,0,0),(0,1,0),(0,0,1)$.

**Resumindo a regra prática:**
$$[E:F] = \text{tamanho da base} = \text{grau do polinômio mínimo de } u \text{ (quando } E=F(u)\text{)}.$$

Não é "quantos elementos $E$ tem" (isso normalmente é infinito) — é **quantas coordenadas** você gasta para descrever cada elemento.

---

## De quantas formas posso escrever $[E:F]$?

Você já conhece $[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}]$ — essa é a notação-padrão. Mas o **mesmo número** ($=3$, no nosso exemplo) aparece escrito de formas diferentes dependendo do livro e do que você quer enfatizar. Todas essas expressões abaixo são **iguais**, só olham para o mesmo fato por ângulos diferentes:

$$[\mathbb{Q}(\sqrt[3]2):\mathbb{Q}] \;=\; \dim_\mathbb{Q}\big(\mathbb{Q}(\sqrt[3]2)\big) \;=\; \deg\big(\mathrm{Irr}(\sqrt[3]2,\mathbb{Q})\big) \;=\; \deg(X^3-2) \;=\; 3.$$

| Notação | Como se lê | Ênfase |
|---|---|---|
| $[E:F]$ | "grau de $E$ sobre $F$" | notação padrão de teoria de corpos (a que usamos o tempo todo) |
| $[F(u):F]$ | "grau de $F(u)$ sobre $F$" | caso particular quando $E$ é gerado por um único elemento $u$ |
| $\dim_F(E)$ | "dimensão de $E$ como $F$-espaço vetorial" | vem direto da **definição** $[E:F]:=\dim_F E$ — enfatiza a estrutura de espaço vetorial |
| $\deg(p(X))$ ou $\deg\big(\mathrm{Irr}(u,F)\big)$ | "grau do polinômio mínimo de $u$" | não é bem uma notação de "$[E:F]$", mas é o número que você **calcula** na prática para achar $[F(u):F]$ (ver `Como_saber_o_grau.md`) |
| $\mathrm{gr}(E/F)$ | "grau de $E$ sobre $F$" | variante em português, comum em apostilas/livros nacionais (mesma coisa que $[E:F]$) |

**Cuidado com uma notação parecida que significa outra coisa:** $E/F$ (com barra) não é "$E$ dividido por $F$" — é só a forma de **nomear a extensão** (lê-se "$E$ sobre $F$"), tipo dizer "a extensão $E/F$". Já $[E:F]$ (com dois-pontos, dentro de colchetes) é o **número** (o grau). São coisas diferentes que usam símbolos parecidos — fácil de confundir no começo.

*(Curiosidade: os colchetes $[E:F]$ lembram a notação de **índice de subgrupo** $[G:H]$ da teoria de grupos — e não é coincidência: a torre $[K:F]=[K:E][E:F]$ de corpos é totalmente análoga à fórmula de índices $[G:K]=[G:H][H:K]$ de subgrupos. É o mesmo tipo de "contagem em camadas".)*

---

## Resumo em uma frase

> $u=\sqrt[3]2$ é raiz do polinômio irredutível $p(X)=X^3-2\in\mathbb{Q}[X]$, e por isso a base de $E=\mathbb{Q}(\sqrt[3]2)$ sobre $F=\mathbb{Q}$ é formada pelas potências de $u$.
