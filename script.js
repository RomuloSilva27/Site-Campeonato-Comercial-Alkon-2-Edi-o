// --- DADOS DE EXEMPLO ---
const salesData = [
    { pos: 1, name: 'Michael', initials: 'MI', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
    { pos: 2, name: 'Everton', initials: 'EV', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
    { pos: 3, name: 'Luiz', initials: 'LU', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
    { pos: 4, name: 'Airton', initials: 'AI', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
    { pos: 5, name: 'Reinaldo', initials: 'RE', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
    { pos: 6, name: 'Welter', initials: 'WE', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
    { pos: 7, name: 'Giovanni', initials: 'GI', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
    { pos: 8, name: 'Anderson', initials: 'AN', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
    { pos: 9, name: 'Viviane', initials: 'VI', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
    { pos: 10, name: 'Fernando', initials: 'FE', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
    { pos: 11, name: 'Aécio', initials: 'AE', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
    { pos: 12, name: 'Esequiel', initials: 'ES', points: 0, smm: 0, vct: 0, anc: 0, npca: 0, erf: 0, visits: 0 },
];

// DADOS MENSAIS DE EXEMPLO (EXPANDIDOS PARA 12 VENDEDORES)
const augustData = salesData.map(v => ({...v})).sort((a,b) => b.points - a.points).map((v, i) => ({...v, pos: i + 1}));
const septemberData = salesData.map(v => ({...v})).sort((a,b) => b.vct - a.vct).map((v, i) => ({...v, pos: i + 1}));
const octoberData = salesData.map(v => ({...v})).sort((a,b) => b.points - a.points).map((v, i) => ({...v, pos: i + 1}));
const novemberData = salesData.map(v => ({...v})).sort((a,b) => b.vct - a.vct).map((v, i) => ({...v, pos: i + 1}));

// --- LÓGICA DE NAVEGAÇÃO ENTRE PÁGINAS ---
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

function showPage(pageId) {
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId)?.classList.add('active');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        }
    });
    window.scrollTo(0, 0);
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = e.target.dataset.page;
        showPage(pageId);
    });
});

// --- FUNÇÕES PARA RENDERIZAR CONTEÚDO DINÂMICO ---
function formatNumber(num) {
    return num.toLocaleString('pt-BR');
}

function renderTables() {
    const fullTableBody = document.getElementById('full-table-body');
    fullTableBody.innerHTML = '';

    salesData.forEach(v => {
        let statusIndicator = '';
        if (v.pos === 1) {
            statusIndicator = '<i class="fas fa-crown text-yellow-500" title="Líder do Campeonato"></i>';
        } else if (v.pos === 2 || v.pos === 3) {
            statusIndicator = '<span class="w-3 h-3 bg-brand-blue rounded-full inline-block" title="Bom desempenho"></span>';
        } else if (v.pos >= 10) {
            statusIndicator = '<span class="w-3 h-3 bg-red-500 rounded-full inline-block" title="Zona de Risco"></span>';
        } else {
            statusIndicator = '<span class="w-3 h-3 bg-yellow-400 rounded-full inline-block" title="Zona de Alerta"></span>';
        }

        const crestClass = v.pos === 1 ? 'leader-crest' : '';
        fullTableBody.innerHTML += `
            <tr class="border-b hover:bg-gray-100">
                <td class="p-3 text-center font-bold">
                    <div class="flex items-center justify-center space-x-2"><span>${v.pos}</span>${statusIndicator}</div>
                </td>
                <td class="p-3 flex items-center space-x-3">
                    <div class="crest ${crestClass}">${v.initials}</div> <span>${v.name}</span>
                </td>
                <td class="p-3 text-center font-bold">${v.points}</td>
                <td class="p-3 text-center">${v.smm}</td>
                <td class="p-3 text-center">${formatNumber(v.vct)} </td>
                <td class="p-3 text-center">${v.anc}</td>
                <td class="p-3 text-center">${v.npca}</td>
                <td class="p-3 text-center">${v.erf}</td>
            </tr>
        `;
    });
}

function renderMonthlyTables() {
    const renderMonth = (data, tableBodyId) => {
        const tableBody = document.getElementById(tableBodyId);
        tableBody.innerHTML = '';
        data.forEach(v => {
            const crestClass = v.pos === 1 ? 'leader-crest' : '';
            tableBody.innerHTML += `
                <tr class="border-b hover:bg-gray-100">
                    <td class="p-3 text-center font-bold">${v.pos}</td>
                    <td class="p-3 flex items-center space-x-3">
                        <div class="crest ${crestClass}">${v.initials}</div> <span>${v.name}</span>
                    </td>
                    <td class="p-3 text-center font-bold">${v.points}</td>
                    <td class="p-3 text-center">${v.smm}</td>
                    <td class="p-3 text-center">${formatNumber(v.vct)}</td>
                    <td class="p-3 text-center">${v.anc}</td>
                    <td class="p-3 text-center">${v.npca}</td>
                    <td class="p-3 text-center">${v.erf}</td>
                </tr>
            `;
        });
    };

    renderMonth(augustData, 'august-table-body');
    renderMonth(septemberData, 'september-table-body');
    renderMonth(octoberData, 'october-table-body');
    renderMonth(novemberData, 'november-table-body');
}

function renderScorers() {
    const topSellersList = document.getElementById('top-sellers-list');
    const topNewClientsList = document.getElementById('top-new-clients-list');
    const topVisitsList = document.getElementById('top-visits-list');

    topSellersList.innerHTML = '';
    topNewClientsList.innerHTML = '';
    topVisitsList.innerHTML = '';
    
    const createRankItem = (rank, name, value, unit = '') => `
        <div class="flex items-center bg-gray-100 p-2 rounded-md">
            <span class="font-bold text-lg w-8">${rank}.</span>
            <div class="flex-grow font-semibold">${name}</div>
            <div class="font-bold text-blue-600">${formatNumber(value)} ${unit}</div>
        </div>`;

    [...salesData].sort((a, b) => b.vct - a.vct).slice(0, 3)
        .forEach((v, i) => topSellersList.innerHTML += createRankItem(i + 1, v.name, v.vct, 'L'));
    
    [...salesData].sort((a, b) => b.anc - a.anc).slice(0, 3)
        .forEach((v, i) => topNewClientsList.innerHTML += createRankItem(i + 1, v.name, v.anc));

    [...salesData].sort((a, b) => b.visits - a.visits).slice(0, 3)
        .forEach((v, i) => topVisitsList.innerHTML += createRankItem(i + 1, v.name, v.visits));
}

// --- INICIALIZAÇÃO DO SCRIPT ---
document.addEventListener('DOMContentLoaded', () => {
    showPage('home');
    renderTables();
    renderScorers();
    renderMonthlyTables();
});