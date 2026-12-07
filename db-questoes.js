// Banco de Módulos e Casos Práticos (Padrão FGV — Direito e Processo do Trabalho)
// Revisão jurídica: CF/88, CLT (após Lei 13.467/2017), CPC/2015, Súmulas e OJs do TST.

window.OAB_MODULOS = [
  { id: 1, titulo: "1. Identificação e cabimento das peças", categoria: "Peças Processuais", descricao: "Análise do momento processual, natureza da decisão e medida cabível." },
  { id: 2, titulo: "2. Reclamação Trabalhista", categoria: "Peças Processuais", descricao: "Petição inicial, ritos, pedidos líquidos (art. 840, § 1º, CLT) e tutelas." },
  { id: 3, titulo: "3. Contestação", categoria: "Peças Processuais", descricao: "Preliminares, prejudiciais de mérito, defesa direta/indireta e reconvenção." },
  { id: 4, titulo: "4. Recurso Ordinário", categoria: "Recursos", descricao: "Cabimento contra sentenças e decisões terminativas, preparo e efeito devolutivo." },
  { id: 5, titulo: "5. Agravo de Petição", categoria: "Recursos", descricao: "Recurso na execução, delimitação justificada de matérias e valores." },
  { id: 6, titulo: "6. Embargos de Terceiro", categoria: "Ações Autônomas", descricao: "Defesa da posse/propriedade de quem não é parte na execução (art. 674 CPC)." },
  { id: 7, titulo: "7. Embargos de Declaração", categoria: "Recursos", descricao: "Omissão, contradição, obscuridade, erro material e efeito modificativo." },
  { id: 8, titulo: "8. Mandado de Segurança e ações autônomas", categoria: "Ações Autônomas", descricao: "Direito líquido e certo contra ato ilegal sem recurso imediato, Ação Rescisória." },
  { id: 9, titulo: "9. Execução Trabalhista", categoria: "Execução", descricao: "Liquidação, penhora, impenhorabilidade, IDPJ e embargos à execução." },
  { id: 10, titulo: "10. Audiência e produção de provas", categoria: "Processo do Trabalho", descricao: "Revelia, confissão ficta, distribuição dinâmica do ônus da prova e preclusão." },
  { id: 11, titulo: "11. Direito Individual do Trabalho", categoria: "Direito Material", descricao: "Jornada, adicionais, estabilidade, rescisão indireta, justa causa e terceirização." },
  { id: 12, titulo: "12. Direito Coletivo do Trabalho", categoria: "Direito Material", descricao: "Negociação coletiva, ultratividade, prevalência do negociado (art. 611-A CLT) e greve." },
  { id: 13, titulo: "13. Procedimentos e recursos", categoria: "Recursos", descricao: "Rito sumaríssimo, recurso de revista, transcendência e agravo de instrumento." },
  { id: 14, titulo: "14. Questões discursivas", categoria: "Discursivas", descricao: "Treino dirigido de respostas analíticas com silogismo jurídico completo." },
  { id: 15, titulo: "15. Simulados completos", categoria: "Simulados", descricao: "Treinamento integral no formato oficial da 2ª fase FGV (Peça + 4 questões)." }
];

window.OAB_QUESTOES_PECAS = [
  {
    id: "QP-01",
    moduloId: 1,
    materia: "Processo do Trabalho",
    pecaTipo: "Mandado de Segurança",
    nivel: "extremo",
    teseChave: "Tutela provisória concedida antes da sentença — irrecorribilidade imediata das interlocutórias (Súmula 414, II, TST)",
    enunciado: "Em reclamação trabalhista pelo rito ordinário tramitando na 4ª Vara do Trabalho de Campinas/SP, o reclamante postulou tutela provisória de urgência para sua imediata reintegração ao emprego, alegando ser dirigente sindical suplente dispensado sem inquérito judicial. Antes mesmo da audiência e da prolação da sentença, o Juiz do Trabalho deferiu liminarmente a reintegração imediata, fixando multa diária de R$ 1.000,00. A empresa empregadora procura você, como advogado(a), 15 dias após a intimação da decisão liminar, informando que o processo ainda aguarda instrução e sentença. Qual a medida processual cabível para impugnar imediatamente a decisão?",
    alternativas: [
      { letra: "A", texto: "Mandado de Segurança, endereçado ao Tribunal Regional do Trabalho da 15ª Região, no prazo decadencial de 120 dias." },
      { letra: "B", texto: "Agravo de Instrumento, endereçado ao Juiz da 4ª Vara do Trabalho de Campinas/SP, no prazo de 8 dias úteis." },
      { letra: "C", texto: "Recurso Ordinário imediato, com pedido de efeito suspensivo, no prazo de 8 dias úteis." },
      { letra: "D", texto: "Correição Parcial, dirigida ao Corregedor-Geral da Justiça do Trabalho, no prazo de 5 dias." }
    ],
    correta: "A",
    explicacao: {
      pecaCorreta: "Mandado de Segurança (com pedido de liminar).",
      fatoDeterminante: "A tutela provisória foi concedida ANTES da sentença (decisão interlocutória) e o enunciado destaca que a empresa procurou o advogado 15 dias após a intimação, quando o processo ainda aguarda instrução. No Processo do Trabalho, decisões interlocutórias não são recorríveis de imediato (art. 893, § 1º, da CLT), atraindo o cabimento do Mandado de Segurança contra ato judicial violador de direito líquido e certo.",
      porQueErradas: "B) Incorreta: no Processo do Trabalho, o Agravo de Instrumento serve exclusivamente para destrancar recurso denegado (art. 897, 'b', da CLT), não cabendo contra interlocutórias como no CPC.\nC) Incorreta: o Recurso Ordinário só cabe contra sentença ou decisão terminativa (art. 895, I, da CLT); ademais, já transcorreram 15 dias (prazo recursal de 8 dias estaria esgotado).\nD) Incorreta: a Correição Parcial visa corrigir erros procedimentais/tumulto processual (error in procedendo) na ausência de recurso, e a competência seria do Corregedor Regional do TRT da 15ª Região, não do CGJT; além disso, havendo lesão a direito líquido e certo por tutela antecipada antes da sentença, a Súmula 414, II, do TST expressamente aponta o Mandado de Segurança.",
      fundamentoLegal: "Art. 5º, LXIX, da CF/88; Lei nº 12.016/2009 (arts. 1º e 23); Art. 893, § 1º, da CLT; Súmula 414, item II, do TST.",
      prazo: "120 dias corridos (prazo decadencial), contados da ciência do ato impugnado (art. 23 da Lei nº 12.016/2009).",
      competenciaEnderecamento: "Competência originária do Tribunal Regional do Trabalho da 15ª Região (Excelentíssimo Senhor Doutor Desembargador Presidente do Egrégio Tribunal Regional do Trabalho da 15ª Região).",
      requisitosEspecificos: "Indicação da autoridade coatora (Juiz Titular da 4ª Vara do Trabalho de Campinas/SP) e da pessoa jurídica interessada (União), indicação do litisconsorte passivo necessário (reclamante beneficiado pela liminar — Súmula 415 do TST), prova pré-constituída (documental, sem dilação probatória), pedido de liminar (art. 7º, III, Lei 12.016/2009) e valor da causa."
    }
  },
  {
    id: "QP-02",
    moduloId: 5,
    materia: "Execução Trabalhista",
    pecaTipo: "Agravo de Petição",
    nivel: "avancado",
    teseChave: "Decisão definitiva em Embargos à Execução / Impugnação à Sentença de Liquidação e delimitação de matérias e valores",
    enunciado: "Em fase de cumprimento de sentença trabalhista perante a 2ª Vara do Trabalho de Belo Horizonte/MG, após a garantia integral do juízo por depósito judicial, a executada opôs Embargos à Execução sustentando excesso de execução nos cálculos de horas extras e aplicação indevida do índice de correção monetária. O Juiz do Trabalho julgou totalmente improcedentes os Embargos à Execução, mantendo a conta homologada de R$ 145.000,00 (sendo R$ 110.000,00 incontroversos e R$ 35.000,00 objeto da controvérsia). Intimada há 3 dias, a empresa deseja reformar a decisão no Tribunal. Qual a medida cabível?",
    alternativas: [
      { letra: "A", texto: "Agravo de Petição, no prazo de 8 dias úteis, com delimitação justificada das matérias e dos valores impugnados." },
      { letra: "B", texto: "Recurso Ordinário, no prazo de 8 dias úteis, acompanhado de novo depósito recursal." },
      { letra: "C", texto: "Agravo de Instrumento, no prazo de 8 dias úteis, instruído com as peças obrigatórias do art. 897, § 5º, da CLT." },
      { letra: "D", texto: "Novos Embargos à Execução, no prazo de 5 dias, dirigidos ao próprio Juízo da execução." }
    ],
    correta: "A",
    explicacao: {
      pecaCorreta: "Agravo de Petição.",
      fatoDeterminante: "Trata-se de decisão definitiva proferida pelo Juiz do Trabalho no julgamento de incidente na fase de execução (Embargos à Execução), dentro do prazo de 8 dias úteis (intimada há 3 dias).",
      porQueErradas: "B) Incorreta: Recurso Ordinário é cabível na fase de conhecimento (art. 895 da CLT), não contra decisão de Embargos à Execução.\nC) Incorreta: Agravo de Instrumento destina-se apenas a destrancar recurso cujo seguimento foi denegado pelo juízo a quo (art. 897, 'b', CLT).\nD) Incorreta: já houve oposição e julgamento dos Embargos à Execução; opor novos embargos configuraria preclusão consumativa e erro grosseiro.",
      fundamentoLegal: "Art. 897, alínea 'a', e § 1º, da CLT; Súmula 416 do TST.",
      prazo: "8 dias úteis (art. 897, caput, c/c art. 775 da CLT).",
      competenciaEnderecamento: "Interposição perante o Juízo da 2ª Vara do Trabalho de Belo Horizonte/MG (juízo de admissibilidade a quo) e razões dirigidas ao Tribunal Regional do Trabalho da 3ª Região (juízo ad quem).",
      requisitosEspecificos: "Requisito específico de admissibilidade previsto no art. 897, § 1º, da CLT: delimitação justificada das matérias e dos valores impugnados (R$ 35.000,00 controvertidos), permitindo a execução imediata da parte remanescente incontroversa (R$ 110.000,00). Dispensa novo depósito recursal quando o juízo já está integralmente garantido (Súmula 128, II, do TST), observando-se as custas na execução (art. 789-A da CLT)."
    }
  },
  {
    id: "QP-03",
    moduloId: 6,
    materia: "Ações Autônomas",
    pecaTipo: "Embargos de Terceiro",
    nivel: "extremo",
    teseChave: "Penhora de bem de sócio retirante há mais de 2 anos ou de terceiro estranho à lide sem inclusão no polo passivo (art. 674 CPC)",
    enunciado: "Mariana adquiriu um apartamento residencial de Carlos em janeiro de 2023, lavrando escritura pública e registrando-a no Cartório de Registro de Imóveis competente no mesmo mês. Em outubro de 2026, Mariana foi surpreendida com a averbação de penhora sobre o referido imóvel, determinada pelo Juízo da 10ª Vara do Trabalho de Curitiba/PR nos autos de execução movida por João contra a empresa 'Alfa Serviços Ltda.', da qual Carlos era sócio. Mariana nunca foi sócia da empresa executada, não integrou a relação processual na fase de conhecimento nem foi incluída em incidente de desconsideração da personalidade jurídica. Qual a medida judicial cabível para desconstituir a constrição?",
    alternativas: [
      { letra: "A", texto: "Embargos de Terceiro, distribuídos por dependência ao Juízo da 10ª Vara do Trabalho de Curitiba/PR." },
      { letra: "B", texto: "Embargos à Execução, no prazo de 5 dias contados da ciência da penhora, nos próprios autos principais." },
      { letra: "C", texto: "Agravo de Petição, dirigido diretamente ao TRT da 9ª Região, no prazo de 8 dias úteis." },
      { letra: "D", texto: "Ação Rescisória, no prazo de 2 anos, visando desconstituir a sentença condenatória." }
    ],
    correta: "A",
    explicacao: {
      pecaCorreta: "Embargos de Terceiro.",
      fatoDeterminante: "Mariana não é parte no processo (nem foi incluída no polo passivo por IDPJ), é proprietária legítima de bem imóvel adquirido e registrado anos antes da constrição, e sofreu turbação/esbulho judicial por ato de penhora.",
      porQueErradas: "B) Incorreta: Embargos à Execução (art. 884 da CLT) são privativos do executado que integra o polo passivo da execução.\nC) Incorreta: terceiro estranho à lide não interpõe diretamente Agravo de Petição contra o ato de penhora sem antes provocar o juízo de 1º grau via Embargos de Terceiro (sob pena de supressão de instância).\nD) Incorreta: a sentença condenatória não atingiu Mariana; o vício reside apenas no ato constritivo executório sobre patrimônio de terceiro.",
      fundamentoLegal: "Art. 674, caput e § 1º, arts. 675 a 681 do CPC/2015, aplicados subsidiariamente ao Processo do Trabalho por força do art. 769 e art. 889 da CLT.",
      prazo: "Na fase de execução, até 5 dias depois da adjudicação, da alienação por iniciativa particular ou da arrematação, mas sempre antes da assinatura da respectiva carta (art. 675 do CPC).",
      competenciaEnderecamento: "Juízo da 10ª Vara do Trabalho de Curitiba/PR, distribuídos por dependência ao processo principal em que emanou a ordem de constrição (art. 676 do CPC).",
      requisitosEspecificos: "Comprovação sumária da posse ou propriedade (matrícula atualizada do imóvel), prova da constrição judicial (auto/termo de penhora), pedido de liminar para suspensão das medidas constritivas sobre o bem (art. 678 do CPC), citação do embargado (exequente João, e, se houver indicação do bem pelo executado, também deste — art. 677, § 4º, CPC) e atribuição de valor da causa."
    }
  },
  {
    id: "QP-04",
    moduloId: 4,
    materia: "Recursos",
    pecaTipo: "Recurso Ordinário",
    nivel: "intermediario",
    teseChave: "Sentença de mérito ou terminativa proferida por Vara do Trabalho (art. 895, I, da CLT)",
    enunciado: "Em reclamação trabalhista movida por Pedro contra 'Beta Comércio S.A.' perante a 1ª Vara do Trabalho de Salvador/BA, o Juiz proferiu sentença julgando parcialmente procedentes os pedidos, condenando a reclamada ao pagamento de horas extras e intervalo intrajornada, além de honorários sucumbenciais de 10%. A sentença foi publicada no DEJT há 4 dias úteis e não apresenta omissão, contradição ou obscuridade. A empresa pretende rediscutir a valoração da prova testemunhal e a base de cálculo das horas extras. Qual a peça processual cabível?",
    alternativas: [
      { letra: "A", texto: "Recurso Ordinário, no prazo de 8 dias úteis, com comprovação do recolhimento de custas e depósito recursal." },
      { letra: "B", texto: "Embargos de Declaração, no prazo de 5 dias úteis, para reexame da prova testemunhal." },
      { letra: "C", texto: "Recurso de Revista, no prazo de 8 dias úteis, dirigido ao Tribunal Superior do Trabalho." },
      { letra: "D", texto: "Apelação Cível, aplicada subsidiariamente nos termos do art. 769 da CLT, no prazo de 15 dias úteis." }
    ],
    correta: "A",
    explicacao: {
      pecaCorreta: "Recurso Ordinário.",
      fatoDeterminante: "Trata-se de sentença definitiva proferida por Vara do Trabalho em fase de conhecimento, sem vícios de omissão/contradição/obscuridade, buscando a parte a reforma do mérito e reexame de fatos e provas.",
      porQueErradas: "B) Incorreta: Embargos de Declaração (art. 897-A da CLT) não se prestam à rediscussão da valoração da prova quando ausentes os vícios legais.\nC) Incorreta: Recurso de Revista (art. 896 da CLT) só cabe contra acórdão de TRT proferido em Recurso Ordinário, jamais diretamente contra sentença de 1º grau (princípio da unirrecorribilidade e esgotamento de instância).\nD) Incorreta: não há omissão na CLT que justifique a Apelação do CPC, pois o Recurso Ordinário é o recurso próprio previsto no art. 895, I, da CLT.",
      fundamentoLegal: "Art. 895, inciso I, da CLT; art. 789, § 1º, e art. 899, §§ 1º e 4º, da CLT; Súmula 245 do TST.",
      prazo: "8 dias úteis (art. 895, I, c/c art. 775 da CLT).",
      competenciaEnderecamento: "Petição de interposição dirigida ao Juiz da 1ª Vara do Trabalho de Salvador/BA e razões recursais dirigidas ao Tribunal Regional do Trabalho da 5ª Região.",
      requisitosEspecificos: "Demonstração do preenchimento dos pressupostos extrínsecos de admissibilidade: tempestividade (8 dias úteis), regularidade de representação e preparo (custas processuais de 2% sobre o valor da condenação via GRU e depósito recursal via guia judicial/seguro-garantia ou fiança bancária — art. 899, § 11, da CLT — dentro do prazo alusivo ao recurso, conforme Súmula 245 do TST)."
    }
  },
  {
    id: "QP-05",
    moduloId: 3,
    materia: "Peças Processuais",
    pecaTipo: "Contestação",
    nivel: "avancado",
    teseChave: "Defesa trabalhista, exceção de incompetência territorial (art. 800 CLT) vs. preliminares e prejudiciais de mérito",
    enunciado: "Lucas ajuizou reclamação trabalhista em 10/11/2026 perante a 3ª Vara do Trabalho de Recife/PE (seu atual domicílio), pleiteando horas extras e adicional de periculosidade relativos a contrato de trabalho integralmente prestado e rescindido em Fortaleza/CE, local onde também foi contratado e onde se situa a única sede da empregadora 'Omega Engenharia Ltda.'. A empresa recebeu a notificação inicial há 2 dias e a audiência una está designada para daqui a 30 dias. Caso a empresa queira impugnar especificamente o juízo escolhido pelo autor antes mesmo da audiência, qual peça deve apresentar e em qual prazo?",
    alternativas: [
      { letra: "A", texto: "Exceção de Incompetência Territorial, em peça apartada, no prazo de 5 dias a contar da notificação, antes da audiência." },
      { letra: "B", texto: "Contestação, arguindo preliminar de incompetência relativa, a ser protocolada exclusivamente em audiência." },
      { letra: "C", texto: "Conflito Negativo de Competência, dirigido ao Superior Tribunal de Justiça, no prazo de 8 dias." },
      { letra: "D", texto: "Exceção de Pré-Executividade, no prazo de 5 dias úteis, requerendo a extinção do feito sem resolução do mérito." }
    ],
    correta: "A",
    explicacao: {
      pecaCorreta: "Exceção de Incompetência Territorial (art. 800 da CLT).",
      fatoDeterminante: "O reclamante ajuizou a ação em seu domicílio atual (Recife/PE), fora do local da prestação dos serviços e da contratação (Fortaleza/CE — art. 651 da CLT), e a ré recebeu a notificação há apenas 2 dias (dentro do quinquídio legal específico instaurado pela Reforma Trabalhista).",
      porQueErradas: "B) Incorreta: após a Lei nº 13.467/2017, a incompetência territorial não é mais arguida como preliminar de contestação em audiência, mas sim por meio de exceção em peça apartada no prazo de 5 dias a contar da notificação (art. 800, caput, da CLT).\nC) Incorreta: não há dois juízos declarando-se incompetentes para configurar conflito negativo (art. 804 da CLT).\nD) Incorreta: Exceção de Pré-Executividade é incidente da fase de execução para matérias de ordem pública comprováveis de plano, sem relação com competência territorial na fase de conhecimento.",
      fundamentoLegal: "Art. 651, caput, e art. 800, caput e §§ 1º a 4º, da CLT.",
      prazo: "5 dias a contar da notificação (art. 800, caput, da CLT).",
      competenciaEnderecamento: "Juízo da 3ª Vara do Trabalho de Recife/PE (juízo reputado incompetente, que suspenderá o processo e abrirá vista ao excepto por 5 dias).",
      requisitosEspecificos: "Apresentação em peça apartada com sinalização da existência da exceção, indicação do juízo competente (Vara do Trabalho de Fortaleza/CE — local da contratação e prestação dos serviços, conforme art. 651 da CLT), requerimento de suspensão imediata do processo e da audiência designada até a decisão do incidente (art. 800, § 1º, CLT)."
    }
  },
  {
    id: "QP-06",
    moduloId: 7,
    materia: "Recursos",
    pecaTipo: "Embargos de Declaração",
    nivel: "extremo",
    teseChave: "Omissão no julgado quanto a pedido expresso e efeito modificativo (art. 897-A da CLT e Súmula 278 do TST)",
    enunciado: "Na sentença proferida pela 5ª Vara do Trabalho de Porto Alegre/RS, o magistrado analisou e julgou improcedente o pedido de horas extras, mas deixou de apreciar integralmente o pedido autônomo de indenização por danos morais decorrente de revista íntima abusiva, bem como não se manifestou sobre a prescrição quinquenal expressamente arguida pela reclamada em contestação. Publicada a sentença há 2 dias úteis, qual a medida processual indispensável para sanar o vício e evitar preclusão, inclusive para fins de prequestionamento?",
    alternativas: [
      { letra: "A", texto: "Embargos de Declaração, no prazo de 5 dias úteis, dirigidos ao próprio Juízo da 5ª Vara do Trabalho de Porto Alegre/RS." },
      { letra: "B", texto: "Recurso Ordinário adesivo, no prazo de 8 dias úteis, diretamente ao TRT da 4ª Região." },
      { letra: "C", texto: "Agravo Interno, no prazo de 8 dias úteis, pedindo a anulação da sentença por negativa de prestação jurisdicional." },
      { letra: "D", texto: "Pedido de Reconsideração, sem prazo legal definido, que suspende o prazo do Recurso Ordinário." }
    ],
    correta: "A",
    explicacao: {
      pecaCorreta: "Embargos de Declaração (com eventual efeito modificativo).",
      fatoDeterminante: "A sentença foi omissa quanto a pedido formulado na inicial (danos morais) e quanto a prejudicial de mérito arguida na defesa (prescrição quinquenal), e a publicação ocorreu há apenas 2 dias úteis.",
      porQueErradas: "B) Incorreta: a omissão do juízo de 1º grau deve ser sanada primeiro via Embargos de Declaração (Súmula 297 do TST para fins de prequestionamento e art. 8