interface DadosMoeda {
    code: string;
    codein: string;
    name: string;
    high: string;
    low: string;
    varBid: string;
    pctChange: string;
    bid: string;
    ask: string;
    timestamp: string;
    create_date: string;
}

interface RespostaAwesomeAPI {
    USDBRL: DadosMoeda;
    EURBRL: DadosMoeda;
    BTCBRL: DadosMoeda;
}

class ConversorMoedas {
    private inputBRL: HTMLInputElement;
    private elTaxaUSD: HTMLElement;
    private elTaxaEUR: HTMLElement;
    private elTaxaBTC: HTMLElement;
    private elValorUSD: HTMLElement;
    private elValorEUR: HTMLElement;
    private elValorBTC: HTMLElement;
    private elUltimaAtualizacao: HTMLElement;
    private elErro: HTMLElement;

    private taxas = {
        USD: 0,
        EUR: 0,
        BTC: 0
    };

    constructor() {
        this.inputBRL = document.getElementById('brl-input') as HTMLInputElement;
        this.elTaxaUSD = document.getElementById('usd-rate')!;
        this.elTaxaEUR = document.getElementById('eur-rate')!;
        this.elTaxaBTC = document.getElementById('btc-rate')!;
        this.elValorUSD = document.getElementById('usd-value')!;
        this.elValorEUR = document.getElementById('eur-value')!;
        this.elValorBTC = document.getElementById('btc-value')!;
        this.elUltimaAtualizacao = document.getElementById('last-update')!;
        this.elErro = document.getElementById('error-message')!;

        this.iniciar();
    }

    private async iniciar() {
        await this.buscarTaxas();
        this.configurarEventos();
        this.atualizarConversao();

        // Atualiza as taxas a cada 30 segundos
        setInterval(() => this.buscarTaxas(), 30000);
    }
      /*Debounce ou Real-time*/
    private configurarEventos() {
        this.inputBRL.addEventListener('input', () => {
            this.atualizarConversao();
        });
    }

    private async buscarTaxas() {
        try {
            const resposta = await fetch('https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL');
            if (!resposta.ok) throw new Error('Erro na API');

            const dados: RespostaAwesomeAPI = await resposta.json();
            
            this.taxas.USD = parseFloat(dados.USDBRL.bid);
            this.taxas.EUR = parseFloat(dados.EURBRL.bid);
            this.taxas.BTC = parseFloat(dados.BTCBRL.bid);

            this.atualizarExibicaoTaxas();
            this.atualizarHorario();
            this.esconderErro();
        } catch (erro) {
            /*Tratamento de Erros:*/
            console.error('Falha ao buscar taxas:', erro);
            this.mostrarErro();
        }
    }

    private atualizarExibicaoTaxas() {
        this.elTaxaUSD.textContent = this.formatarMoeda(this.taxas.USD, 'BRL');
        this.elTaxaEUR.textContent = this.formatarMoeda(this.taxas.EUR, 'BRL');
        this.elTaxaBTC.textContent = this.formatarMoeda(this.taxas.BTC, 'BRL');
    }

    private atualizarConversao() {
        const valorBRL = parseFloat(this.inputBRL.value) || 0;

        const usdConvertido = valorBRL / this.taxas.USD;
        const eurConvertido = valorBRL / this.taxas.EUR;
        const btcConvertido = valorBRL / this.taxas.BTC;

        this.elValorUSD.textContent = this.formatarMoeda(usdConvertido, 'USD');
        this.elValorEUR.textContent = this.formatarMoeda(eurConvertido, 'EUR');
        this.elValorBTC.textContent = this.formatarMoeda(btcConvertido, 'BTC', 8);
    }
  /*Formatação de Moeda*/
    private formatarMoeda(valor: number, moeda: string, casasDecimais: number = 2): string {
        if (isNaN(valor) || !isFinite(valor)) return '--';

        const localidades: { [key: string]: string } = {
            'BRL': 'pt-BR',
            'USD': 'en-US',
            'EUR': 'de-DE',
            'BTC': 'en-US'
        };

        const simbolos: { [key: string]: string } = {
            'BTC': '₿ '
        };

        if (moeda === 'BTC') {
            return simbolos.BTC + valor.toLocaleString('en-US', {
                minimumFractionDigits: casasDecimais,
                maximumFractionDigits: casasDecimais
            });
        }

        return new Intl.NumberFormat(localidades[moeda] || 'pt-BR', {
            style: 'currency',
            currency: moeda,
            minimumFractionDigits: casasDecimais,
            maximumFractionDigits: casasDecimais
        }).format(valor);
    }

    private atualizarHorario() {
        const agora = new Date();
        this.elUltimaAtualizacao.textContent = agora.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    private mostrarErro() {
        this.elErro.classList.remove('hidden');
    }

    private esconderErro() {
        this.elErro.classList.add('hidden');
    }
}

// Inicializa a aplicação
new ConversorMoedas();
