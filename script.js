function displayMessage(message, type = 'error') {
    const box = document.getElementById('fileMessageBox');
    box.textContent = message;
    box.style.display = 'block';

    if (type === 'error') {
        box.style.border = '1px solid red';
        box.style.backgroundColor = '#ffdddd';
        box.style.color = '#cc0000';
    } else {
        box.style.border = '1px solid green';
        box.style.backgroundColor = '#ddffdd';
        box.style.color = '#006600';
    }
}

function clearMessage() {
    document.getElementById('fileMessageBox').style.display = 'none';
}

function countLetters(text) {
    const cleanText = text.toLowerCase();
    let vowelCount = 0;
    let consonantCount = 0;
    const vowels = new Set(['a', 'e', 'i', 'o', 'u']);

    for (let i = 0; i < cleanText.length; i++) {
        const char = cleanText[i];

        if (char >= 'a' && char <= 'z') {
            if (vowels.has(char)) {
                vowelCount++;
            } else {
                consonantCount++;
            }
        }
    }
    return { vowels: vowelCount, consonants: consonantCount };
}
function handleFileInput(event) {
    clearMessage();
    const file = event.target.files[0];

    if (!file || file.type !== 'text/plain') {
        if (!file) return;
        displayMessage('Error');
        return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
        const textContent = e.target.result;
        try {

            const { vowels, consonants } = countLetters(textContent); 

            document.getElementById('vowelCount').innerHTML = `Vowels: <strong>${vowels}</strong>`;
            document.getElementById('consonantCount').innerHTML = `Consonants: <strong>${consonants}</strong>`;

            displayMessage('Complete');

        } catch (error) {
            console.error("Process failed:", error);
            displayMessage('An error occurred');
        }
    };

    reader.onerror = () => {
        displayMessage('Failed to read');
    };

    reader.readAsText(file);
}

document.getElementById('fileInput').addEventListener('change', handleFileInput);


function calculateBMI(weightLbs, heightFeet, heightInches) {
    if (weightLbs <= 0 || heightFeet < 0 || heightInches < 0 || (heightFeet === 0 && heightInches === 0)) {
        return null;
    }
    const totalInches = (heightFeet * 12) + heightInches;
    if (totalInches <= 0) {
        return null;
    }
    const bmi = (weightLbs / (totalInches * totalInches)) * 703;
    return parseFloat(bmi.toFixed(1));
}

function getBMICategory(bmi) {
    let category = "Unknown";
    let color = "black";

    if (bmi < 18.5) {
        category = "You are too skinny";
        color = "orange";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = "You are in normal range";
        color = "green";
    } else if (bmi >= 25.0 && bmi <= 29.9) {
        category = "You are slightly overweight";
        color = "darkorange";
    } else if (bmi >= 30.0) {
        category = "You need to stop eating";
        color = "red";
    }

    return { category, color };
}


function updateBMI() {
    const weightLbs = parseFloat(document.getElementById('weightLbs').value) || 0;
    const heightFeet = parseFloat(document.getElementById('heightFeet').value) || 0;
    const heightInches = parseFloat(document.getElementById('heightInches').value) || 0;

    const bmiResultEl = document.getElementById('bmiResult');
    const bmiCategoryEl = document.getElementById('bmiCategory');

    const bmi = calculateBMI(weightLbs, heightFeet, heightInches);

    if (bmi !== null && weightLbs > 0) {
        const { category, color } = getBMICategory(bmi);

        bmiResultEl.textContent = bmi.toFixed(1);
        bmiCategoryEl.textContent = category;
        bmiCategoryEl.style.color = color;
        bmiResultEl.style.color = color;

    } else {
        bmiResultEl.textContent = "0.0";
        bmiResultEl.style.color = 'red';
        bmiCategoryEl.textContent = "Enter values above";
        bmiCategoryEl.style.color = 'red';
    }
}

const bmiInputs = ['weightLbs', 'heightFeet', 'heightInches'];
bmiInputs.forEach(id => {
    document.getElementById(id).addEventListener('input', updateBMI);
});