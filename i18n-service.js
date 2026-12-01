/* =========================================================
   SERVIÇO DE INTERNACIONALIZAÇÃO - MAM
   Idiomas: Português (PT-BR) e Inglês (EN)

   - O português é o idioma original e padrão (dados.js).
   - A versão em inglês dos conteúdos fica PRONTA em traducoes-en.js
     (carregado só quando o visitante clica em EN). Não depende de internet
     externa: funciona no GitHub Pages.
   - Só o que NÃO estiver em traducoes-en.js (por exemplo, itens criados
     pelo botão "adicionar") é traduzido na hora pela API MyMemory e guardado
     no navegador (localStorage). Se a API falhar, o texto fica em português.
   - Os textos fixos da interface (menu, botões, filtros) têm
     tradução própria, abaixo, sem gastar a API. Se uma chave
     nova for criada em dados.js e não estiver aqui, ela é
     traduzida pela API automaticamente.
   - IDs, URLs, cores, imagens, nomes de artistas e demais
     campos fora de "camposTraduziveis" nunca são traduzidos.
   - Se a API falhar ou atingir o limite diário, o texto
     continua em português (o site nunca fica sem conteúdo).
========================================================= */

class I18nService {

    constructor(dadosBase) {

        this.dadosBase = dadosBase;

        this.idiomaPadrao = 'pt';
        this.idiomas = ['pt', 'en'];

        this.chaveArmazenamento = 'idioma-mam';
        this.chaveCache = 'mam-traducoes-cache';
        this.chaveCacheEstatico = 'mam-traducoes-estaticas';

        /* ---------- Traduções prontas (arquivo) ---------- */

        // Idioma -> arquivo e nome da variável global que ele cria. Para um novo idioma (ex.: espanhol),
        // crie traducoes-es.js (window.traducoesES = {...}) e acrescente uma linha aqui.
        this.arquivosTraducao = {
            en: { arquivo: 'traducoes-en.js', variavel: 'traducoesEN' }
        };

        // Traduções já carregadas do arquivo (null até o arquivo carregar).
        this.estatico = null;

        // Itens ou campos sem tradução no arquivo: true = tentam a API; false = ficam em português.
        this.usarApiParaFaltantes = true;

        // Campos que só aceitam tradução do arquivo (a API nunca é usada neles: nomes de pessoas e títulos).
        this.camposSomenteEstaticos = ['curadoria', 'nome'];
        this.chaveBloqueio = 'mam-traducoes-bloqueio';

        this.idioma = this.lerIdiomaSalvo();

        /* ---------- API de tradução ---------- */

        this.apiTraducao = 'https://api.mymemory.translated.net/get';

        // Opcional: informar um e-mail aumenta o limite gratuito diário
        // da MyMemory (de 5.000 para 50.000 caracteres).
        this.emailApi = '';

        // A API aceita até 500 bytes por pedido (letras acentuadas contam 2).
        this.limiteBytes = 400;
        this.timeoutRequisicao = 10000;
        this.tentativas = 2;

        // Pedidos simultâneos à API (evita bloqueio por excesso de requisições).
        this.requisicoesSimultaneas = 3;

        // Tempo máximo esperando as traduções na primeira visita. Passou disso,
        // a página abre com o que já foi traduzido (o resto continua em português
        // e fica pronto na próxima visita).
        this.tempoMaximoCarregamento = 15000;

        // Depois de atingir o limite diário, a API não é chamada por 1 hora.
        this.duracaoBloqueio = 60 * 60 * 1000;

        /* ---------- O que é traduzido nos dados ---------- */

        // "status" é um valor lógico (true/false): o texto "Em cartaz"/"Encerrada" que aparece na tela
        // já tem tradução própria (status_em_cartaz e status_encerrada, abaixo). Valores true/false nunca vão
        // para a API; se um dia o status for escrito como texto, ele é traduzido normalmente.
        this.camposTraduziveis = {
            museu: ['nome', 'endereco', 'horario', 'sobre'],
            artistas: ['area', 'bio', 'cv'],
            exposicoes: ['area', 'local', 'curadoria', 'periodo', 'descricao', 'texto', 'visita', 'creditos', 'status', 'alt'],
            obras: ['nome', 'area', 'tecnica', 'dimensoes', 'descricao', 'alt'],
            atividades: ['nome', 'tipo', 'publico', 'data', 'descricao']
        };

        // Campos com vários itens separados por vírgula ("Pintura, Escultura"):
        // cada item é traduzido separadamente, para o filtro de áreas ficar consistente.
        this.camposSeparadosPorVirgula = ['area'];

        /* ---------- Estado ---------- */

        this.cache = this.carregarCache();
        this.cacheEstatico = this.carregarCache(this.chaveCacheEstatico);
        this.pendentes = new Map();
        this.fila = [];
        this.ativas = 0;
        this.temporizadorCache = null;
        this.dadosAtuais = dadosBase;

        window.addEventListener('pagehide', () => this.salvarCache());

        /* =====================================================
           TRADUÇÕES FIXAS DA INTERFACE (EN)
           Mesmo estilo do português: minúsculas onde o português é minúsculo.
        ===================================================== */

        this.traducoes = {

            en: {

                // Menu
                menu_exposicoes: 'exhibitions',
                menu_artistas: 'artists',
                menu_obras: 'artworks',
                menu_educativo: 'education',
                menu_sobre: 'about and visit',

                // Login
                login: 'login',
                login_titulo: 'Sign in',
                login_usuario: 'Username',
                login_senha: 'Password',
                login_entrar: 'Sign in',
                login_campos: 'Please enter your username and password.',
                login_erro_titulo: 'Unable to sign in',
                login_erro: 'Invalid username or password. Please check your details and try again.',
                login_tentar_novamente: 'Try again',
                login_fechar: 'Close',
                ola_usuario: 'Hello, {nome}',
                sair: 'log out',

                // Página "Como fizemos"
                como_fizemos: 'How we made it',
                titulo_como_fizemos: 'How we made it',
                como_fizemos_e: 'and',

                // Adicionar (formulários)
                adicionar: 'add',
                adicionar_exposicao: 'Add exhibition',
                adicionar_artista: 'Add artist',
                adicionar_obra: 'Add artwork',
                adicionar_dica: 'Write the content in Portuguese: the English version is translated automatically.',
                adicionar_obrigatorio: 'Fields marked with * are required.',
                adicionar_erro_salvar: 'Could not save in this browser. Please check that browser storage is enabled.',
                salvar: 'Save',
                limpar_formulario: 'Clear',
                campo_obrigatorio: 'Please fill in this field.',
                escolha: 'Choose…',
                nenhuma: 'None',
                campo_nome: 'Name',
                campo_titulo: 'Title',
                campo_area: 'Medium (separate with commas)',
                campo_cor: 'Highlight color',
                campo_bio: 'Biography',
                campo_cv: 'CV (one item per line)',
                campo_artistas: 'Artists',
                campo_artista: 'Artist',
                campo_curadoria: 'Curatorship',
                campo_local: 'Venue',
                campo_periodo: 'Period',
                campo_descricao: 'Description',
                campo_texto: 'Text (one paragraph per line)',
                campo_visita: 'Visiting information',
                campo_creditos: 'Image credits',
                campo_imagens: 'Images (one path per line, e.g. imagem/expo1.jpg)',
                campo_imagem: 'Image (path, e.g. imagem/obra1.jpg)',
                campo_alt: 'Image description (accessibility)',
                campo_exposicao: 'Exhibition',
                campo_ano: 'Year',
                campo_tecnica: 'Technique',
                campo_dimensoes: 'Dimensions',

                // Botões e links
                instagram: 'instagram',
                site_oficial: 'official website',
                ingressos_oficial: 'tickets on the official website',
                abrir_menu: 'Open menu',
                fechar_detalhes: 'Close details',
                pular: 'Skip to content',
                traduzindo: 'Translating content…',

                // Acessibilidade
                aria_principal: 'Main navigation',
                aria_home: 'MAM – home page',
                aria_idioma: 'Language selection',
                aria_texto: 'Information about {nome}',
                aria_imagens: 'Images of {nome}',

                // Títulos das páginas
                titulo_index: 'Museum of Modern Art of São Paulo',
                titulo_exposicoes: 'Exhibitions',
                titulo_obras: 'Artworks',
                titulo_artistas: 'Artists',
                titulo_educativo: 'Education',
                titulo_sobre: 'About and visit',

                // Página inicial
                secao_em_cartaz: 'on view',
                secao_obras: 'artworks',
                secao_educativo: 'education',
                secao_sobre: 'about mam',

                todas_exposicoes: 'all exhibitions',
                ver_galeria: 'view gallery',
                ver_programacao: 'view program',
                saiba_mais: 'learn more',

                // Exposições
                ver_exposicao: 'view exhibition',
                obras_destaque: 'featured artworks',
                outras_exposicoes: 'other exhibitions',

                // Artistas
                outros_artistas: 'other artists',
                ver_todas_obras: 'view all artworks',
                saiba_artistas: 'discover our artists',
                obra_de: 'Artwork by {nome}',

                // Abas
                aba_bio: 'biography',
                aba_expo: 'exhibitions',
                aba_cv: 'cv',

                // Informações
                rotulo_sobre: 'about',
                artistas_dois_pontos: 'Artists:',
                visitacao: 'Visiting information',
                visite: 'visit us',
                nada_cadastrado: 'Nothing listed yet.',

                // Status
                status_em_cartaz: 'On view',
                status_encerrada: 'Ended',

                // Filtros
                filtros_aria: 'Filters',
                buscar_nome_artista: 'Search by name or artist',
                buscar_artista: 'Search by artist',
                digite_buscar: 'Type to search',
                digite_nome: 'Type the name',
                situacao: 'Status',
                todas: 'All',
                em_cartaz_opcao: 'On view',
                encerradas_opcao: 'Ended (archive)',
                area: 'Medium',
                limpar: 'Clear filters',
                vazio: 'Nothing found. Try another name or clear the filters.',
                nenhum_artista: 'No artists found.',
                contador_exposicoes: '{n} of {total} exhibitions found',
                contador_obras: '{n} of {total} artworks found',
                contador_artistas: '{n} of {total} artists found',

                // Carrossel
                imagem_anterior: 'Previous image',
                proxima_imagem: 'Next image',
                ver_imagem: 'View image {n}',

                // Educativo
                educativo_intro: 'Guided visits, workshops, school activities and cultural inclusion initiatives.',
                educativo_inscricao: 'To sign up, use the',
                educativo_canais: "museum's official channels",

                // Sobre
                ingressos_informacoes: 'tickets and information'

            }

        };

    }


    /* =====================================================
       IDIOMA
    ===================================================== */

    get locale() {

        return this.idioma === 'pt'
            ? 'pt-BR'
            : 'en';

    }


    lerIdiomaSalvo() {

        try {

            const salvo = localStorage.getItem(
                this.chaveArmazenamento
            );

            return this.idiomas.includes(salvo)
                ? salvo
                : this.idiomaPadrao;

        } catch (erro) {

            return this.idiomaPadrao;

        }

    }


    definirIdioma(idioma) {

        if (!this.idiomas.includes(idioma)) {
            return false;
        }

        if (this.idioma === idioma) {
            return true;
        }

        this.idioma = idioma;

        this.dadosAtuais = this.dadosBase;

        try {

            localStorage.setItem(
                this.chaveArmazenamento,
                idioma
            );

        } catch (erro) {

            console.warn(
                'Não foi possível salvar o idioma:',
                erro
            );

        }

        window.dispatchEvent(
            new CustomEvent('idiomaAlterado', {
                detail: { idioma }
            })
        );

        return true;

    }


    /* =====================================================
       TEXTOS FIXOS
    ===================================================== */

    t(chave, valores = {}) {

        const textoOriginal =
            this.dadosBase.textos?.[chave] ?? chave;

        let texto = textoOriginal;

        if (this.idioma !== this.idiomaPadrao) {

            // 1) tradução própria; 2) tradução automática já guardada; 3) português.
            texto = this.traducoes[this.idioma]?.[chave]
                ?? this.cache[this.obterChaveCache(textoOriginal)]
                ?? textoOriginal;

        }

        return this.substituirVariaveis(
            texto,
            valores
        );

    }


    temTexto(chave) {

        return Boolean(
            this.dadosBase.textos?.[chave]
        );

    }


    substituirVariaveis(texto, valores = {}) {

        if (typeof texto !== 'string') {
            return texto;
        }

        return Object.entries(valores).reduce(
            (resultado, [nome, valor]) => {

                return resultado.replaceAll(
                    `{${nome}}`,
                    String(valor)
                );

            },
            texto
        );

    }


    /* =====================================================
       CACHE (localStorage)
    ===================================================== */

    obterChaveCache(texto) {

        return `${this.idioma}:${texto}`;

    }


    carregarCache(chave = this.chaveCache) {

        try {

            const salvo = localStorage.getItem(
                chave
            );

            return salvo ? JSON.parse(salvo) : {};

        } catch (erro) {

            console.warn(
                'Não foi possível carregar o cache:',
                erro
            );

            return {};

        }

    }


    salvarCache() {

        clearTimeout(this.temporizadorCache);
        this.temporizadorCache = null;

        try {

            localStorage.setItem(
                this.chaveCache,
                JSON.stringify(this.cache)
            );

            localStorage.setItem(
                this.chaveCacheEstatico,
                JSON.stringify(this.cacheEstatico)
            );

        } catch (erro) {

            console.warn(
                'Não foi possível salvar o cache:',
                erro
            );

        }

    }


    // Várias traduções chegam em sequência: grava uma vez só, pouco depois da última.
    agendarSalvarCache() {

        if (this.temporizadorCache) {
            return;
        }

        this.temporizadorCache = setTimeout(
            () => this.salvarCache(),
            400
        );

    }


    // Remove do cache as traduções de textos que não existem mais em dados.js.
    podarCache(textosAtuais) {

        const prefixo = `${this.idioma}:`;
        const vigentes = new Set(
            [...textosAtuais].map(texto => this.obterChaveCache(texto))
        );

        Object.keys(this.cache).forEach(chave => {

            if (chave.startsWith(prefixo) && !vigentes.has(chave)) {
                delete this.cache[chave];
            }

        });

    }


    /* =====================================================
       LIMITE DA API
    ===================================================== */

    apiBloqueada() {

        try {

            return Number(
                localStorage.getItem(this.chaveBloqueio)
            ) > Date.now();

        } catch (erro) {

            return Boolean(this.bloqueioEmMemoria);

        }

    }


    bloquearApi() {

        this.bloqueioEmMemoria = true;

        try {

            localStorage.setItem(
                this.chaveBloqueio,
                String(Date.now() + this.duracaoBloqueio)
            );

        } catch (erro) {
            // Sem localStorage, o bloqueio vale só enquanto a página estiver aberta.
        }

    }


    /* =====================================================
       FILA DE REQUISIÇÕES
    ===================================================== */

    executarNaFila(tarefa) {

        return new Promise((resolve, reject) => {

            this.fila.push({ tarefa, resolve, reject });
            this.processarFila();

        });

    }


    processarFila() {

        while (
            this.ativas < this.requisicoesSimultaneas &&
            this.fila.length > 0
        ) {

            const { tarefa, resolve, reject } = this.fila.shift();

            this.ativas++;

            tarefa()
                .then(resolve, reject)
                .finally(() => {
                    this.ativas--;
                    this.processarFila();
                });

        }

    }


    /* =====================================================
       DIVISÃO DE TEXTOS LONGOS
    ===================================================== */

    bytes(texto) {

        return new TextEncoder().encode(texto).length;

    }


    // Divide por frases (melhor tradução); só corta por palavras se uma frase sozinha for grande demais.
    dividirTexto(texto) {

        if (this.bytes(texto) <= this.limiteBytes) {
            return [texto];
        }

        const frases = texto.match(/[^.!?]+[.!?]+\s*|[^.!?]+$/g) || [texto];
        const partes = [];

        let atual = '';

        for (const frase of frases) {

            if (this.bytes(atual + frase) <= this.limiteBytes) {
                atual += frase;
                continue;
            }

            if (atual.trim()) {
                partes.push(atual.trim());
                atual = '';
            }

            if (this.bytes(frase) <= this.limiteBytes) {
                atual = frase;
            } else {
                partes.push(...this.cortarPorPalavras(frase));
            }

        }

        if (atual.trim()) {
            partes.push(atual.trim());
        }

        return partes;

    }


    cortarPorPalavras(frase) {

        const partes = [];

        let atual = '';

        for (const palavra of frase.split(/\s+/).filter(Boolean)) {

            const candidata = atual ? `${atual} ${palavra}` : palavra;

            if (this.bytes(candidata) > this.limiteBytes && atual) {
                partes.push(atual);
                atual = palavra;
            } else {
                atual = candidata;
            }

        }

        if (atual) {
            partes.push(atual);
        }

        return partes;

    }


    /* =====================================================
       REQUISIÇÃO À API MYMEMORY
    ===================================================== */

    decodificarEntidades(texto) {

        return texto
            .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
            .replace(/&#(\d+);/g, (_, codigo) => String.fromCodePoint(Number(codigo)))
            .replace(/&quot;/g, '"')
            .replace(/&apos;/g, "'")
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&');

    }


    async requisitarTraducao(texto) {

        if (this.apiBloqueada()) {

            throw new Error(
                'Limite diário da API de tradução atingido; nova tentativa mais tarde.'
            );

        }

        let ultimoErro;

        for (let tentativa = 1; tentativa <= this.tentativas; tentativa++) {

            const controller = new AbortController();

            const temporizador = setTimeout(
                () => controller.abort(),
                this.timeoutRequisicao
            );

            try {

                const parametros = new URLSearchParams({

                    q: texto,
                    langpair: `${this.idiomaPadrao}|${this.idioma}`

                });

                if (this.emailApi) {
                    parametros.set('de', this.emailApi);
                }

                const resposta = await fetch(
                    `${this.apiTraducao}?${parametros.toString()}`,
                    {
                        method: 'GET',
                        signal: controller.signal
                    }
                );

                if (resposta.status === 429) {

                    this.bloquearApi();
                    throw new Error('Limite da API de tradução atingido (HTTP 429).');

                }

                if (!resposta.ok) {

                    throw new Error(
                        `Erro HTTP: ${resposta.status}`
                    );

                }

                const dados = await resposta.json();
                const traduzido = dados.responseData?.translatedText;

                // Ao esgotar a cota, a API devolve um aviso no lugar da tradução.
                // Sem esta verificação, o aviso seria exibido e guardado no cache.
                if (
                    Number(dados.responseStatus) === 429 ||
                    /MYMEMORY WARNING/i.test(traduzido || '')
                ) {

                    this.bloquearApi();
                    throw new Error('Limite diário gratuito da API de tradução atingido.');

                }

                if (
                    Number(dados.responseStatus) !== 200 ||
                    !traduzido
                ) {

                    throw new Error(
                        'A API não retornou uma tradução válida.'
                    );

                }

                return this.decodificarEntidades(traduzido);

            } catch (erro) {

                ultimoErro = erro;

                // Limite atingido: não adianta tentar de novo.
                if (this.apiBloqueada()) {
                    break;
                }

            } finally {

                clearTimeout(temporizador);

            }

        }

        throw ultimoErro;

    }


    /* =====================================================
       TRADUÇÃO DE TEXTO DINÂMICO
    ===================================================== */

    // {n}, {total} e {nome} precisam continuar iguais depois da tradução.
    marcadoresIguais(original, traduzido) {

        const marcadores = texto =>
            (texto.match(/\{[^}]+\}/g) || []).sort().join('|');

        return marcadores(original) === marcadores(traduzido);

    }


    // "estatico" = texto escrito direto no HTML (ex.: como-fizemos.html). Fica num cache próprio, para a
    // limpeza do cache dos dados (podarCache) não apagá-lo.
    async traduzir(texto, estatico = false) {

        if (
            typeof texto !== 'string' ||
            !texto.trim()
        ) {

            return texto;

        }

        if (this.idioma === this.idiomaPadrao) {
            return texto;
        }

        const chave = this.obterChaveCache(texto);
        const cache = estatico ? this.cacheEstatico : this.cache;

        if (typeof cache[chave] === 'string') {
            return cache[chave];
        }

        const chavePendente = (estatico ? 'e|' : 'd|') + chave;

        if (this.pendentes.has(chavePendente)) {

            return this.pendentes.get(chavePendente);

        }

        const promessa = this.traduzirNovo(texto, chave, cache)
            .finally(() => this.pendentes.delete(chavePendente));

        this.pendentes.set(
            chavePendente,
            promessa
        );

        return promessa;

    }


    async traduzirNovo(texto, chave, cache = this.cache) {

        try {

            const partes = this.dividirTexto(texto);

            const traducoes = await Promise.all(
                partes.map(parte =>
                    this.executarNaFila(() =>
                        this.requisitarTraducao(parte)
                    )
                )
            );

            const resultado = traducoes.join(' ');

            if (!this.marcadoresIguais(texto, resultado)) {
                return texto;
            }

            cache[chave] = resultado;
            this.agendarSalvarCache();

            return resultado;

        } catch (erro) {

            console.warn(
                'Falha na tradução. Mantendo texto original:',
                erro.message
            );

            return texto;

        }

    }


    /* =====================================================
       TRADUÇÃO CONTROLADA DOS CAMPOS
    ===================================================== */

    // Só há o que traduzir se o texto tiver letras (além de unidades como "cm" e "x" em medidas) e não for
    // um valor lógico (true/false).
    temTextoTraduzivel(texto) {

        return /\p{L}/u.test(texto.replace(/\b(?:cm|mm|m|x)\b/gi, ''))
            && !/^(true|false)$/i.test(texto.trim());

    }


    // Copia os dados aplicando "transformar" a cada texto dos campos traduzíveis.
    // Todo o resto (ids, cores, imagens, links, nomes de artistas...) é mantido como está.
    // "grupos" limita a quais dados a transformação se aplica (padrão: todos, na ordem de camposTraduziveis).
    // Pode ser uma lista de nomes (['exposicoes', 'museu']) ou um objeto que também limita os campos
    // ({ exposicoes: ['periodo'], museu: null }, onde null = todos os campos do grupo).
    // "apenasId" limita a um único item dentro desses grupos.
    transformarCampos(transformar, grupos = null, apenasId = null) {

        const dados = this.dadosBase;

        // "contexto" diz de onde o texto veio: { grupo, id, campo, posicao (se o campo for uma lista) }.
        // O I18nService usa isso para achar a tradução pronta no arquivo traducoes-en.js.
        const aplicar = (valor, campo, contexto) => {

            if (Array.isArray(valor)) {
                return valor.map((item, posicao) => aplicar(item, campo, { ...contexto, posicao }));
            }

            if (typeof valor !== 'string' || !this.temTextoTraduzivel(valor)) {
                return valor;
            }

            if (this.camposSeparadosPorVirgula.includes(campo)) {

                return valor
                    .split(',')
                    .map(parte => parte.trim())
                    .filter(Boolean)
                    .map(parte => transformar(parte, { ...contexto, termo: true }))
                    .join(', ');

            }

            return transformar(valor, contexto);

        };

        const copiar = (objeto, campos, grupo) => {

            const copia = { ...objeto };

            campos.forEach(campo => {

                if (campo in copia) {
                    copia[campo] = aplicar(copia[campo], campo, { grupo, id: objeto.id, campo });
                }

            });

            return copia;

        };

        const resultado = { ...dados };

        // Respeita a ordem pedida em "grupos": é a ordem em que os textos entram na fila de tradução.
        const ordem = !grupos
            ? Object.keys(this.camposTraduziveis).map(grupo => [grupo, null])
            : (Array.isArray(grupos) ? grupos.map(grupo => [grupo, null]) : Object.entries(grupos));

        ordem.forEach(([grupo, subconjunto]) => {

            const permitidos = this.camposTraduziveis[grupo];
            const origem = dados[grupo];

            if (!permitidos || !origem) {
                return;
            }

            const campos = subconjunto
                ? permitidos.filter(campo => subconjunto.includes(campo))
                : permitidos;

            resultado[grupo] = Array.isArray(origem)
                ? origem.map(item => (apenasId && item.id !== apenasId) ? item : copiar(item, campos, grupo))
                : copiar(origem, campos, grupo);

        });

        return resultado;

    }


    // Textos que precisam de tradução automática, sem repetições, NA ORDEM em que devem ser traduzidos:
    // 1) textos fixos novos; 2) o item aberto na página (prioridade); 3) o restante dos dados da página.
    // Sem "grupos", considera todos os dados.
    coletarTextos(grupos = null, prioridade = null) {

        const textos = new Set();

        const guardar = texto => {
            textos.add(texto);
            return texto;
        };

        // Textos fixos novos, ainda sem tradução própria no dicionário acima.
        Object.entries(this.dadosBase.textos || {}).forEach(([chave, texto]) => {

            if (!(chave in (this.traducoes[this.idioma] || {}))) {
                guardar(texto);
            }

        });

        // Só o que NÃO tem tradução pronta no arquivo (e pode ir para a API) entra na fila.
        const guardarSeFaltar = (texto, contexto) => {

            if (
                this.usarApiParaFaltantes &&
                this.buscarEstatico(texto, contexto) === undefined &&
                !this.camposSomenteEstaticos.includes(contexto.campo)
            ) {
                guardar(texto);
            }

            return texto;

        };

        if (prioridade) {
            this.transformarCampos(guardarSeFaltar, [prioridade.grupo], prioridade.id);
        }

        this.transformarCampos(guardarSeFaltar, grupos);

        return textos;

    }


    montarDadosTraduzidos() {

        // Ordem: 1) tradução pronta do arquivo; 2) tradução automática guardada; 3) português.
        return this.transformarCampos((texto, contexto) => {

            const pronto = this.buscarEstatico(texto, contexto);

            if (pronto !== undefined) {
                return pronto;
            }

            // Nomes e títulos nunca usam a tradução automática (ela é guardada por texto, e um texto
            // igual de outro campo, como o "alt", poderia trocar o título por engano).
            if (this.camposSomenteEstaticos.includes(contexto.campo)) {
                return texto;
            }

            return this.cache[this.obterChaveCache(texto)] ?? texto;

        });

    }


    /* =====================================================
       TRADUÇÕES PRONTAS (traducoes-en.js)
    ===================================================== */

    // Carrega o arquivo de traduções do idioma atual (só na primeira vez). Funciona no GitHub Pages porque é
    // um arquivo estático, pedido pelo caminho relativo. Se não carregar, o site segue em português (e usa
    // a API para o que faltar, se usarApiParaFaltantes estiver ligado).
    async carregarTraducoesEstaticas() {

        if (this.estatico || this.idioma === this.idiomaPadrao) {
            return this.estatico;
        }

        const configuracao = this.arquivosTraducao[this.idioma];

        if (!configuracao) {
            return null;
        }

        if (!window[configuracao.variavel]) {

            await new Promise(resolve => {

                const script = document.createElement('script');

                const limite = setTimeout(() => resolve(false), 10000);

                script.src = configuracao.arquivo;
                script.onload = () => { clearTimeout(limite); resolve(true); };
                script.onerror = () => { clearTimeout(limite); resolve(false); };

                document.head.appendChild(script);

            });

        }

        this.estatico = window[configuracao.variavel] || null;

        if (!this.estatico) {

            console.warn(
                `[I18nService] Não foi possível carregar ${configuracao.arquivo}. O conteúdo fica em português.`
            );

        }

        return this.estatico;

    }


    // Procura a tradução pronta de um texto. Devolve undefined se não houver.
    //   1) pelo item: estatico[grupo][id][campo] (e [posicao], se o campo for uma lista);
    //   2) pelo dicionário "termos" (texto igual ao termo em português).
    buscarEstatico(texto, contexto = {}) {

        const prontas = this.estatico;

        if (!prontas) {
            return undefined;
        }

        const { grupo, id, campo, posicao, termo } = contexto;

        if (!termo) {

            const alvo = grupo === 'museu' ? prontas.museu : prontas[grupo]?.[id];
            const valor = alvo?.[campo];

            if (posicao === undefined && typeof valor === 'string') {
                return valor;
            }

            if (posicao !== undefined && Array.isArray(valor) && typeof valor[posicao] === 'string') {
                return valor[posicao];
            }

        }

        const pronto = prontas.termos?.[texto];

        return typeof pronto === 'string' ? pronto : undefined;

    }



    /* =====================================================
       OBTENÇÃO DOS DADOS TRADUZIDOS
    ===================================================== */

    // Traduz os dados do idioma atual.
    //   grupos: quais dados (e campos) a página mostra, ex.: { exposicoes: ['periodo'], museu: null }.
    //           Só eles são traduzidos, na ordem indicada, para não gastar tempo e a cota da API com o que a
    //           página nem exibe.
    //   prioridade: { grupo, id } do item aberto na página; os textos dele são traduzidos primeiro.
    async obterDados({ grupos = null, prioridade = null } = {}) {

        if (this.idioma === this.idiomaPadrao) {

            this.dadosAtuais = this.dadosBase;

            return this.dadosBase;

        }

        // Primeiro as traduções prontas (arquivo); só o que faltar vai para a API.
        await this.carregarTraducoesEstaticas();

        const textos = this.coletarTextos(grupos, prioridade);

        const trabalho = Promise.all(
            [...textos].map(texto => this.traduzir(texto))
        );

        let temporizador;

        const limite = new Promise(resolve => {
            temporizador = setTimeout(resolve, this.tempoMaximoCarregamento);
        });

        await Promise.race([trabalho, limite]);

        clearTimeout(temporizador);

        // O cache guarda as traduções de TODAS as páginas: só some o que saiu do dados.js.
        this.podarCache(this.coletarTextos());
        this.salvarCache();

        // O que não ficou pronto a tempo (ou falhou) permanece em português.
        this.dadosAtuais = this.montarDadosTraduzidos();

        return this.dadosAtuais;

    }


    /* =====================================================
       TEXTOS ESCRITOS DIRETO NO HTML (ex.: como-fizemos.html)
    ===================================================== */

    // Traduz o texto dos elementos informados (marcados no HTML com data-traduzir). O texto em português
    // fica guardado em data-original. Cada elemento é atualizado assim que a sua tradução chega, então a
    // página aparece na hora e vai trocando para o inglês; o que falhar continua em português.
    async traduzirElementos(elementos) {

        if (this.idioma === this.idiomaPadrao) {
            return;
        }

        const trabalho = Promise.all(
            [...elementos].map(async elemento => {

                const original = elemento.dataset.original
                    ?? elemento.textContent.replace(/\s+/g, ' ').trim();

                elemento.dataset.original = original;

                // data-traduzir="chave": tradução pronta em traducoes-en.js (estaticos.chave).
                const pronto = this.estatico?.estaticos?.[elemento.dataset.traduzir];

                if (pronto) {
                    elemento.textContent = pronto;
                    return;
                }

                elemento.textContent = await this.traduzir(original, true);

            })
        );

        let temporizador;

        const limite = new Promise(resolve => {
            temporizador = setTimeout(resolve, this.tempoMaximoCarregamento);
        });

        await Promise.race([trabalho, limite]);

        clearTimeout(temporizador);

        this.salvarCache();

    }


    /* =====================================================
       PRÉ-TRADUÇÃO (para apresentações)
    ===================================================== */

    // Traduz e guarda no navegador TODOS os dados de dados.js de uma vez. Use antes de uma apresentação:
    // abra o site, aperte F12, no Console digite  i18n.traduzirTudo()  e espere terminar. Depois disso o inglês
    // funciona neste navegador sem chamar a API (nem gastar a cota diária).
    async traduzirTudo() {

        if (this.idioma === this.idiomaPadrao) {
            console.warn('[I18nService] Clique em EN antes de pré-traduzir.');
            return;
        }

        const textos = [...this.coletarTextos()];
        let feitos = 0;

        await Promise.all(textos.map(async texto => {

            await this.traduzir(texto);

            feitos++;

            if (feitos % 20 === 0 || feitos === textos.length) {
                console.log(`[I18nService] ${feitos} de ${textos.length} textos traduzidos`);
            }

        }));

        this.salvarCache();

        console.log('[I18nService] Pré-tradução concluída.');

    }

}
