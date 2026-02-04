const fs = require('fs');
const pdf = require('pdf-parse');
const path = require('path');

const files = [
    'public/Physics Chapter3 Motion and Pressure TB.pdf',
];

async function analyze() {
    for (const file of files) {
        const filePath = path.join(process.cwd(), file);
        if (fs.existsSync(filePath)) {
            console.log(`\n--- Analyzing ${file} ---`);
            const dataBuffer = fs.readFileSync(filePath);
            
            // Render specific pages if possible options
            // pdf-parse provides a render callback.
            
            const data = await pdf(dataBuffer);
            console.log(`Total Pages: ${data.numpages}`);
            
            // Parse is done on the whole file, but let's see if we can limit or find text by splitting pages?
            // pdf-parse output.text is the whole text.
            // It separates pages with form feed \f or distinct lines? 
            // Actually pdf-parse concatenates everything.
            
            // Let's print a chunk from the middle of the string
            const middle = Math.floor(data.text.length / 2);
            console.log('\n--- Text from middle of file ---');
            console.log(data.text.substring(middle, middle + 2000));
            
            // Check for Keywords
            const keywords = ['Speed', 'Pressure', 'Force', 'Graph', 'Atmospheric'];
            console.log('\n--- Keyword Check ---');
            keywords.forEach(k => {
                const count = (data.text.match(new RegExp(k, 'gi')) || []).length;
                console.log(`${k}: ${count}`);
            });
        }
    }
}

analyze();
