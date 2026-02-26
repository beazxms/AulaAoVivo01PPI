import express from 'express';

const host = '0.0.0.0';
const porta = 3000;
const server = express();

server.get('/', (req, res) => {
    // Extração dos dados da URL (Query Params)
    const { idade, sexo, salario_base, anoContratacao, matricula } = req.query;

    // Exemplo
    if (!idade || !sexo || !salario_base || !anoContratacao || !matricula) {
        return res.send(`
            <html>
                <head><title>Instruções</title></head>
                <body style="font-family: sans-serif; padding: 20px;">
                    <h1>Reajuste Salarial</h1>
                    <p>Informe os dados na URL seguindo o exemplo abaixo:</p>
                    <code style="background: #eee; padding: 10px; display: block;">
                        http://localhost:3000/?idade=25&sexo=M&salario_base=2000&anoContratacao=2014&matricula=12345
                    </code>
                    <script>
                        window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
                    </script>
                    <script defer src="/_vercel/speed-insights/script.js"></script>
                </body>
            </html>
        `);
    }

    //Conversão e Validação dos dados
    const nIdade = parseInt(idade);
    const nSalario = parseFloat(salario_base);
    const nAno = parseInt(anoContratacao);
    const nMatricula = parseInt(matricula);
    const anoAtual = 2026;
    const tempoCasa = anoAtual - nAno;

    if (nIdade <= 18 || isNaN(nSalario) || nAno <= 1960 || nMatricula <= 0) {
        return res.send(`
            <html>
                <head><title>Erro</title></head>
                <body style="font-family: sans-serif; padding: 20px;">
                    <h1>Erro: Dados inválidos! Verifique idade (>18), ano (>1960) e matrícula (>0).</h1>
                    <script>
                        window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
                    </script>
                    <script defer src="/_vercel/speed-insights/script.js"></script>
                </body>
            </html>
        `);
    }

    //Tabela de Reajuste
    let reajustePercentual = 0;
    let valorFixo = 0;

    // FAIXA 18 - 39
    if (nIdade >= 18 && nIdade <= 39) {
        if (sexo.toUpperCase() === 'M') {
            reajustePercentual = 0.10;
            valorFixo = (tempoCasa > 10) ? 17.00 : -10.00;
        } else {
            reajustePercentual = 0.08;
            valorFixo = (tempoCasa > 10) ? 16.00 : -11.00;
        }
    }
    // FAIXA 40 - 69
    else if (nIdade >= 40 && nIdade <= 69) {
        if (sexo.toUpperCase() === 'M') {
            reajustePercentual = 0.08;
            valorFixo = (tempoCasa > 10) ? 15.00 : -5.00;
        } else {
            reajustePercentual = 0.10;
            valorFixo = (tempoCasa > 10) ? 14.00 : -7.00;
        }
    }
    // FAIXA 70 - 99
    else if (nIdade >= 70 && nIdade <= 99) {
        if (sexo.toUpperCase() === 'M') {
            reajustePercentual = 0.15;
            valorFixo = (tempoCasa > 10) ? 13.00 : -15.00;
        } else {
            reajustePercentual = 0.17;
            valorFixo = (tempoCasa > 10) ? 12.00 : -17.00;
        }
    }

    // Cálculo Final
    const salarioReajustado = (nSalario * (1 + reajustePercentual)) + valorFixo;

    res.send(`
        <html>
            <head>
                <title>Resultado do Reajuste</title>
                <style>
                    body { font-family: Arial; padding: 40px; line-height: 1.6; }
                    .destaque { color: #2ecc71; font-size: 2em; font-weight: bold; background: #f9f9f9; padding: 10px; border-radius: 8px; }
                    .info { color: #555; margin-bottom: 20px; }
                </style>
            </head>
            <body>
                <h1>Cálculo de Reajuste Concluído</h1>
                <div class="info">
                    <p><b>Matrícula:</b> ${nMatricula}</p>
                    <p><b>Idade:</b> ${nIdade} anos | <b>Sexo:</b> ${sexo.toUpperCase()}</p>
                    <p><b>Salário Base:</b> R$ ${nSalario.toFixed(2)}</p>
                    <p><b>Ano de Contratação:</b> ${nAno} (${tempoCasa} anos de empresa)</p>
                </div>
                <hr>
                <p>Salário Reajustado:</p>
                <div class="destaque">R$ ${salarioReajustado.toFixed(2)}</div>
                <script>
                    window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
                </script>
                <script defer src="/_vercel/speed-insights/script.js"></script>
            </body>
        </html>
    `);
});

server.listen(porta, host, () => {
    console.log(`Servidor escutando em http://${host}:${porta}`);
});
