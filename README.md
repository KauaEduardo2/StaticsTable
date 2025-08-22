# Aplicativo Calcula Tabela de Frequências e Gráficos

## Descrição do Projeto

Este é um aplicativo web desenvolvido em JavaScript puro que permite calcular e visualizar distribuições de frequência estatísticas. A aplicação foi criada para atender aos requisitos de uma atividade acadêmica que solicita o desenvolvimento de um sistema para processar dados de vagas de desenvolvedores em empresas e gerar tabelas de frequência com gráficos.

## Funcionalidades Implementadas

### 1. Entrada de Dados
- Interface intuitiva para inserção de dados numéricos
- Aceita valores separados por vírgula ou espaços
- Validação automática de dados numéricos
- Exemplo pré-definido para demonstração

### 2. Tabela de Entrada
- Exibe os dados inseridos ordenados crescentemente
- Numeração sequencial (índice i)
- Apresentação clara e organizada

### 3. Distribuição de Frequência
- **Frequência Absoluta (Fa)**: Conta quantas vezes cada valor aparece
- **Frequência Acumulada (Fa A)**: Soma progressiva das frequências absolutas
- **Frequência Relativa (FR)**: Proporção de cada valor em relação ao total (em %)
- **Frequência Relativa Acumulada (FRA)**: Soma progressiva das frequências relativas

### 4. Classes de Distribuição (Regra de Sturges)
- Cálculo automático do número de classes usando a fórmula de Sturges: k = 1 + 3.322 × log₁₀(n)
- Determinação da amplitude das classes
- Agrupamento dos dados em intervalos
- Cálculo das frequências para cada classe

### 5. Visualização Gráfica
- **Gráfico de Barras**: Frequência absoluta por valor
- **Gráfico de Rosca**: Frequência relativa em porcentagem
- Gráficos interativos e responsivos
- Cores diferenciadas para melhor visualização

## Tecnologias Utilizadas

### Frontend
- **HTML5**: Estrutura semântica da aplicação
- **CSS3**: Estilização moderna com gradientes e animações
- **JavaScript ES6+**: Lógica de programação orientada a objetos
- **Chart.js**: Biblioteca para criação de gráficos interativos

### Bibliotecas Externas
- **Chart.js v3.x**: Para renderização de gráficos responsivos
- CDN do jsDelivr para carregamento otimizado

## Arquitetura do Código

### Estrutura de Arquivos
```
StaticsTable/
├── index.html          # Interface principal
├── styles.css          # Estilos e layout
├── script.js           # Lógica da aplicação
└── README.md           # Documentação
```

### Classe Principal: EstatisticasApp

A aplicação é construída usando programação orientada a objetos com uma classe principal que gerencia todo o funcionamento:

#### Propriedades da Classe
- `data`: Array com os dados de entrada
- `frequencyData`: Array com os cálculos de frequência
- `classData`: Array com os dados agrupados em classes
- `charts`: Objeto para gerenciar os gráficos

#### Métodos Principais

1. **parseInputData()**
   - Converte a string de entrada em array de números
   - Remove espaços e caracteres inválidos
   - Filtra apenas valores numéricos válidos

2. **calculateFrequencyDistribution()**
   - Ordena os dados crescentemente
   - Identifica valores únicos
   - Calcula frequência absoluta para cada valor
   - Computa frequências acumuladas e relativas

3. **calculateClassDistribution()**
   - Aplica a regra de Sturges para determinar número de classes
   - Calcula amplitude das classes
   - Agrupa dados em intervalos
   - Calcula frequências para cada classe

4. **displayTables()**
   - Gera HTML dinâmico para as tabelas
   - Formata dados com precisão decimal
   - Adiciona linhas de totalização

5. **createCharts()**
   - Configura gráficos usando Chart.js
   - Define cores, legendas e interatividade
   - Gerencia destruição e recriação de gráficos

## Algoritmos Implementados

### Regra de Sturges
```javascript
k = Math.ceil(1 + 3.322 * Math.log10(n))
```
Onde:
- `k` = número de classes
- `n` = número total de observações

### Cálculo de Frequências
- **Frequência Absoluta**: Contagem direta de ocorrências
- **Frequência Acumulada**: Soma progressiva Fa(i) = Fa(i-1) + Fa(i)
- **Frequência Relativa**: FR = (Fa / Total) × 100
- **Frequência Relativa Acumulada**: FRA(i) = FRA(i-1) + FR(i)

### Agrupamento em Classes
- **Amplitude Total**: R = Valor Máximo - Valor Mínimo
- **Amplitude da Classe**: h = R / k
- **Limites das Classes**: [min + (i × h), min + ((i+1) × h) - 1]

## Interface do Usuário

### Design Responsivo
- Layout adaptável para diferentes tamanhos de tela
- Grid system flexível para tabelas e gráficos
- Cores modernas com gradientes e transparências

### Interatividade
- Botões com efeitos hover
- Validação em tempo real
- Atalhos de teclado (Ctrl+Enter para processar)
- Feedback visual para ações do usuário

### Organização Visual
- Seções bem definidas para entrada, tabelas e gráficos
- Cabeçalhos coloridos nas tabelas
- Linhas alternadas para melhor legibilidade
- Gráficos com legendas e tooltips informativos

## Como Usar a Aplicação

### 1. Inserção de Dados
- Digite os valores numéricos no campo de texto
- Separe os valores por vírgula ou espaço
- Exemplo: `23, 23, 25, 25, 26, 29, 34, 34, 48, 100`

### 2. Processamento
- Clique no botão "Processar Dados"
- Ou use Ctrl+Enter para processar rapidamente
- A aplicação validará e processará automaticamente

### 3. Visualização dos Resultados
- **Tabela de Entrada**: Dados ordenados com numeração
- **Distribuição de Frequência**: Cálculos completos de Fa, Fa A, FR e FRA
- **Classes de Distribuição**: Agrupamento usando regra de Sturges
- **Gráficos**: Visualização interativa dos dados

### 4. Limpeza
- Use o botão "Limpar" para resetar todos os dados
- Permite nova entrada de dados

## Exemplo de Saída

Para os dados de exemplo `23, 23, 25, 25, 26, 29, 34, 34, 48, 100`:

### Tabela de Frequência
| VAGAS | Fa | Fa Acumulada | FR (%) | FRA (%) |
|-------|----|--------------|--------|---------|
| 23    | 2  | 2            | 20.0   | 20.0    |
| 25    | 2  | 4            | 20.0   | 40.0    |
| 26    | 1  | 5            | 10.0   | 50.0    |
| 29    | 1  | 6            | 10.0   | 60.0    |
| 34    | 2  | 8            | 20.0   | 80.0    |
| 48    | 1  | 9            | 10.0   | 90.0    |
| 100   | 1  | 10           | 10.0   | 100.0   |

## Execução da Aplicação

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexão com internet (para carregar Chart.js via CDN)

### Como Executar
1. Clone ou baixe os arquivos do projeto
2. Abra o arquivo `index.html` em qualquer navegador
3. A aplicação carregará automaticamente
4. Insira dados e clique em "Processar Dados"

### Estrutura de Execução
- Não requer servidor web
- Funciona completamente no lado do cliente
- Carregamento instantâneo
- Processamento em tempo real

## Características Técnicas

### Performance
- Processamento otimizado com algoritmos eficientes
- Renderização rápida de tabelas e gráficos
- Gerenciamento de memória para gráficos

### Compatibilidade
- Funciona em todos os navegadores modernos
- Design responsivo para dispositivos móveis
- Interface acessível e intuitiva

### Manutenibilidade
- Código modular e bem estruturado
- Separação clara entre lógica e apresentação
- Fácil extensão para novas funcionalidades

## Conclusão

Esta aplicação demonstra a implementação completa de conceitos estatísticos fundamentais em uma interface web moderna e interativa. O código foi desenvolvido seguindo boas práticas de programação, com foco na usabilidade e na precisão dos cálculos estatísticos.

A aplicação atende completamente aos requisitos solicitados:
- ✅ Interface visual em JavaScript
- ✅ Leitura e ordenação de dados
- ✅ Cálculo de distribuição de frequência
- ✅ Implementação da regra de Sturges
- ✅ Visualização gráfica dos resultados
