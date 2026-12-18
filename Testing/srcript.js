async function getCurrencyInfo(currency) {
    const response = await fetch(
        `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    );

    const data = await response.json();

    return data[currency];
}

getCurrencyInfo("pkr").then((data) => {
    console.log(data);
});