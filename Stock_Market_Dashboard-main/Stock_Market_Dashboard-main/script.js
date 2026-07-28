// 1. LINE CHART (Stock Trends)
const lineCtx = document.getElementById('lineChart').getContext('2d');
new Chart(lineCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Stock Price',
            data: [21000, 21500, 21200, 22400, 22100, 23000],
            borderColor: '#0d6efd',
            fill: true,
            backgroundColor: 'rgba(13, 110, 253, 0.1)',
            tension: 0.3
        }]
    }
});

// 2. PIE CHART (Asset Allocation)
const pieCtx = document.getElementById('pieChart').getContext('2d');
new Chart(pieCtx, {
    type: 'pie',
    data: {
        labels: ['Equity', 'Mutual Funds', 'Gold', 'Crypto'],
        datasets: [{
            data: [45, 25, 20, 10],
            backgroundColor: ['#0d6efd', '#6610f2', '#ffc107', '#dc3545'],
            hoverOffset: 10
        }]
    },
    options: {
        plugins: {
            legend: { position: 'bottom' }
        }
    }
});

// 3. BAR CHART (Monthly Dividends)
const barCtx = document.getElementById('barChart').getContext('2d');
new Chart(barCtx, {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Dividends Earned (₹)',
            data: [1200, 1900, 3000, 5000, 2300, 4200],
            backgroundColor: '#198754',
            borderRadius: 8
        }]
    }
});