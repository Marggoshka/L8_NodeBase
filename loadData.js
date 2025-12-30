async function loadData(url) {
    const result = {
        data: [],
        isLoading: true,
        error: null
    };

    try {
        const res = await fetch(url);
        result.data = await res.json();
    } catch (e) {
        result.error = e;
    } finally {
        result.isLoading = false;
    }

    return result;
}

module.exports = loadData;