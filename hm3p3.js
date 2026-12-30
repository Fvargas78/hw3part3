
// Temperature Converter

function convertTemperature(direction) {

    const input = document.getElementById("temperature").value;
    const results = document.getElementById("results");

    // Validate input

    if (input.trim() === "" || !Number.isFinite(Number(input))) {
        results.value = "Please enter a valid temperature.";
        return;
    }

    const temperature = Number(input);

    let converted;
    let unit;

    // Perform temperature conversion

    if (direction === "fahrenheit") {

        converted = (temperature * 9 / 5) + 32;
        unit = "°F";

    } else {

        converted = (temperature - 32) * 5 / 9;
        unit = "°C";

    }

    // Display results

    results.value = `${converted.toFixed(2)} ${unit}`;
}

// Reset the converter

function resetConverter() {

    document.getElementById("temperature").value = "";
    document.getElementById("results").value = "";

}
