# O que o Critério de Eisenstein faz, exatamente

> Nota complementar a `Como_achar_o_polinomio_minimo.md` e a todo lugar do material onde usamos Eisenstein sem detalhar o mecanismo (exercícios 6.1, 7.2(d), 7.9(b), 7.10, etc.).

---

## Enunciado preciso

Seja $f(X) = a_nX^n+a_{n-1}X^{n-1}+\cdots+a_1X+a_0 \in \mathbb{Z}[X]$ (coeficientes **inteiros**). Suponha que **existe** um primo $p$ tal que:

1. $p \nmid a_n$ (o primo **não** divide o coeficiente líder);
2. $p \mid a_i$ para **todo** $i=0,1,\dots,n-1$ (o primo divide **todos os outros** coeficientes);
3. $p^2 \nmid a_0$ (o quadrado do primo **não** divide o termo constante).

Se essas três condições valem para **algum** primo $p$, então $f$ é **irredutível sobre $\mathbb{Q}$**.

---

## Respondendo diretamente à pergunta: basta existir um único primo?

**Sim.** O critério é uma afirmação de **existência**: "existe um primo $p$ tal que...". Você não precisa que a condição valha para todos os primos, nem para vários — **um só já basta** para garantir a irredutibilidade, ponto final. Os outros primos podem falhar miseravelmente nas três condições, isso é irrelevante.

Por exemplo, em $X^3-2$ (exercício da lista), $p=2$ funciona. Se você testar $p=3$: a condição 2 pede $3\mid a_2=0$ ✓ e $3\mid a_1=0$ ✓, mas $3\mid a_0=-2$? Não, $3\nmid(-2)$. Então $p=3$ **falha**. Isso não muda nada: já achamos $p=2$ funcionando, e isso sozinho já fecha a prova. Você não precisa "confirmar" com outros primos.

---

## Por que basta um único primo? (a intuição por trás do critério)

Vale entender o mecanismo, porque isso explica por que a existência de um único $p$ é suficiente — não é uma regra arbitrária, é consequência de um argumento por contradição bem concreto.

**Ideia: reduzir $f$ módulo $p$.** Pelas condições 1 e 2, ao reduzir todos os coeficientes de $f$ módulo $p$, todos os termos exceto o líder desaparecem (viram $0$), e o líder sobrevive (não é divisível por $p$). Ou seja, módulo $p$:
$$\bar f(X) \equiv \bar a_n X^n \pmod p.$$

**Suponha, por absurdo, que $f=g\cdot h$** com $g,h\in\mathbb{Z}[X]$ de grau $\ge1$ cada (uma fatoração não-trivial). Reduzindo módulo $p$:
$$\bar g(X)\cdot \bar h(X) \equiv \bar a_n X^n \pmod p.$$

Como $\mathbb{F}_p[X]$ (polinômios módulo $p$) é domínio de fatoração única e $X$ é irredutível lá, a única forma de $\bar g\cdot\bar h$ dar um múltiplo de $X^n$ é se **ambos** $\bar g$ e $\bar h$ forem (constante vezes) potências de $X$: $\bar g\equiv cX^k$, $\bar h\equiv dX^{n-k}$, com $k=\deg g\ge1$ e $n-k=\deg h\ge1$ (ambos graus $\ge1$, por hipótese da fatoração não-trivial).

Mas isso significa que **os termos constantes de $g$ e de $h$, módulo $p$, são ambos zero** — ou seja, $p$ divide o termo constante de $g$ **e** o termo constante de $h$. Como $a_0 = g(0)\cdot h(0)$, concluímos que
$$p^2 \mid a_0,$$
contradizendo a condição 3! Essa contradição mostra que a fatoração não-trivial **não pode existir** — $f$ é irredutível.

**Esse é o motivo de bastar um único primo:** o argumento acima é uma prova por contradição completa e autossuficiente, usando apenas as três condições sobre **esse** primo $p$. Achar um $p$ que satisfaça as três condições já entrega a contradição inteira — não sobra nada para verificar com outros primos.

---

## Conferindo nos exemplos que já usamos no material

| Polinômio | Primo $p$ | Condição 1 ($p\nmid a_n$) | Condição 2 ($p\mid$ demais) | Condição 3 ($p^2\nmid a_0$) |
|---|---|---|---|---|
| $X^3-2$ | $2$ | $2\nmid1$ ✓ | $2\mid0,0,-2$ ✓ | $4\nmid(-2)$ ✓ |
| $X^2-p$ ($p$ primo qualquer) | $p$ (o próprio!) | $p\nmid1$ ✓ | $p\mid0$ ✓ | $p^2\nmid p$ ✓ |
| $X^4+6X+2$ | $2$ | $2\nmid1$ ✓ | $2\mid6,0,0$ ✓ | $4\nmid2$ ✓ |
| $X^5+3X^3-9X-6$ | $3$ | $3\nmid1$ ✓ | $3\mid0,3,-9,0,-6$ ✓ | $9\nmid(-6)$ ✓ |

Em todos esses casos, **um único primo bem escolhido** resolveu o problema inteiro.

---

## E quando nenhum primo funciona? (o critério é suficiente, não necessário)

Isso é o outro lado importante da moeda: **Eisenstein é uma condição suficiente, não necessária**. Se você não acha primo nenhum satisfazendo as três condições, isso **não** significa que $f$ é redutível — só significa que esse critério específico não vai te ajudar, e você precisa de outra ferramenta (teste de raiz racional, tentativa de fatoração com coeficientes indeterminados, como fizemos em 7.2(b) e 7.2(c)).

**Exemplo:** $f(X)=X^2+X+1$. O termo constante é $1$, e **nenhum primo divide $1$** — então a condição 2 já falha de cara para qualquer $p$ possível (não existe primo $p$ com $p\mid1$). Eisenstein simplesmente **não se aplica** aqui. Mesmo assim, $f$ é irredutível sobre $\mathbb{Q}$ (basta checar que não tem raiz racional: as raízes são complexas, $\frac{-1\pm i\sqrt3}{2}$) — só que via **teste de raiz racional**, não via Eisenstein.

**Truque avançado (opcional, bom saber que existe):** alguns polinômios que não satisfazem Eisenstein diretamente passam a satisfazer depois de uma substituição $X\mapsto X+1$ (ou outro deslocamento). O exemplo clássico é o polinômio ciclotômico $X^4+X^3+X^2+X+1$: Eisenstein não se aplica direto (constante $1$), mas substituindo $X\to X+1$ e expandindo, o polinômio resultante satisfaz Eisenstein com $p=5$. Isso foge do escopo da nossa lista, mas é bom saber que esse tipo de manobra existe.

---

## Resumindo

- Eisenstein prova irredutibilidade **sobre $\mathbb{Z}$ (e, por extensão, sobre $\mathbb{Q}$)** a partir de três condições sobre os coeficientes e **um único** primo $p$.
- **Existe** já é suficiente — não precisa valer para todos os primos, só para um.
- Por trás do critério há um argumento por contradição via redução módulo $p$: se $f$ fatorasse, o termo constante teria que ser divisível por $p^2$, contradizendo a condição 3.
- Se nenhum primo satisfizer as condições, o critério **não decide nada** — não conclua que $f$ é redutível; tente outra ferramenta.
