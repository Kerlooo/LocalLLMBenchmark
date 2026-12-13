# LocalLLMBenchmark

## Perché questa repo?
Ho creato questa repo per condividere i test che faccio nel mio [canale YouTube](https://www.youtube.com/@kerlooo)

## Hardware e software

| Componente | Dettaglio |
|---|---|
| CPU | AMD Ryzen 5 5600X |
| GPU | NVIDIA GeForce RTX 3070 8 GB |
| RAM | 32 GB DDR4 3200 MHz |
| Sistema operativo | Arch Linux |
| Engine | Unsloth |

Questo è il mio hardware locale. Per i video di norma utilizzo invece 2 GPU RTX 3090 o RTX 4090 affittate su [Vast.ai](https://vast.ai).

> **Nota:** non sono affiliato in alcun modo con Vast.ai, nessun link è sponsorizzato.

## Perché uso Q4/5 come quantizzazione?
Di norma i modelli quantizzati a 4/5 bit differiscono negativamente di poco come performance quindi preferisco avere maggiore velocità perdendo pochissime performance. Evito sempre di utilizzare modelli al di sotto di Q4.

## Struttura della repo

Ogni modello ha la sua cartella, con una sottocartella per ogni test. Dentro ci sono il prompt usato e il codice generato dal modello:

```
<Modello>/
├── README.md
└── <Test>/
    ├── prompt.md
    └── codice.c (o altri file generati)
```

## Modelli testati

- [Cyber Tiel Coder 35B A3B](Cyber%20Tiel%20Coder%2035B%20A3B/)
- [Qwen 3.6 35B A3B UD_Q4_K_M](Qwen%203.6%2035B%20A3B%20UD_Q4_K_M/)
- [Qwen 4 35B A3B UD_IQ4_XXS](Qwen%204%2035B%20A3B%20UD_IQ4_XXS/) (MTP attivo, 2 token)

## Classifica migliori modelli utilizzati in locale su hardware consumer:
1. Qwen 4 35B A3B
2. Qwen 3.8 FN
3. Qwen 3.8 27B
4. Cyber Tiel Coder 35B A3B
5. Qwen 3.6 35B A3B

## Licenza

Distribuito con licenza [MIT](LICENSE). Il codice nelle cartelle dei modelli è generato dai modelli testati.
