document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("searchInput");
    const container = document.getElementById("search-results");

    let allItems = [];

    async function prepareData() {
        const data = await loadData();

        allItems = [
            { name: data.president.name, link: data.president.link },
            { name: data.provost.name, link: data.provost.link },
            ...data.governance,
            ...data.schools
        ];
        console.log("Loaded data:", data);
    }

    function displayResults(results) {
        container.innerHTML = "";

        if (results.length === 0) {
            container.innerHTML = `
                <div class="card">
                    <p>No results found</p>
                </div>
            `;
            return;
        }

        results.forEach(item => {
            const card = `
                <div class="card">
                    <h3>${item.name}</h3>
                    <a href="${item.link}" target="_blank">Visit Page</a>
                </div>
            `;
            container.innerHTML += card;
        });
    }

    // 🔍 LIVE SEARCH (typing)
    input.addEventListener("input", () => {
        const query = input.value.toLowerCase();

        if (query === "") {
            container.innerHTML = "";
            return;
        }

        const results = allItems.filter(item =>
            item.name.toLowerCase().includes(query)
        );

        displayResults(results);
    });

    // ⌨️ ENTER KEY SEARCH (final action)
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            const query = input.value.toLowerCase();

            const results = allItems.filter(item =>
                item.name.toLowerCase().includes(query)
            );

            displayResults(results);

            // Optional: scroll to results
            container.scrollIntoView({ behavior: "smooth" });
        }
    });

    prepareData();
});