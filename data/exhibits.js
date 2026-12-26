/**
 * Nossos momentos registrados — Acervo das 27 fotografias únicas.
 * Nota: foto 15.jpg do pacote original era idêntica (mesmo hash SHA-256) à foto 14.jpg
 * e foi deixada de fora para não repetir imagem.
 */
window.GALLERY_DATA = {
  recipient: "Isadora",
  title: "Nossos momentos registrados",
  intro:
    "Até nos momentos mais bobos e simples, cada foto mostra um pouquinho do nosso amor.",
  audio: "audio/trilha.mp3",
  // Trecho exato de "Eu quero morar com você num kitnet" (00:54.6)
  audioStartTime: 54.6,
  featuredId: "01",
  whatsappUrl: "https://wa.me/5551996369110",
  whatsappLabel: "Quero conversar contigo ❤️",

  /**
   * Proporções reais preservadas:
   * ratio: "landscape" (16/9) | "portrait" (3/4) | "tall" (9/14 visual) | "near-square" (1179/1352)
   * position: object-position ajustado individualmente para não cortar rostos
   */
  exhibits: [
    {
      id: "01",
      style: "fineart",
      mount: "clothespin",
      ratio: "landscape",
      position: "50% 22%",
      rotation: 0,
      image: "fotos/foto-01.jpg",
      sourceFile: "foto 5.jpg"
    },
    {
      id: "02",
      style: "polaroid",
      mount: "clothespin",
      ratio: "portrait",
      position: "50% 42%",
      rotation: -1.6,
      image: "fotos/foto-02.jpg",
      sourceFile: "foto 10.jpg"
    },
    {
      id: "03",
      style: "polaroid",
      mount: "clothespin",
      ratio: "tall",
      position: "50% 30%",
      rotation: 1.5,
      image: "fotos/foto-03.jpg",
      sourceFile: "foto 4.jpg"
    },
    {
      id: "04",
      style: "strip",
      mount: "clothespin",
      ratio: "tall",
      position: "50% 32%",
      rotation: -1.2,
      image: "fotos/foto-04.jpg",
      sourceFile: "foto 13.jpg"
    },
    {
      id: "05",
      style: "polaroid",
      mount: "clothespin",
      ratio: "tall",
      position: "50% 30%",
      rotation: 1.1,
      image: "fotos/foto-05.jpg",
      sourceFile: "foto 14.jpg"
    },
    {
      id: "06",
      style: "polaroid",
      mount: "clothespin",
      ratio: "tall",
      position: "50% 32%",
      rotation: -1.4,
      image: "fotos/foto-06.jpg",
      sourceFile: "foto 16.jpg"
    },
    {
      id: "07",
      style: "polaroid",
      mount: "clothespin",
      ratio: "tall",
      position: "50% 32%",
      rotation: 1.3,
      image: "fotos/foto-07.jpg",
      sourceFile: "foto 18.jpg"
    },
    {
      id: "08",
      style: "fineart",
      mount: "clothespin",
      ratio: "portrait",
      position: "48% 36%",
      rotation: -0.8,
      image: "fotos/foto-08.jpg",
      sourceFile: "foto 7.jpg"
    },
    {
      id: "09",
      style: "polaroid",
      mount: "clothespin",
      ratio: "portrait",
      position: "50% 38%",
      rotation: 1.4,
      image: "fotos/foto-09.jpg",
      sourceFile: "foto 11.jpg"
    },
    {
      id: "10",
      style: "fineart",
      mount: "clothespin",
      ratio: "portrait",
      position: "52% 45%",
      rotation: -0.9,
      image: "fotos/foto-10.jpg",
      sourceFile: "foto 22.jpg"
    },
    {
      id: "11",
      style: "polaroid",
      mount: "clothespin-pair",
      ratio: "landscape",
      span: "wide",
      position: "50% 10%",
      rotation: 0.6,
      image: "fotos/foto-11.jpg",
      sourceFile: "foto 23.jpg"
    },
    {
      id: "12",
      style: "polaroid",
      mount: "clothespin",
      ratio: "tall",
      position: "50% 42%",
      rotation: -1.5,
      image: "fotos/foto-12.jpg",
      sourceFile: "foto 12.jpg"
    },
    {
      id: "13",
      style: "polaroid",
      mount: "clothespin",
      ratio: "tall",
      position: "52% 30%",
      rotation: 1.4,
      image: "fotos/foto-13.jpg",
      sourceFile: "foto 24.jpg"
    },
    {
      id: "14",
      style: "strip",
      mount: "clothespin",
      ratio: "tall",
      position: "48% 36%",
      rotation: -1.0,
      image: "fotos/foto-14.jpg",
      sourceFile: "foto 19.jpg"
    },
    {
      id: "15",
      style: "fineart",
      mount: "clothespin",
      ratio: "portrait",
      position: "50% 44%",
      rotation: 0.9,
      image: "fotos/foto-15.jpg",
      sourceFile: "foto 8.jpg"
    },
    {
      id: "16",
      style: "polaroid",
      mount: "clothespin",
      ratio: "portrait",
      position: "50% 56%",
      rotation: -1.3,
      image: "fotos/foto-16.jpg",
      sourceFile: "foto 9.jpg"
    },
    {
      id: "17",
      style: "polaroid",
      mount: "clothespin",
      ratio: "portrait",
      position: "50% 34%",
      rotation: 1.2,
      image: "fotos/foto-17.jpg",
      sourceFile: "foto 2.jpg"
    },
    {
      id: "18",
      style: "polaroid",
      mount: "clothespin",
      ratio: "portrait",
      position: "50% 30%",
      rotation: -0.9,
      image: "fotos/foto-18.jpg",
      sourceFile: "foto 3.jpg"
    },
    {
      id: "19",
      style: "polaroid",
      mount: "clothespin",
      ratio: "tall",
      position: "52% 38%",
      rotation: 1.5,
      image: "fotos/foto-19.jpg",
      sourceFile: "foto 6.jpg"
    },
    {
      id: "20",
      style: "fineart",
      mount: "clothespin",
      ratio: "near-square",
      position: "52% 45%",
      rotation: -0.8,
      image: "fotos/foto-20.jpg",
      sourceFile: "foto 17.jpg"
    },
    {
      id: "21",
      style: "polaroid",
      mount: "clothespin",
      ratio: "portrait",
      position: "50% 38%",
      rotation: 1.1,
      image: "fotos/foto-21.jpg",
      sourceFile: "foto 21.jpg"
    },
    {
      id: "22",
      style: "fineart",
      mount: "clothespin",
      ratio: "portrait",
      position: "50% 62%",
      rotation: -1.1,
      image: "fotos/foto-22.jpg",
      sourceFile: "foto 1.jpg"
    },
    {
      id: "23",
      style: "polaroid",
      mount: "clothespin",
      ratio: "tall",
      position: "50% 34%",
      rotation: 1.4,
      image: "fotos/foto-23.jpg",
      sourceFile: "foto 25.jpg"
    },
    {
      id: "24",
      style: "polaroid",
      mount: "clothespin",
      ratio: "tall",
      position: "50% 38%",
      rotation: -1.3,
      image: "fotos/foto-24.jpg",
      sourceFile: "foto 20.jpg"
    },
    {
      id: "25",
      style: "polaroid",
      mount: "clothespin",
      ratio: "tall",
      position: "50% 38%",
      rotation: 1.0,
      image: "fotos/foto-25.jpg",
      sourceFile: "foto 26.jpg"
    },
    {
      id: "26",
      style: "strip",
      mount: "clothespin",
      ratio: "tall",
      position: "50% 34%",
      rotation: -0.9,
      image: "fotos/foto-26.jpg",
      sourceFile: "foto 27.jpg"
    },
    {
      id: "27",
      style: "fineart",
      mount: "clothespin",
      ratio: "tall",
      position: "50% 32%",
      rotation: 0.8,
      image: "fotos/foto-27.jpg",
      sourceFile: "foto 28.jpg"
    }
  ],

  letterParagraphs: [
    "Oii, princesa. Tudo bem? Acho que não, né? Pergunta besta... Pra mim também não está nada bem, na verdade, mas vai ficar. Espero que tudo se resolva.",
    "Fiz isso aqui com muito carinho, e acredito que tu percebeu. Não sei se ficou muito bonito, mas, como queria que tu pudesse ver logo, não quis demorar tanto. Mesmo assim, me empenhei ao máximo.",
    "Enfim, quero dizer que eu te amo muito. Sei que nesses últimos dias não fui aquela pessoa que tu conheceu, esforçada e dedicada ao nosso relacionamento. Não estou sendo tão fofo, atencioso e presente como deveria, mas vou corrigir isso.",
    "Não quero perder uma pessoa tão importante pra mim por algo que poderia ter evitado. E, quando digo isso, não quero diminuir o que tu sentiu ou dizer que tu está errada. Tu está mais do que certa em cobrar aquilo que merece. Só reconheço que poderia ter percebido antes e feito diferente.",
    "Tenho muito orgulho e ego, e sei que às vezes sou difícil de lidar. Mas tu não é qualquer pessoa pra mim. Tu é uma princesa, a minha princesa, e sinto que merece alguém que saiba reconhecer os próprios erros, que tenha atitude e que esteja disposto a correr atrás e resolver as coisas.",
    "Espero que a gente consiga conversar e resolver tudo. Todo mundo erra, e problemas podem acontecer em qualquer relacionamento. Mas acredito que, quando existe amor dos dois lados, vale a pena tentar entender, conversar e encontrar uma solução.",
    "Quero muito que, no futuro, a gente possa olhar pra trás e dizer que se conheceu ainda na adolescência e que, mesmo com as dificuldades, escolheu construir uma história juntos. Não quero que a gente desista sem antes tentar resolver aquilo que está ao nosso alcance.",
    "Eu te amo demais, minha neném. Me desculpa por esses últimos dias e por não ter sido o namorado que tu merece. Quero demonstrar com atitudes, não apenas com palavras, o quanto tu é importante pra mim.",
    "E, se depois de ler tu quiser conversar comigo por ligação, é só clicar no botão aqui embaixo.",
    "Beijos. ❤️❤️"
  ]
};
