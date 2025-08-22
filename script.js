class EstatisticasApp {
    constructor() {
        this.data = [];
        this.frequencyData = [];
        this.classData = [];
        this.charts = {};
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        document.getElementById('processBtn').addEventListener('click', () => this.processData());
        document.getElementById('clearBtn').addEventListener('click', () => this.clearAll());
        document.getElementById('dataInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                this.processData();
            }
        });
    }

    parseInputData() {
        const input = document.getElementById('dataInput').value;
        const numbers = input.split(/[,\s]+/).map(num => parseFloat(num.trim())).filter(num => !isNaN(num));
        return numbers;
    }

    processData() {
        this.data = this.parseInputData();
        
        if (this.data.length === 0) {
            alert('Por favor, insira dados válidos!');
            return;
        }

        this.calculateFrequencyDistribution();
        this.calculateClassDistribution();
        this.displayTables();
        this.createCharts();
    }

    calculateFrequencyDistribution() {
        const sortedData = [...this.data].sort((a, b) => a - b);
        const uniqueValues = [...new Set(sortedData)];
        
        this.frequencyData = uniqueValues.map(value => {
            const frequency = this.data.filter(item => item === value).length;
            return {
                value: value,
                frequency: frequency
            };
        });

        let accumulatedFrequency = 0;
        let accumulatedRelativeFrequency = 0;
        const total = this.data.length;

        this.frequencyData = this.frequencyData.map(item => {
            accumulatedFrequency += item.frequency;
            const relativeFrequency = (item.frequency / total) * 100;
            accumulatedRelativeFrequency += relativeFrequency;
            
            return {
                ...item,
                accumulatedFrequency: accumulatedFrequency,
                relativeFrequency: relativeFrequency,
                accumulatedRelativeFrequency: accumulatedRelativeFrequency
            };
        });
    }

    calculateClassDistribution() {
        if (this.data.length === 0) return;

        const min = Math.min(...this.data);
        const max = Math.max(...this.data);
        const range = max - min;
        const n = this.data.length;
        const k = Math.ceil(1 + 3.322 * Math.log10(n));
        const classWidth = Math.ceil(range / k);

        this.classData = [];
        let accumulatedFrequency = 0;
        let accumulatedRelativeFrequency = 0;

        for (let i = 0; i < k; i++) {
            const lowerBound = min + (i * classWidth);
            const upperBound = lowerBound + classWidth - 1;
            const frequency = this.data.filter(value => 
                value >= lowerBound && value <= upperBound
            ).length;

            accumulatedFrequency += frequency;
            const relativeFrequency = (frequency / n) * 100;
            accumulatedRelativeFrequency += relativeFrequency;

            this.classData.push({
                class: `${lowerBound} - ${upperBound}`,
                frequency: frequency,
                accumulatedFrequency: accumulatedFrequency,
                relativeFrequency: relativeFrequency,
                accumulatedRelativeFrequency: accumulatedRelativeFrequency
            });
        }
    }

    displayTables() {
        this.displayInputTable();
        this.displayFrequencyTable();
        this.displayClassTable();
    }

    displayInputTable() {
        const container = document.getElementById('inputTable');
        const sortedData = [...this.data].sort((a, b) => a - b);
        
        let html = '<table><thead><tr><th>i</th><th>VAGAS</th></tr></thead><tbody>';
        
        sortedData.forEach((value, index) => {
            html += `<tr><td>${index + 1}</td><td>${value}</td></tr>`;
        });
        
        html += '</tbody></table>';
        container.innerHTML = html;
    }

    displayFrequencyTable() {
        const container = document.getElementById('frequencyTable');
        
        let html = '<table><thead><tr><th>VAGAS</th><th>Fa</th><th>Fa Acumulada</th><th>FR (%)</th><th>FRA (%)</th></tr></thead><tbody>';
        
        this.frequencyData.forEach(item => {
            html += `<tr>
                <td>${item.value}</td>
                <td>${item.frequency}</td>
                <td>${item.accumulatedFrequency}</td>
                <td>${item.relativeFrequency.toFixed(1)}</td>
                <td>${item.accumulatedRelativeFrequency.toFixed(1)}</td>
            </tr>`;
        });
        
        const total = this.data.length;
        html += `<tr style="font-weight: bold; background-color: #f0f0f0;">
            <td>Total</td>
            <td>${total}</td>
            <td>-</td>
            <td>100.0</td>
            <td>-</td>
        </tr>`;
        
        html += '</tbody></table>';
        container.innerHTML = html;
    }

    displayClassTable() {
        const container = document.getElementById('classTable');
        
        if (this.classData.length === 0) {
            container.innerHTML = '<p>Nenhum dado para exibir</p>';
            return;
        }
        
        let html = '<table><thead><tr><th>Classes</th><th>Fa</th><th>Fa Acumulada</th><th>FR (%)</th><th>FRA (%)</th></tr></thead><tbody>';
        
        this.classData.forEach(item => {
            html += `<tr>
                <td>${item.class}</td>
                <td>${item.frequency}</td>
                <td>${item.accumulatedFrequency}</td>
                <td>${item.relativeFrequency.toFixed(1)}</td>
                <td>${item.accumulatedRelativeFrequency.toFixed(1)}</td>
            </tr>`;
        });
        
        const total = this.data.length;
        html += `<tr style="font-weight: bold; background-color: #f0f0f0;">
            <td>Total</td>
            <td>${total}</td>
            <td>-</td>
            <td>100.0</td>
            <td>-</td>
        </tr>`;
        
        html += '</tbody></table>';
        container.innerHTML = html;
    }

    createCharts() {
        this.createAbsoluteFrequencyChart();
        this.createRelativeFrequencyChart();
    }

    createAbsoluteFrequencyChart() {
        const ctx = document.getElementById('absoluteChart').getContext('2d');
        
        if (this.charts.absolute) {
            this.charts.absolute.destroy();
        }
        
        this.charts.absolute = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.frequencyData.map(item => item.value),
                datasets: [{
                    label: 'Frequência Absoluta',
                    data: this.frequencyData.map(item => item.frequency),
                    backgroundColor: 'rgba(102, 126, 234, 0.8)',
                    borderColor: 'rgba(102, 126, 234, 1)',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Frequência'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Valores'
                        }
                    }
                }
            }
        });
    }

    createRelativeFrequencyChart() {
        const ctx = document.getElementById('relativeChart').getContext('2d');
        
        if (this.charts.relative) {
            this.charts.relative.destroy();
        }
        
        this.charts.relative = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: this.frequencyData.map(item => item.value),
                datasets: [{
                    label: 'Frequência Relativa (%)',
                    data: this.frequencyData.map(item => item.relativeFrequency),
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.8)',
                        'rgba(54, 162, 235, 0.8)',
                        'rgba(255, 206, 86, 0.8)',
                        'rgba(75, 192, 192, 0.8)',
                        'rgba(153, 102, 255, 0.8)',
                        'rgba(255, 159, 64, 0.8)',
                        'rgba(199, 199, 199, 0.8)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom',
                        labels: {
                            boxWidth: 12,
                            padding: 10
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.parsed.toFixed(1)}%`;
                            }
                        }
                    }
                }
            }
        });
    }

    clearAll() {
        document.getElementById('dataInput').value = '';
        document.getElementById('inputTable').innerHTML = '';
        document.getElementById('frequencyTable').innerHTML = '';
        document.getElementById('classTable').innerHTML = '';
        
        if (this.charts.absolute) {
            this.charts.absolute.destroy();
        }
        if (this.charts.relative) {
            this.charts.relative.destroy();
        }
        
        this.data = [];
        this.frequencyData = [];
        this.classData = [];
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new EstatisticasApp();
});
