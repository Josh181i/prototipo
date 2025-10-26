(function() {
    // Helper to get CSS variables
    const getCssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

    // Chart colors from CSS variables
    const primaryColor = getCssVar('--primary') || '#2563eb';
    const textColor = getCssVar('--text') || '#e6ebf5';
    const mutedColor = getCssVar('--muted') || '#a8b3c7';
    const gridColor = 'rgba(255, 255, 255, 0.08)';
    const primaryGradient = (ctx) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(37, 99, 235, 0.5)');
        gradient.addColorStop(1, 'rgba(37, 99, 235, 0)');
        return gradient;
    };

    // Common Chart Options
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: textColor,
                    font: {
                        size: 14,
                        family: "Inter, sans-serif"
                    }
                }
            }
        },
        scales: {
            x: {
                grid: {
                    color: gridColor,
                    borderColor: gridColor
                },
                ticks: {
                    color: mutedColor,
                    font: {
                        size: 12,
                        family: "Inter, sans-serif"
                    }
                }
            },
            y: {
                grid: {
                    color: gridColor,
                    borderColor: gridColor
                },
                ticks: {
                    color: mutedColor,
                    font: {
                        size: 12,
                        family: "Inter, sans-serif"
                    }
                }
            }
        }
    };

    // Chart: Ingresos (Payments) - Line Chart
    const chartIngresosCtx = document.getElementById('chartIngresos')?.getContext('2d');
    if (chartIngresosCtx) {
        new Chart(chartIngresosCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Income (₡)',
                    data: [1200, 1100, 1300, 1500, 1800, 1950, 1850, 2100, 2300, 2500, 2800, 3000],
                    borderColor: primaryColor,
                    backgroundColor: primaryGradient(chartIngresosCtx.canvas.getContext('2d')),
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: primaryColor,
                    pointBorderColor: '#fff',
                    pointHoverRadius: 7,
                    pointRadius: 5
                }]
            },
            options: {
                ...commonOptions,
                plugins: {
                    ...commonOptions.plugins,
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleFont: { size: 16 },
                        bodyFont: { size: 14 },
                        callbacks: {
                            label: (context) => `₡${context.raw.toLocaleString()}`
                        }
                    }
                }
            }
        });
    }

    // Chart: Servicios Populares (Admin Dashboard) - Bar Chart
    const adminChartServiciosCtx = document.getElementById('adminChartServicios')?.getContext('2d');
    if (adminChartServiciosCtx) {
        new Chart(adminChartServiciosCtx, {
            type: 'bar',
            data: {
                labels: ['Oil Change', 'Brakes', 'Alignment', 'Diagnostics', 'Battery'],
                datasets: [{
                    label: 'Services Rendered',
                    data: [50, 35, 25, 20, 15],
                    backgroundColor: 'rgba(37, 99, 235, 0.7)',
                    borderColor: primaryColor,
                    borderWidth: 2,
                    borderRadius: 8,
                    hoverBackgroundColor: 'rgba(37, 99, 235, 1)'
                }]
            },
            options: {
                ...commonOptions,
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
})();
