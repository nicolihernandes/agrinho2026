function consultarIA() {

    const pergunta =
        document.getElementById("pergunta")
        .value
        .toLowerCase()
        .trim();

    let resposta = "";

    if (
        pergunta.includes("irrigação") ||
        pergunta.includes("agua")
    ) {

        resposta =
        "<strong>Irrigação eficiente:</strong><br><br>" +
        "Utilize sistemas de gotejamento, sensores de umidade e irrigação programada. " +
        "Essas práticas reduzem o consumo de água, energia e custos operacionais.";

    } else if (
        pergunta.includes("solo")
    ) {

        resposta =
        "<strong>Conservação do solo:</strong><br><br>" +
        "O plantio direto, a cobertura vegetal e a rotação de culturas ajudam a reduzir a erosão, " +
        "melhoram a fertilidade e diminuem gastos com correção do solo.";

    } else if (
        pergunta.includes("adubo") ||
        pergunta.includes("fertilizante")
    ) {

        resposta =
        "<strong>Uso racional de fertilizantes:</strong><br><br>" +
        "A análise de solo permite aplicar nutrientes apenas quando necessário, " +
        "reduzindo custos e aumentando a eficiência produtiva.";

    } else if (
        pergunta.includes("mata") ||
        pergunta.includes("floresta") ||
        pergunta.includes("reserva")
    ) {

        resposta =
        "<strong>Preservação ambiental:</strong><br><br>" +
        "A manutenção de matas ciliares e reservas legais protege os recursos hídricos, " +
        "melhora a biodiversidade e contribui para a sustentabilidade da propriedade.";

    } else if (
        pergunta.includes("lucro") ||
        pergunta.includes("renda") ||
        pergunta.includes("rentabilidade")
    ) {

        resposta =
        "<strong>Rentabilidade sustentável:</strong><br><br>" +
        "Diversificação de culturas, redução de desperdícios e integração lavoura-pecuária " +
        "são estratégias que podem aumentar a renda e reduzir riscos produtivos.";

    } else {

        resposta =
        "<strong>Assistente Sustentável:</strong><br><br>" +
        "Faça perguntas relacionadas a solo, irrigação, fertilizantes, recuperação ambiental, " +
        "biodiversidade, produtividade ou rentabilidade agrícola.";
    }

    document.getElementById("respostaIA").innerHTML = resposta;
}
