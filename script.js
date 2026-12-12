const members = [
  { name: "Mariam Walid", committee: "Webmaster", role: "Volunteer", tasksCompleted: 12 },
  { name: "Aisha Walid", committee: "Technical", role: "Volunteer", tasksCompleted: 8 },
  { name: "Yasmin Walid", committee: "Marketing", role: "Volunteer", tasksCompleted: 15 },
  { name: "Iten Ahmed", committee: "R&D", role: "Volunteer", tasksCompleted: 10 },
  { name: "Jomana Hesham", committee: "Events Management", role: "Volunteer", tasksCompleted: 6 },
  { name: "Sama Ahmed", committee: "Media", role: "Volunteer", tasksCompleted: 14 },
  { name: "Mona Beshr", committee: "HR", role: "Volunteer", tasksCompleted: 9 },
  { name: "Salma Mahmoud", committee: "PMO", role: "Volunteer", tasksCompleted: 11 },
  { name: "Jana Hamdy", committee: "Webmaster", role: "Volunteer", tasksCompleted: 13 },
  { name: "Heba Moustafa", committee: "PR & FR", role: "Volunteer", tasksCompleted: 7 }
];

const rowsPerPage = 4;
let currentPage = 1;
let sortKey = null;
let sortDirection = "asc"; // "asc" or "desc"

const tableBody = document.getElementById("tableBody");
const pageInfo = document.getElementById("pageInfo");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const headers = document.querySelectorAll("thead th[data-sort]");

function getSortedData() {
  if (!sortKey) {
    return [...members];
  }

  return [...members].sort((a, b) => {
    const valA = a[sortKey];
    const valB = b[sortKey];

    let comparison = 0;
    if (typeof valA === "number" && typeof valB === "number") {
      comparison = valA - valB;
    } else {
      comparison = String(valA).localeCompare(String(valB), undefined, {
        sensitivity: "base"
      });
    }

    return sortDirection === "asc" ? comparison : -comparison;
  });
}

function updateSortIndicators() {
  headers.forEach((th) => {
    const key = th.dataset.sort;
    const indicator = th.querySelector(".indicator");
    if (key === sortKey) {
      indicator.textContent = sortDirection === "asc" ? "↑" : "↓";
    } else {
      indicator.textContent = "↕";
    }
  });
}

function renderTable() {
  const sortedData = getSortedData();
  const totalPages = Math.max(1, Math.ceil(sortedData.length / rowsPerPage));

  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedRows = sortedData.slice(startIndex, startIndex + rowsPerPage);

  tableBody.innerHTML = paginatedRows
    .map(
      (member) => `
      <tr>
        <td>${member.name}</td>
        <td>${member.committee}</td>
        <td>${member.role}</td>
        <td>${member.tasksCompleted}</td>
      </tr>
    `
    )
    .join("");

  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
  prevBtn.disabled = currentPage <= 1;
  nextBtn.disabled = currentPage >= totalPages;

  updateSortIndicators();
}

function handleSort(key) {
  if (sortKey === key) {
    sortDirection = sortDirection === "asc" ? "desc" : "asc";
  } else {
    sortKey = key;
    sortDirection = "asc";
  }
  currentPage = 1;
  renderTable();
}

headers.forEach((th) => {
  th.addEventListener("click", () => handleSort(th.dataset.sort));
  th.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleSort(th.dataset.sort);
    }
  });
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderTable();
  }
});

nextBtn.addEventListener("click", () => {
  const totalPages = Math.max(1, Math.ceil(members.length / rowsPerPage));
  if (currentPage < totalPages) {
    currentPage++;
    renderTable();
  }
});

renderTable();