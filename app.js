let myChart;
let financeData = {
    income: 0,
    expenses: 0
};

// Initialize Chart
const ctx = document.getElementById('financeChart').getContext('2d');
myChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Income', 'Expenses'],
        datasets: [{
            data: [0, 0],
            backgroundColor: ['#22d3ee', '#f43f5e'],
            borderWidth: 0,
            hoverOffset: 10
        }]
    },
    options: {
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } } }
    }
});

function addEntry() {
    const desc = document.getElementById('desc').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;

    if (!desc || isNaN(amount)) return alert("Please enter valid details");

    // Update State
    if (type === 'income') financeData.income += amount;
    else financeData.expenses += amount;

    updateUI();
}

function updateUI() {
    const balance = financeData.income - financeData.expenses;
    document.getElementById('balanceDisplay').innerText = `$${balance.toLocaleString()}`;
    
    // Update Chart
    myChart.data.datasets[0].data = [financeData.income, financeData.expenses];
    myChart.update();

    // Clear Inputs
    document.getElementById('desc').value = '';
    document.getElementById('amount').value = '';
}

document.getElementById('dateDisplay').innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
