document.addEventListener('DOMContentLoaded', () => {
  // State
  const state = {
    fleetMetrics: {
      totalVehicles: 100,
      activeRisks: 25,
    },
    riskData: [
      { vehicleId: 'V001', riskLevel: 'High', lastIncident: '2023-09-10' },
      { vehicleId: 'V002', riskLevel: 'Low', lastIncident: '2023-07-15' },
      { vehicleId: 'V003', riskLevel: 'Medium', lastIncident: '2023-08-05' },
      { vehicleId: 'V004', riskLevel: 'High', lastIncident: '2023-09-01' },
      { vehicleId: 'V005', riskLevel: 'Low', lastIncident: '2023-09-12' },
    ],
    currentView: 'view-overview',
    fleetOverviewChart: null,
  };

  // Utility: Update Fleet Metrics
  function updateFleetMetrics() {
    // Simulate updating the fleet metrics
    state.fleetMetrics.totalVehicles = Math.floor(Math.random() * 100) + 1;
    state.fleetMetrics.activeRisks = Math.floor(Math.random() * 50);

    // Update the metrics display
    document.getElementById('total-vehicles').textContent = state.fleetMetrics.totalVehicles;
    document.getElementById('active-risks').textContent = state.fleetMetrics.activeRisks;

    // Update Fleet Overview Chart with new data
    const newChartData = state.riskData.map(item => {
      if (item.riskLevel === 'Low') return 1;
      if (item.riskLevel === 'Medium') return 2;
      if (item.riskLevel === 'High') return 3;
      return 0;
    });
    renderFleetOverviewChart(newChartData); // Redraw with actual risk data
  }

  // Utility: Render Fleet Overview Chart
  function renderFleetOverviewChart(chartData) {
    const ctx = document.getElementById('fleet-overview-chart').getContext('2d');
    // Destroy existing chart if it exists
    if (state.fleetOverviewChart) {
      state.fleetOverviewChart.destroy();
    }

    const labels = state.riskData.map(item => item.vehicleId);

    state.fleetOverviewChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Risk Levels (1=Low, 2=Medium, 3=High)',
            data: chartData,
            backgroundColor: chartData.map(level => {
              if (level === 1) return 'rgba(75, 192, 192, 0.5)'; // Low
              if (level === 2) return 'rgba(255, 206, 86, 0.5)'; // Medium
              if (level === 3) return 'rgba(255, 99, 132, 0.5)'; // High
              return 'rgba(201, 203, 207, 0.5)'; // Default
            }),
            borderColor: chartData.map(level => {
              if (level === 1) return 'rgba(75, 192, 192, 1)'; // Low
              if (level === 2) return 'rgba(255, 206, 86, 1)'; // Medium
              if (level === 3) return 'rgba(255, 99, 132, 1)'; // High
              return 'rgba(201, 203, 207, 1)'; // Default
            }),
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Risk Level',
            },
          },
          x: {
            title: {
              display: true,
              text: 'Vehicle ID',
            },
          },
        },
      },
    });
  }

  // Utility: Render Risk Assessment Table
  function renderRiskAssessmentTable(filter) {
    const tbody = document.querySelector('#risk-assessment-table tbody');
    tbody.innerHTML = ''; // Clear existing rows
    const filteredData = filter === 'all' ? state.riskData : state.riskData.filter(data => data.riskLevel === filter);
    filteredData.forEach(item => {
      const row = document.createElement('tr');
      row.innerHTML = `<td>${item.vehicleId}</td><td>${item.riskLevel}</td><td>${item.lastIncident}</td>`;
      tbody.appendChild(row);
    });
  }

  // Function: Toggle Sidebar
  function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const hamburger = document.querySelector('.hamburger');
    sidebar.classList.toggle('visible');
    hamburger.classList.toggle('active');
  }

  // Event Listeners
  document.getElementById('risk-level-filter').addEventListener('change', e => {
    const filter = e.target.value;
    renderRiskAssessmentTable(filter);
  });

  document.getElementById('refresh-metrics').addEventListener('click', () => {
    updateFleetMetrics();
  });

  document.querySelector('.hamburger').addEventListener('click', toggleSidebar);

  document.getElementById('settings-form').addEventListener('submit', e => {
    e.preventDefault();
    const updateInterval = parseInt(document.getElementById('update-interval').value, 10);
    if (updateInterval < 1) {
      alert('Update interval must be at least 1 minute.');
      return;
    }
    alert(`Settings saved! Update interval set to ${updateInterval} minutes.`);
  });

  window.addEventListener('hashchange', router);
  window.addEventListener('resize', router);

  // Router
  function router() {
    const hash = window.location.hash;
    const views = document.querySelectorAll('.view');
    views.forEach(view => view.classList.add('hidden'));
    if (hash) {
      const activeView = document.querySelector(hash);
      if (activeView) {
        activeView.classList.remove('hidden');
      }
    }
  }

  // Initial Render & Setup
  updateFleetMetrics();
  renderRiskAssessmentTable('all');
  router();
});