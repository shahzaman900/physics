const fs = require('fs');
const pdf = require('pdf-parse');
const path = require('path');

const files = [
    'public/Physics Chapter3 Motion and Pressure TB.pdf',
    'public/Physics 3 Motion and Pressure WB.pdf'
];

async function analyze() {
    for (const file of files) {
        const filePath = path.join(process.cwd(), file);
        if (fs.existsSync(filePath)) {
            console.log(`\n--- Analyzing ${file} ---`);
            const dataBuffer = fs.readFileSync(filePath);
            const data = await pdf(dataBuffer);
            
            // Print the first 5000 characters to get a sense of the structure
            console.log(data.text.substring(0, 5000));
            
            // Also try to find lines that look like headers (e.g., "3.1", "Topic")
            console.log('\n--- Potential Headers ---');
            const lines = data.text.split('\n');
            lines.forEach(line => {
                const trimmed = line.trim();
                // Match patterns like "3.1", "Topic 1", or purely uppercase lines that act as headers
                if (/^3\.\d+/.test(trimmed) || /Topic \d+/.test(trimmed) || (trimmed.length > 5 && trimmed.length < 50 && trimmed === trimmed.toUpperCase())) {
                    console.log(trimmed);
                }
            });
        } else {
            console.log(`File not found: ${file}`);
        }
    }
}

analyze();
