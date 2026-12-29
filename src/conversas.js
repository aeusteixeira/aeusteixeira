/* ══════════════════════════════════════
    CONVERSAS — texto único do MSN (desktop) e das Mensagens (celular)
    roteiro: conversa que acontece sozinha. from 'me' = Matheus; d = pausa em ms antes da fala.
    respostas: o que o contato devolve quando o visitante escreve, em ordem.
══════════════════════════════════════ */
window.CONVERSAS = {
    Galera: {
        ico: "🎮", nome: "Galera (Pepe + Velha)", cor: "#5b4bc4",
        roteiro: [
            { from: "them", who: "Pepe", text: "MATILDA tá online?? fala pra Velha parar de me reportar 😤", d: 0 },
            { from: "me", text: "acabei de chegar kkkk oq foi dessa vez", d: 1900 },
            { from: "them", who: "Velha", text: "ele me deixou MORRER no gancho de propósito, Matilda. de propósito. 💅", d: 2600 },
            { from: "them", who: "Pepe", text: "vc já tava morta por dentro Velha, eu só agilizei o processo", d: 2400 },
            { from: "them", who: "Velha", text: "FICA QUIETO Pepe, vc erra TODO dash de Genji e cai do mapa sozinho 🤡", d: 2700 },
            { from: "them", who: "Pepe", text: "pelo menos eu não dou ult de Mercy pra parede igual VC ontem KKKKK", d: 2600 },
            { from: "them", who: "Velha", text: "foi UMA vez", d: 1400 },
            { from: "them", who: "Pepe", text: "foi ONTEM. e anteontem. e hoje de manhã. quer que eu printe? 📸", d: 2600 },
            { from: "me", text: "kkkkkkkk parem vcs duas, tô passando mal aqui", d: 2000 },
            { from: "them", who: "Velha", text: "Matilda fala pra esse sapo q ele é o PIOR DPS desse servidor", d: 2500 },
            { from: "them", who: "Pepe", text: "SAPO É VC q joga de suporte e morre SEMPRE em primeiro 🐸", d: 2400 },
            { from: "me", text: "na moral vcs se amam, casem logo e me chamam de madrinha", d: 2100 },
            { from: "them", who: "Pepe", text: "EU?? com a VELHA?? prefiro main Bastion o resto da vida", d: 2400 },
            { from: "them", who: "Velha", text: "ECA nem morta, esse aí cheira a derrota e desodorante vencido", d: 2600 },
            { from: "me", text: "bora jogar logo antes q vcs se matem de verdade 💀", d: 1900 },
            { from: "them", who: "Pepe", text: "bora, mas a Velha fica no MEU time pra eu vigiar ela", d: 2200 },
            { from: "them", who: "Velha", text: "só se for pra eu te carregar igual sempre 💅", d: 2200 }
        ],
        respostas: [
            { who: "Pepe", text: "a Velha começou Matilda, eu tô de boa 😤" },
            { who: "Velha", text: "MENTIRA desse sapo, eu tô calminha 💅" },
            { who: "Pepe", text: "calminha vc tava ontem qnd deletou o save kkkk" },
            { who: "Velha", text: "fica quieto DPS de enfeite" },
            { who: "Pepe", text: "Matilda vc viu?? ela me xingou primeiro" },
            { who: "Velha", text: "bora jogar antes q eu te reporte de vdd Pepe" },
            { who: "Pepe", text: "eu carrego vcs dois e ainda apanho 🐸" },
            { who: "Velha", text: "sai pra lá vai, fedido" }
        ]
    },
    Edmundo: {
        ico: "🇵🇪", nome: "Edmundo", cor: "#c0392b",
        roteiro: [
            { from: "them", text: "oye gordito!! 🥰", d: 0 },
            { from: "me", text: "eaee Edmundo!! tô aqui", d: 1700 },
            { from: "them", text: "quando a gente sai?? quero muito te ver", d: 2800 },
            { from: "me", text: "que saudade! esse fds tô livre", d: 1900 },
            { from: "them", text: "sábado então?? tem um restaurante peruano novo aqui perto", d: 2400 },
            { from: "me", text: "adorei!! que horas?", d: 1300 },
            { from: "them", text: "19h tá bom pra vc?", d: 2000 },
            { from: "me", text: "perfeito! e o plantão, como tá sendo?", d: 2200 },
            { from: "them", text: "cansado... 12h de plantão ontem 😔", d: 2700 },
            { from: "me", text: "coitado!! descansa hoje então", d: 1600 },
            { from: "them", text: "só depois de uma skol beats", d: 2200 },
            { from: "me", text: "kkkkkk da vermelha com gelo e limao", d: 1200 },
            { from: "them", text: "se te quieres, criança", d: 2000 }
        ],
        respostas: [
            "ai você tá fofo hj 🥰",
            "te extraño mucho 🥺",
            "se te quieres, criança",
            "ven acá gordito 🥰",
            "oye para com isso jaja",
            "linda 😘",
            "se te quieres 🥺"
        ]
    },
    Kris: {
        ico: "🐍", nome: "Kris", cor: "#2e7d32",
        roteiro: [
            { from: "them", text: "ESTAGIÁRIO!! tá vivo??", d: 0 },
            { from: "me", text: "KRIS!! to sim!! que saudade", d: 1800 },
            { from: "them", text: "saudade vc!! vi que vc tá mexendo com Laravel né", d: 2600 },
            { from: "me", text: "sim!! tô amando. mas Python tem um lugar no meu coração tbm", d: 2000 },
            { from: "them", text: "BOM MESMO. se vc largar Python eu vou aí te buscar 😤", d: 2400 },
            { from: "me", text: "kkkkk jamais!! vc me ensinou bem demais", d: 1600 },
            { from: "them", text: "lembra do teu segundo dia de estágio?", d: 2200 },
            { from: "me", text: "quando eu derrubei o banco de dev? 😰", d: 1800 },
            { from: "them", text: "KKKKKKKK eu quase te mandei embora naquele dia", d: 2800 },
            { from: "me", text: "ainda bem que não mandou 🙏", d: 1400 },
            { from: "them", text: "vc era o pior estagiário do mundo. agora é o melhor dev que eu conheço", d: 3000 },
            { from: "me", text: "para com isso que eu vou chorar 🥹", d: 1600 },
            { from: "them", text: "verdade. orgulho de vc, garoto. de verdade. ♥", d: 2400 }
        ],
        respostas: [
            "estagiário!!! saudade de vc",
            "bota um try/catch nisso aí pelo amor 😤",
            "vc tá usando Python pra isso? pq não tá?",
            "manda o traceback que eu olho",
            "lembra quando vc derrubou o banco no segundo dia? KKKK",
            "orgulho de vc garoto 🥹",
            "para de usar PHP pra tudo criatura 🐍",
            "eu te ensinei melhor que isso",
            "quer que eu faça um code review?",
            "bora um pair programming qualquer dia"
        ]
    },
    Pablo: {
        ico: "😎", nome: "Pablo", cor: "#d98a00",
        roteiro: [
            { from: "them", text: "eae mano, tô aqui", d: 0 },
            { from: "me", text: "opa! que foi?", d: 1800 },
            { from: "them", text: "cara, viu aquele repositório que te mandei?", d: 2400 },
            { from: "me", text: "ainda não, o que é?", d: 1600 },
            { from: "them", text: "uma lib de Go pra injeção de dependência automática, é brabo demais", d: 3000 },
            { from: "me", text: "sério?? manda o link", d: 1300 },
            { from: "them", text: "github.com/uber-go/fx — olha o exemplo de providers", d: 2800 },
            { from: "me", text: "cara isso aqui é surreal", d: 2200 },
            { from: "them", text: "né?? to usando no trampo já", d: 2000 },
            { from: "me", text: "vou testar aqui também", d: 1500 },
            { from: "them", text: "qualquer dúvida me fala 🔥", d: 2200 },
            { from: "me", text: "valeu demais", d: 1400 }
        ],
        respostas: [
            "cara isso foi sinistro mesmo",
            "bora resolver isso? manda o código",
            "hahaha exato 🔥",
            "to pensando aqui... acho que é um bug no state",
            "amor é complicado 😔",
            "bora tomar um açaí depois?",
            "🔥🔥🔥",
            "que foi kkkk"
        ]
    },
    Carla: {
        ico: "👩", nome: "Carla", cor: "#3577e5",
        roteiro: [
            { from: "them", text: "oi nem!! 🥺", d: 0 },
            { from: "me", text: "oi Carla! tudo bem?", d: 1600 },
            { from: "them", text: "tudo sim! a Manu perguntou de vc hoje kkkkk", d: 2500 },
            { from: "me", text: "nossa minha sobrinha linda!! quando posso ver ela?", d: 2000 },
            { from: "them", text: "semana que vem! vem jantar aqui", d: 2200 },
            { from: "me", text: "top!! vou levar aquela roupinha que comprei pra ela", d: 1800 },
            { from: "them", text: "ela vai amar!! e o apartamento, como tá indo?", d: 2800 },
            { from: "me", text: "tô montando aos poucos, comprei a estante essa semana", d: 2000 },
            { from: "them", text: "manda foto quando terminar!", d: 2000 },
            { from: "me", text: "mando sim, tô feliz demais aqui kk", d: 1600 },
            { from: "them", text: "saudade 🥺", d: 2400 },
            { from: "me", text: "saudade também! semana que vem tô aí", d: 1800 }
        ],
        respostas: [
            "oi",
            "quando vc vem aqui em casa?",
            "mãe perguntou de vc",
            "ok, te falo depois",
            "kkkkk que isso",
            "🙄",
            "tá sumido hein"
        ]
    },
    Pepe: {
        ico: "🐸", nome: "Pepe", cor: "#3f9b3f",
        roteiro: [
            { from: "them", text: "MATILDA chegou!! bora Overwatch?? 🎯", d: 0 },
            { from: "me", text: "BORA, mas hoje EU sou o DPS, cansei de tank", d: 1800 },
            { from: "them", text: "aff vc de DPS é só feed, fica o jogo todo no spawn kkkk", d: 2600 },
            { from: "me", text: "é pressão psicológica, eles relaxam", d: 1500 },
            { from: "them", text: "pressão nada KKKK bora logo q a Velha já tá na lobby", d: 2800 },
            { from: "me", text: "ela já ultou pra parede de novo?", d: 2000 },
            { from: "them", text: "OBVIO. deu Graviton no teto, sozinha 🤡", d: 2700 },
            { from: "me", text: "a Velha se supera kkkkk ama um errinho", d: 2000 },
            { from: "them", text: "KKKKKK não fala isso q ela tá no grupo lendo", d: 2400 },
            { from: "me", text: "deixa ler, ela morre no DBD também", d: 1800 },
            { from: "them", text: "bora cair de Genji então, double dash 🐸", d: 2200 },
            { from: "me", text: "partiu, eu mergulho vc limpa", d: 1500 }
        ],
        respostas: [
            "MATILDA fala sério kkkk",
            "bora Overwatch?? to de DPS hj 🎯",
            "vc segura o tank q eu mergulho",
            "a Velha já morreu no primeiro gancho de novo kkk",
            "foca o suporte deles vai",
            "gg ez 🐸",
            "ultou pra parede de novo? KKKK",
            "Fortnite depois então?"
        ]
    },
    Velha: {
        ico: "👵", nome: "Velha", cor: "#a0459b",
        roteiro: [
            { from: "them", text: "MATILDA 💅 bora DBD?? tô na lobby 🔪", d: 0 },
            { from: "me", text: "caindo já! vc de survivor né, fica LONGE do gancho hj", d: 1800 },
            { from: "them", text: "sou survivor NATA, alguém nesse time tem q fazer os gen", d: 2600 },
            { from: "me", text: "FAZER GEN? vc correu PRA dentro do Trapper semana passada kkkk", d: 2200 },
            { from: "them", text: "foi lag", d: 1400 },
            { from: "me", text: "foi nada. vc entrou andando Velha, te amo mas foi feio 😭", d: 2200 },
            { from: "them", text: "GROSSO 😤 vou te deixar no gancho de propósito agr", d: 2400 },
            { from: "me", text: "aí vc me deixa no gancho e o killer te pega sozinha, pensa", d: 2000 },
            { from: "them", text: "...", d: 1600 },
            { from: "them", text: "odeio quando vc tem razão", d: 1800 },
            { from: "me", text: "kkkkk bora, Overwatch depois com a Pepe?", d: 1600 },
            { from: "them", text: "bora, e hj eu fujo no primeiro gancho 💅", d: 2200 },
            { from: "me", text: "vc SEMPRE foge no primeiro gancho", d: 1500 },
            { from: "them", text: "e SEMPRE morro, é tradição 💅🪦", d: 2000 }
        ],
        respostas: [
            "MATILDA 💅",
            "sou survivor nata, alguém tem q fazer gen",
            "foi LAG não foi erro 😤",
            "bora DBD então 🔪",
            "fica longe do gancho dessa vez",
            "morri no primeiro gancho de novo 😭",
            "grosso, vou te deixar pendurada",
            "te amo mesmo vc sendo chato"
        ]
    }
};
