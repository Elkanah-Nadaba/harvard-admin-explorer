async function loadData() {
    try {
        let response = await fetch('data/structure.json');

        if (!response.ok) {
            // fallback for pages folder
            response = await fetch('../data/structure.json');
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error loading data:", error);
    }
}