document.addEventListener("DOMContentLoaded", async () => {

    const data = await loadData();
    console.log("Tree data:", data); // DEBUG

    if (!data) {
        document.getElementById("tree-container").innerHTML =
            "<p style='color:red;'>Failed to load structure</p>";
        return;
    }

    const container = document.getElementById("tree-container");

    container.innerHTML = `
        <ul>
            <li>
                <span class="toggle">President: ${data.president.name}</span>
                <ul class="nested">
                    
                    <li>
                        <span class="toggle">Provost: ${data.provost.name}</span>
                    </li>

                    <li>
                        <span class="toggle">Governance</span>
                        <ul class="nested">
                            ${data.governance.map(item => `
                                <li>
                                    <a href="${item.link}" target="_blank">${item.name}</a>
                                </li>
                            `).join('')}
                        </ul>
                    </li>

                    <li>
                        <span class="toggle">Schools</span>
                        <ul class="nested">
                            ${data.schools.map(school => `
                                <li>
                                    <a href="${school.link}" target="_blank">${school.name}</a>
                                </li>
                            `).join('')}
                        </ul>
                    </li>

                </ul>
            </li>
        </ul>
    `;

    // TOGGLE FUNCTION
    const toggles = document.querySelectorAll(".toggle");

    toggles.forEach(toggle => {
        toggle.addEventListener("click", () => {
            const nested = toggle.nextElementSibling;
            if (nested) {
                nested.classList.toggle("active");
            }
        });
    });

});