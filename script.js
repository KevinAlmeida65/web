document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('inversionForm');
    const chartCanvas = document.getElementById('inversionChart').getContext('2d');
    const resumenContainer = document.getElementById('resumenContainer');

    let chart;

    // Mostrar/ocultar menú

    // Generar gráfico y resumen
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const monto = parseFloat(document.getElementById('montoInversion').value);
        const tiempo = parseFloat(document.getElementById('tiempoInversion').value);
        const tasa = parseFloat(document.getElementById('tasaInteres').value) / 100;
        const tipoGrafico = document.getElementById('tipoGrafico').value;
        const menuIcon = document.querySelector('.menu-icon');
        const menuList = document.querySelector('.menu-list');
        const regresarMenu = document.querySelector('.menu-list a');
  


    // Mostrar/ocultar menú
        menuIcon.addEventListener('click', () => {
            menuList.classList.toggle('show');
        });

        regresarMenu.addEventListener('click', (e) => {
            e.preventDefault(); // Evitar comportamiento predeterminado
            window.location.href = "menu.html"; // Redirigir a menu.html
        });


        let valores = [];
        let etiquetas = [];
        let aumentoPorAnio = "";
        let montoActual = monto;

        for (let i = 0; i <= tiempo; i++) {
            etiquetas.push(`Año ${i}`);
            valores.push(montoActual.toFixed(2));
            aumentoPorAnio += `<p><strong>Año ${i}:</strong> $${montoActual.toFixed(2)}</p>`;
            montoActual += montoActual * tasa;
        }

        // Crear o actualizar gráfico
        if (chart) {
            chart.destroy();
        }

        chart = new Chart(chartCanvas, {
            type: tipoGrafico,
            data: {
                labels: etiquetas,
                datasets: [
                    {
                        label: 'Crecimiento de la inversión',
                        data: valores,
                        backgroundColor: tipoGrafico === 'pie' ? ['#8ba11b', '#139cf3', '#ffcc00'] : '#8ba11b',
                        borderColor: '#000000',
                        borderWidth: 1,
                    },
                ],
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: tipoGrafico === 'pie',
                        position: 'bottom',
                    },
                },
                scales: tipoGrafico === 'line' ? {
                    x: {
                        title: { display: true, text: 'Años' },
                    },
                    y: {
                        title: { display: true, text: 'Monto' },
                        beginAtZero: true,
                    },
                } : {},
            },
        });

        // Mostrar resumen detallado en el contenedor
        resumenContainer.innerHTML = `
            <h4>Resumen de Inversión</h4>
            <p><strong>Monto Inicial:</strong> $${monto.toFixed(2)}</p>
            <p><strong>Tiempo de Inversión:</strong> ${tiempo} años</p>
            <p><strong>Tasa de Interés:</strong> ${(tasa * 100).toFixed(2)}%</p>
            <h5>Incremento Anual</h5>
            ${aumentoPorAnio}
            <p><strong>Monto Final:</strong> $${montoActual.toFixed(2)}</p>
        `;
    });
});




document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('finanzasForm');
    const chartCanvas = document.getElementById('finanzasChart').getContext('2d');
    const resumenContainer = document.getElementById('resumenContainer');
    

    let chart;

    // Mostrar/ocultar menú
    

    // Generar gráfico y resumen
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const ingresos = parseFloat(document.getElementById('ingresos').value);
        const egresos = parseFloat(document.getElementById('egresos').value);
        const ahorro = parseFloat(document.getElementById('ahorro').value);
        const tipoGrafico = document.getElementById('tipoGrafico').value;
        const menuIcon = document.querySelector('.menu-icon');
        const menuList = document.querySelector('.menu-list');
        const regresarMenu = document.querySelector('.menu-list a');
  


    // Mostrar/ocultar menú
        menuIcon.addEventListener('click', () => {
            menuList.classList.toggle('show');
        });
        
        regresarMenu.addEventListener('click', (e) => {
            e.preventDefault(); // Evitar comportamiento predeterminado
            window.location.href = "menu.html"; // Redirigir a menu.html
        });


        const balance = ingresos - egresos + ahorro;

        // Crear datos para gráfico
        const data = [ingresos, egresos, ahorro, balance];
        const labels = ['Ingresos', 'Egresos', 'Ahorro', 'Balance'];

        // Crear o actualizar gráfico
        if (chart) {
            chart.destroy();
        }

        chart = new Chart(chartCanvas, {
            type: tipoGrafico,
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Finanzas Personales',
                        data: data,
                        backgroundColor: ['#8ba11b', '#ff5733', '#139cf3', '#ffcc00'],
                        borderColor: '#000000',
                        borderWidth: 1,
                    },
                ],
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom',
                    },
                },
            },
        });

        // Mostrar resumen detallado en el contenedor
        resumenContainer.innerHTML = `
            <h4>Resumen de Finanzas</h4>
            <p><strong>Ingresos:</strong> $${ingresos.toFixed(2)}</p>
            <p><strong>Egresos:</strong> $${egresos.toFixed(2)}</p>
            <p><strong>Ahorro:</strong> $${ahorro.toFixed(2)}</p>
            <p><strong>Balance Actual:</strong> $${balance.toFixed(2)}</p>
        `;
    });
});

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('prestamosForm');
    const chartCanvas = document.getElementById('prestamosChart').getContext('2d');
    const resumenContainer = document.getElementById('resumenContainer');
    

    let chart;

    // Mostrar/ocultar menú
   

    // Generar gráfico y resumen
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const montoPrestamo = parseFloat(document.getElementById('montoPrestamo').value);
        const tasaInteres = parseFloat(document.getElementById('tasaInteres').value) / 100;
        const anios = parseInt(document.getElementById('aniosPrestamo').value);
        const tipoGrafico = document.getElementById('tipoGrafico').value;

        // Cálculo de la cuota anual
        const cuotaAnual = montoPrestamo * tasaInteres / (1 - Math.pow(1 + tasaInteres, -anios));
        const totalPagar = cuotaAnual * anios;
        const menuIcon = document.querySelector('.menu-icon');
        const menuList = document.querySelector('.menu-list');
        const regresarMenu = document.querySelector('.menu-list a');
  


    // Mostrar/ocultar menú
        menuIcon.addEventListener('click', () => {
            menuList.classList.toggle('show');
        });
        
        regresarMenu.addEventListener('click', (e) => {
            e.preventDefault(); // Evitar comportamiento predeterminado
            window.location.href = "menu.html"; // Redirigir a menu.html
        });


        // Crear datos para el gráfico
        let valores = [];
        let etiquetas = [];
        let montoRestante = montoPrestamo;

        for (let i = 1; i <= anios; i++) {
            montoRestante -= cuotaAnual - montoRestante * tasaInteres;
            valores.push(montoRestante > 0 ? montoRestante.toFixed(2) : 0);
            etiquetas.push(`Año ${i}`);
        }

        // Crear o actualizar gráfico
        if (chart) {
            chart.destroy();
        }

        chart = new Chart(chartCanvas, {
            type: tipoGrafico,
            data: {
                labels: etiquetas,
                datasets: [
                    {
                        label: 'Saldo del préstamo',
                        data: valores,
                        backgroundColor: '#139cf3',
                        borderColor: '#000000',
                        borderWidth: 1,
                    },
                ],
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false,
                    },
                },
                scales: {
                    x: {
                        title: { display: true, text: 'Años' },
                    },
                    y: {
                        title: { display: true, text: 'Monto Restante' },
                        beginAtZero: true,
                    },
                },
            },
        });

        // Mostrar resumen detallado en el contenedor
        resumenContainer.innerHTML = `
            <h4>Resumen del Préstamo</h4>
            <p><strong>Monto del Préstamo:</strong> $${montoPrestamo.toFixed(2)}</p>
            <p><strong>Tasa de Interés:</strong> ${(tasaInteres * 100).toFixed(2)}%</p>
            <p><strong>Años:</strong> ${anios}</p>
            <p><strong>Cuota Anual:</strong> $${cuotaAnual.toFixed(2)}</p>
            <p><strong>Total a Pagar:</strong> $${totalPagar.toFixed(2)}</p>
        `;
    });
});


document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('valoresForm');
    const chartCanvas = document.getElementById('valoresChart').getContext('2d');
    const resumenContainer = document.getElementById('resumenContainer');
    

    let chart;

    // Mostrar/ocultar menú
    
    // Generar gráfico y resumen
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const cantidadValores = parseInt(document.getElementById('cantidadValores').value);
        const precioPorValor = parseFloat(document.getElementById('precioPorValor').value);
        const crecimientoAnual = parseFloat(document.getElementById('crecimientoAnual').value) / 100;
        const anios = parseInt(document.getElementById('aniosInversion').value);
        const tipoGrafico = document.getElementById('tipoGrafico').value;
        

        const montoInicial = cantidadValores * precioPorValor;
        const menuIcon = document.querySelector('.menu-icon');
        const menuList = document.querySelector('.menu-list');
        const regresarMenu = document.querySelector('.menu-list a');
  


    // Mostrar/ocultar menú
        menuIcon.addEventListener('click', () => {
            menuList.classList.toggle('show');
        });
        
        regresarMenu.addEventListener('click', (e) => {
            e.preventDefault(); // Evitar comportamiento predeterminado
            window.location.href = "menu.html"; // Redirigir a menu.html
        });


        let montoActual = montoInicial;
         
        // Calcular rendimientos
        let valores = [];
        let etiquetas = [];
        let incrementoAnual = "";

        menuIcon.addEventListener('click', () => {
            menuList.classList.toggle('show');
        });

        for (let i = 0; i <= anios; i++) {
            etiquetas.push(`Año ${i}`);
            valores.push(montoActual.toFixed(2));
            incrementoAnual += `<p><strong>Año ${i}:</strong> $${montoActual.toFixed(2)}</p>`;
            montoActual += montoActual * crecimientoAnual;
        }

        // Crear o actualizar gráfico
        if (chart) {
            chart.destroy();
        }

        chart = new Chart(chartCanvas, {
            type: tipoGrafico,
            data: {
                labels: etiquetas,
                datasets: [
                    {
                        label: 'Rendimiento de la inversión',
                        data: valores,
                        backgroundColor: tipoGrafico === 'bar' ? '#139cf3' : '#8ba11b',
                        borderColor: '#000000',
                        borderWidth: 1,
                    },
                ],
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom',
                    },
                },
                scales: {
                    x: {
                        title: { display: true, text: 'Años' },
                    },
                    y: {
                        title: { display: true, text: 'Monto ($)' },
                        beginAtZero: true,
                    },
                },
            },
        });

        // Mostrar resumen detallado
        resumenContainer.innerHTML = `
            <h4>Resumen de la Inversión</h4>
            <p><strong>Monto Inicial:</strong> $${montoInicial.toFixed(2)}</p>
            <p><strong>Crecimiento Anual:</strong> ${(crecimientoAnual * 100).toFixed(2)}%</p>
            <p><strong>Años de Inversión:</strong> ${anios}</p>
            <h5>Incremento Anual:</h5>
            ${incrementoAnual}
        `;
    });
});


document.addEventListener('DOMContentLoaded', async () => {
    const pesosInput = document.getElementById('pesosMexicanos');
    const totalDolaresInput = document.getElementById('totalDolares');
    const dollarPriceElement = document.getElementById('dollarPrice');
    const menuIcon = document.querySelector('.menu-icon');
    const menuList = document.querySelector('.menu-list');
    const regresarMenu = document.querySelector('.menu-list a');



// Mostrar/ocultar menú
    menuIcon.addEventListener('click', () => {
        menuList.classList.toggle('show');
    });
    
    regresarMenu.addEventListener('click', (e) => {
        e.preventDefault(); // Evitar comportamiento predeterminado
        window.location.href = "menu.html"; // Redirigir a menu.html
    });


    let precioDolar;

    // Obtener el precio del dólar actual desde una API
    async function obtenerPrecioDolar() {
        try {
            const response = await fetch('https://api.exchangerate-api.com/v4/latest/MXN');
            const data = await response.json();
            precioDolar = data.rates.USD;
             // Tipo de cambio de pesos mexicanos a dólares
            dollarPriceElement.textContent = `$ ${ 1 / precioDolar.toFixed(2)} pesos mexicanos`;
        } catch (error) {
            dollarPriceElement.textContent = 'Error al obtener el precio';
            console.error('Error al obtener el precio del dólar:', error);
        }
    }

    // Actualizar el total en dólares al cambiar el monto en pesos
    pesosInput.addEventListener('input', () => {
        const pesos = parseFloat(pesosInput.value);
        if (!isNaN(pesos) && precioDolar) {
            const totalDolares = pesos / precioDolar;
            totalDolaresInput.value = totalDolares.toFixed(2);
        } else {
            totalDolaresInput.value = '0.00';
        }
    });
    // Llamar a la función para obtener el precio del dólar al cargar la página
    await obtenerPrecioDolar();
    // Acción para regresar al menú
    

   
});


document.addEventListener('DOMContentLoaded', async () => {
    const newsBanner = document.getElementById('newsBanner');
    

    // Obtener las noticias de finanzas en tiempo real desde NewsAPI
    async function obtenerNoticias() {
        try {
            const response = await fetch(
                `https://newsapi.org/v2/everything?q=finanzas&language=es&pageSize=3&apiKey=197021b450c64507bbb247490da026aa`
            );
            const data = await response.json();
            
            console.log('API Response:', data);  // Para ver la respuesta de la API

            if (data.status === 'ok') {
                data.articles.forEach(article => {
                    const newsItem = document.createElement('a');
                    newsItem.href = article.url;
                    newsItem.target = '_blank';
                    newsItem.classList.add('news-item');
                    newsItem.innerHTML = `
                        <img src="${article.urlToImage || 'default-news.jpg'}" alt="Noticia" class="news-image">
                        <div class="news-info">
                            <h3>${article.title}</h3>
                            <p>${article.description || 'Haz clic para leer más.'}</p>
                        </div>
                    `;
                    newsBanner.appendChild(newsItem);
                });
            } else {
                newsBanner.innerHTML = '<p>No se pudieron cargar las noticias.</p>';
                console.error('Error en el estado de la API:', data);
            }
        } catch (error) {
            newsBanner.innerHTML = '<p>Error al cargar las noticias.</p>';
            console.error('Error al obtener noticias:', error);
        }
    }

    // Llamar a la función para obtener noticias en tiempo real
    obtenerNoticias();
});


