
const clients = [
    { id: 1, name: "Glow Cosmetics", category: "Beauty", color: "pink" },
    { id: 2, name: "Tech Future", category: "Technology", color: "blue" },
    { id: 3, name: "Food Corner", category: "Food", color: "green" }
];

let posts = [
    { id: 1, clientId: 1, platform: "Instagram", date: "2026-12-29", caption: "Discover our new summer collection!", status: "Approved" },
    { id: 2, clientId: 2, platform: "Facebook", date: "2026-12-30", caption: "Explore the future of technology.", status: "Draft" },
    { id: 3, clientId: 3, platform: "Instagram", date: "2026-12-31", caption: "Fresh flavours, happy moments!", status: "Posted" },
    { id: 4, clientId: 1, platform: "Facebook", date: "2026-12-27", caption: "Beauty starts with confidence.", status: "Pending" },
    { id: 5, clientId: 2, platform: "LinkedIn", date: "2027-01-02", caption: "Innovation drives business growth.", status: "Idea" },
    { id: 6, clientId: 3, platform: "Instagram", date: "2027-01-04", caption: "Taste something amazing today.", status: "Approved" }
];

const $ = id => document.getElementById(id);

let calendarDate = new Date(2026, 11, 1);

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function clientName(id) {
    return clients.find(c => c.id === id)?.name || "Unknown Client";
}

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page =>
        page.classList.toggle("active-page", page.id === pageId)
    );

    document.querySelectorAll(".nav-link").forEach(link =>
        link.classList.toggle("active", link.dataset.page === pageId)
    );

    const titles = {
        dashboard: "Dashboard",
        calendar: "Content Calendar",
        clients: "Clients",
        posts: "All Posts",
        ai: "AI Caption Generator",
        settings: "Settings"
    };

    $("page-title").textContent = titles[pageId] || "Dashboard";

    if (pageId === "calendar") renderCalendar();
    if (pageId === "posts") renderPosts();
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        showPage(link.dataset.page);
    });
});

document.querySelectorAll(".text-btn").forEach(button => {
    button.addEventListener("click", () => showPage(button.dataset.page));
});

function getStatusClass(status) {
    return status.toLowerCase().replace(/\s+/g, "-");
}

function renderDashboard() {
    $("total-stat").textContent = posts.length;
    $("scheduled-stat").textContent =
        posts.filter(p => p.status === "Approved").length;
    $("pending-stat").textContent =
        posts.filter(p => ["Pending", "Idea", "Draft"].includes(p.status)).length;
    $("published-stat").textContent =
        posts.filter(p => p.status === "Posted").length;

    $("weekly-total").textContent = `${posts.length} Posts`;

    $("recent-posts").innerHTML = posts.slice(-4).reverse().map(post => `
        <div class="post-item">
            <div class="post-icon">${escapeHTML(post.platform.slice(0, 2))}</div>
            <div class="post-info">
                <strong>${escapeHTML(post.caption)}</strong>
                <small>${escapeHTML(post.platform)} · ${escapeHTML(post.date)}</small>
            </div>
            <span class="status ${getStatusClass(post.status)}">${escapeHTML(post.status)}</span>
        </div>
    `).join("");

    const approved = posts.filter(p => p.status === "Approved").length;
    const pending = posts.length - approved;

    $("weekly-stats").innerHTML = `
        <div class="progress-row"><span>Approved</span><strong>${approved}</strong></div>
        <div class="progress-track">
            <div class="progress-fill" style="width:${posts.length ? approved / posts.length * 100 : 0}%"></div>
        </div>
        <div class="progress-row"><span>Pending / Other</span><strong>${pending}</strong></div>
        <div class="progress-track">
            <div class="progress-fill purple" style="width:${posts.length ? pending / posts.length * 100 : 0}%"></div>
        </div>
    `;

    $("dashboard-clients").innerHTML = clients.map(client => `
        <div class="client-card">
            <div class="client-avatar ${escapeHTML(client.color)}">${escapeHTML(client.name.slice(0, 2).toUpperCase())}</div>
            <strong>${escapeHTML(client.name)}</strong>
            <small>${posts.filter(p => p.clientId === client.id).length} Posts</small>
        </div>
    `).join("");
}

function renderClientOptions() {
    const options = clients.map(c =>
        `<option value="${c.id}">${escapeHTML(c.name)}</option>`
    ).join("");

    $("post-client").innerHTML = options;
    $("client-filter").innerHTML =
        '<option value="all">All Clients</option>' + options;
}

function renderClients() {
    $("client-management").innerHTML = clients.map(client => `
        <div class="panel client-management-card">
            <div class="client-avatar ${escapeHTML(client.color)}">
                ${escapeHTML(client.name.slice(0, 2).toUpperCase())}
            </div>
            <div>
                <h3>${escapeHTML(client.name)}</h3>
                <p>${escapeHTML(client.category)}</p>
                <small>${posts.filter(p => p.clientId === client.id).length} posts</small>
            </div>
        </div>
    `).join("");
}

function renderPosts() {
    const client = $("client-filter").value;
    const platform = $("platform-filter").value;
    const status = $("status-filter").value;

    const filtered = posts.filter(post =>
        (client === "all" || String(post.clientId) === client) &&
        (platform === "all" || post.platform === platform) &&
        (status === "all" || post.status === status)
    );

    $("posts-table").innerHTML = filtered.map(post => `
        <tr>
            <td>${escapeHTML(post.caption)}</td>
            <td>${escapeHTML(clientName(post.clientId))}</td>
            <td>${escapeHTML(post.platform)}</td>
            <td>${escapeHTML(post.date)}</td>
            <td><span class="status ${getStatusClass(post.status)}">${escapeHTML(post.status)}</span></td>
        </tr>
    `).join("");

    $("empty-posts").hidden = filtered.length !== 0;
}

["client-filter", "platform-filter", "status-filter"].forEach(id => {
    $(id).addEventListener("change", renderPosts);
});

// Calendar
function renderCalendar() {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    $("month-heading").textContent =
        calendarDate.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });

    const firstDay = new Date(year, month, 1).getDay();
    const mondayOffset = (firstDay + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let html = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        .map(day => `<div class="calendar-weekday">${day}</div>`)
        .join("");

    for (let i = 0; i < mondayOffset; i++) {
        html += `<div class="calendar-empty"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = [
            year,
            String(month + 1).padStart(2, "0"),
            String(day).padStart(2, "0")
        ].join("-");

        const dayPosts = posts.filter(p => p.date === date);

        html += `
            <div class="calendar-day">
                <strong>${day}</strong>
                ${dayPosts.map(p => `
                    <div class="calendar-event ${getStatusClass(p.status)}"
                         title="${escapeHTML(p.caption)}">
                        ${escapeHTML(clientName(p.clientId))}: ${escapeHTML(p.platform)}
                    </div>
                `).join("")}
            </div>
        `;
    }

    $("calendar-grid").innerHTML = html;
}

$("previous-month").addEventListener("click", () => {
    calendarDate.setMonth(calendarDate.getMonth() - 1);
    renderCalendar();
});

$("next-month").addEventListener("click", () => {
    calendarDate.setMonth(calendarDate.getMonth() + 1);
    renderCalendar();
});

// Post modal
function openPostModal() {
    $("post-modal").hidden = false;
    $("post-date").value = new Date().toISOString().slice(0, 10);
}

function closePostModal() {
    $("post-modal").hidden = true;
}

$("new-post-btn").addEventListener("click", openPostModal);
$("calendar-create").addEventListener("click", openPostModal);
$("posts-create").addEventListener("click", openPostModal);
$("close-modal").addEventListener("click", closePostModal);

$("post-form").addEventListener("submit", event => {
    event.preventDefault();

    posts.push({
        id: Date.now(),
        clientId: Number($("post-client").value),
        platform: $("post-platform").value,
        date: $("post-date").value,
        caption: $("post-caption").value.trim(),
        status: $("post-status").value
    });

    $("post-form").reset();
    closePostModal();
    renderAll();
    showPage("posts");
});

// Client modal
$("add-client-btn").addEventListener("click", () => {
    $("client-modal").hidden = false;
});

$("close-client-modal").addEventListener("click", () => {
    $("client-modal").hidden = true;
});

$("client-form").addEventListener("submit", event => {
    event.preventDefault();

    const colors = ["pink", "blue", "green"];
    clients.push({
        id: Date.now(),
        name: $("client-name").value.trim(),
        category: $("client-category").value.trim(),
        color: colors[clients.length % colors.length]
    });

    $("client-form").reset();
    $("client-modal").hidden = true;
    renderAll();
});

// Caption preview: layout demonstration only, not AI generation
$("generate-preview").addEventListener("click", () => {
    const brief = $("caption-brief").value.trim();

    if (!brief) {
        alert("Please enter a post description first.");
        return;
    }

    $("caption-preview").hidden = false;
    $("caption-preview").textContent =
        "Preview: " + brief +
        "\n\n#SocialMedia #ContentCreation #SocialFlowAI" +
        "\n\nNote: This is a placeholder preview. Gemini AI integration is planned for Week 4.";
});

function renderAll() {
    renderClientOptions();
    renderDashboard();
    renderClients();
    renderPosts();
    renderCalendar();
}

$("today-date").textContent = new Date().toLocaleDateString(
    "en-US",
    { day: "numeric", month: "long", year: "numeric" }
);

renderAll();
