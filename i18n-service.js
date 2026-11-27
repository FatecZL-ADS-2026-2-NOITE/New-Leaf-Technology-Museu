
/* =========================================================
   SERVIÇO DE INTERNACIONALIZAÇÃO - MAM
   Idiomas: Português (PT-BR) e Inglês (EN)

   - Português como idioma padrão.
   - Armazena o idioma no LocalStorage.
   - Traduz textos fixos da interface.
   - Traduz conteúdos dinâmicos via MyMemory API.
   - Não exige traduções previamente cadastradas.
   - Preserva IDs, URLs e referências internas.
   - Utiliza cache para evitar traduções repetidas.
   - Compatível com GitHub Pages, sujeito à disponibilidade
     e aos limites da API externa.
========================================================= */

class I18nService {

    constructor(dadosBase) {

        this.dadosBase = dadosBase;

        this.idiomaPadrao = 'pt';
        this.idiomas = ['pt', 'en'];

        this.chaveArmazenamento = 'idioma-mam';
        this.chaveCache = 'mam-traducoes-cache';

        this.idioma = this.lerIdiomaSalvo();

        this.cache = new Map();
        this.cachePersistente = this.carregarCache();

        this.dadosAtuais = dadosBase;
        this.requisicoesPendentes = new Map();

        this.apiTraducao = 'https://api.mymemory.translated.net/get';

        this.limiteCaracteres = 450;
        this.timeout = 10000;

        /* =====================================================
           TRADUÇÕES FIXAS DA INTERFACE
        ===================================================== */

        this.traducoes = {

            en: {

                // Menu
                menu_exposicoes: 'Exhibitions',
                menu_feiras: 'Art Fairs',
                menu_artistas: 'Artists',
                menu_obras: 'Artworks',
                menu_educativo: 'Education',
                menu_sobre: 'About',

                // Botões
                ingressos: 'Tickets',
                instagram: 'Instagram',
                site_oficial: 'Official website',
                ingressos_oficial: 'Official tickets',
                abrir_menu: 'Open menu',
                fechar_detalhes: 'Close details',
                pular: 'Skip to content',

                // Acessibilidade
                aria_principal: 'Main navigation',
                aria_home: 'Go to homepage',
                aria_idioma: 'Language selection',
                aria_texto: 'Information about {nome}',
                aria_imagens: 'Images of {nome}',

                // Página inicial
                secao_em_cartaz: 'Currently on display',
                secao_feiras: 'Art fairs',
                secao_obras: 'Selected artworks',
                secao_educativo: 'Educational activities',
                secao_sobre: 'About the museum',

                todas_exposicoes: 'All exhibitions',
                todas_feiras: 'All art fairs',
                ver_galeria: 'View gallery',
                ver_programacao: 'View program',
                saiba_mais: 'Learn more',

                // Exposições
                ver_exposicao: 'View exhibition',
                obras_destaque: 'Featured artworks',
                outras_exposicoes: 'Other exhibitions',

                // Feiras
                outras_feiras: 'Other art fairs',

                // Artistas
                outros_artistas: 'Other artists',
                ver_todas_obras: 'View all artworks',
                saiba_artistas: 'Discover the artists',
                obra_de: 'Artwork by {nome}',

                // Abas
                aba_bio: 'Biography',
                aba_expo: 'Exhibitions',
                aba_feira: 'Art fairs',
                aba_cv: 'Curriculum',

                // Informações
                rotulo_sobre: 'About',
                artistas_dois_pontos: 'Artists:',
                visitacao: 'Visiting information',
                visite: 'Visit us',
                nada_cadastrado: 'No information available',

                // Status
                status_em_cartaz: 'On display',
                status_encerrada: 'Ended',

                // Filtros
                vazio: 'No results found',
                contador_exposicoes: '{n} of {total} exhibitions',
                contador_feiras: '{n} of {total} art fairs',
                contador_obras: '{n} of {total} artworks',
                contador_artistas: '{n} of {total} artists',

                // Carrossel
                imagem_anterior: 'Previous image',
                proxima_imagem: 'Next image',
                ver_imagem: 'View image {n}',

                // Artistas e obras
                nenhum_artista: 'No artists found',

                // Educativo
                educativo_intro: 'Discover our educational activities.',
                educativo_inscricao: 'For more information and registration, visit',
                educativo_canais: 'our official channels',

                // Sobre
                ingressos_informacoes: 'Tickets and information'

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
            this.dadosBase.textos?.[chave] || chave;

        const texto = this.idioma === 'pt'
            ? textoOriginal
            : this.traducoes[this.idioma]?.[chave]
                || textoOriginal;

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
       CACHE
    ===================================================== */

    carregarCache() {

        try {

            const salvo = localStorage.getItem(
                this.chaveCache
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

        try {

            localStorage.setItem(
                this.chaveCache,
                JSON.stringify(this.cachePersistente)
            );

        } catch (erro) {

            console.warn(
                'Não foi possível salvar o cache:',
                erro
            );

        }

    }


    obterChaveCache(texto) {

        return `${this.idioma}:${texto}`;

    }


    /* =====================================================
       DIVISÃO DE TEXTOS LONGOS
    ===================================================== */

    dividirTexto(texto) {

        const partes = [];

        let restante = texto;

        while (restante.length > this.limiteCaracteres) {

            let corte = restante.lastIndexOf(
                ' ',
                this.limiteCaracteres
            );

            if (corte <= 0) {
                corte = this.limiteCaracteres;
            }

            partes.push(
                restante.slice(0, corte)
            );

            restante = restante.slice(corte).trim();

        }

        if (restante) {
            partes.push(restante);
        }

        return partes;

    }


    /* =====================================================
       REQUISIÇÃO À API MYMEMORY
    ===================================================== */

    async requisitarTraducao(texto) {

        const controller = new AbortController();

        const temporizador = setTimeout(
            () => controller.abort(),
            this.timeout
        );

        try {

            const parametros = new URLSearchParams({

                q: texto,
                langpair: 'pt|en'

            });

            const resposta = await fetch(
                `${this.apiTraducao}?${parametros.toString()}`,
                {
                    method: 'GET',
                    signal: controller.signal
                }
            );

            if (!resposta.ok) {

                throw new Error(
                    `Erro HTTP: ${resposta.status}`
                );

            }

            const dados = await resposta.json();

            if (
                dados.responseStatus !== 200 ||
                !dados.responseData?.translatedText
            ) {

                throw new Error(
                    'A API não retornou uma tradução válida.'
                );

            }

            return dados.responseData.translatedText;

        } finally {

            clearTimeout(temporizador);

        }

    }


    /* =====================================================
       TRADUÇÃO DE TEXTO DINÂMICO
    ===================================================== */

    async traduzir(texto) {

        if (
            typeof texto !== 'string' ||
            !texto.trim()
        ) {

            return texto;

        }

        if (this.idioma === 'pt') {
            return texto;
        }

        const chave = this.obterChaveCache(texto);

        if (this.cache.has(chave)) {
            return this.cache.get(chave);
        }

        if (
            Object.prototype.hasOwnProperty.call(
                this.cachePersistente,
                chave
            )
        ) {

            const traducao = this.cachePersistente[chave];

            this.cache.set(chave, traducao);

            return traducao;

        }

        if (this.requisicoesPendentes.has(chave)) {

            return this.requisicoesPendentes.get(chave);

        }

        const promessa = (async () => {

            try {

                const partes = this.dividirTexto(texto);

                const traducoes = await Promise.all(
                    partes.map(parte =>
                        this.requisitarTraducao(parte)
                    )
                );

                const resultado = traducoes.join(' ');

                this.cache.set(chave, resultado);

                this.cachePersistente[chave] = resultado;

                this.salvarCache();

                return resultado;

            } catch (erro) {

                console.warn(
                    'Falha na tradução. Mantendo texto original:',
                    erro
                );

                return texto;

            } finally {

                this.requisicoesPendentes.delete(chave);

            }

        })();

        this.requisicoesPendentes.set(
            chave,
            promessa
        );

        return promessa;

    }


    /* =====================================================
       TRADUÇÃO CONTROLADA DOS CAMPOS
    ===================================================== */

    async traduzirCampos(objeto, campos) {

        const resultado = { ...objeto };

        for (const campo of campos) {

            if (
                resultado[campo] === undefined ||
                resultado[campo] === null
            ) {
                continue;
            }

            if (Array.isArray(resultado[campo])) {

                resultado[campo] = await Promise.all(
                    resultado[campo].map(item =>
                        typeof item === 'string'
                            ? this.traduzir(item)
                            : item
                    )
                );

            } else if (
                typeof resultado[campo] === 'string'
            ) {

                resultado[campo] = await this.traduzir(
                    resultado[campo]
                );

            }

        }

        return resultado;

    }


    /* =====================================================
       OBTENÇÃO DOS DADOS TRADUZIDOS
    ===================================================== */

    async obterDados() {

        if (this.idioma === 'pt') {

            this.dadosAtuais = this.dadosBase;

            return this.dadosBase;

        }

        const dados = this.dadosBase;

        // Museu
        const museu = await this.traduzirCampos(
            dados.museu,
            ['nome', 'horario', 'sobre']
        );

        // Artistas
        const artistas = await Promise.all(
            dados.artistas.map(artista =>
                this.traduzirCampos(
                    artista,
                    ['bio']
                )
            )
        );

        // Exposições
        const exposicoes = await Promise.all(
            dados.exposicoes.map(exposicao =>
                this.traduzirCampos(
                    exposicao,
                    [
                        'descricao',
                        'texto',
                        'visita',
                        'creditos'
                    ]
                )
            )
        );

        // Feiras
        const feiras = await Promise.all(
            dados.feiras.map(feira =>
                this.traduzirCampos(
                    feira,
                    [
                        'descricao',
                        'texto',
                        'creditos'
                    ]
                )
            )
        );

        // Obras
        const obras = await Promise.all(
            dados.obras.map(obra =>
                this.traduzirCampos(
                    obra,
                    [
                        'area',
                        'tecnica',
                        'descricao'
                    ]
                )
            )
        );

        // Atividades
        const atividades = await Promise.all(
            dados.atividades.map(atividade =>
                this.traduzirCampos(
                    atividade,
                    [
                        'nome',
                        'tipo',
                        'publico',
                        'data',
                        'descricao'
                    ]
                )
            )
        );

        // Preserva todos os demais campos originais.
        this.dadosAtuais = {

            ...dados,

            museu,
            artistas,
            exposicoes,
            feiras,
            obras,
            atividades

        };

        return this.dadosAtuais;

    }

}
