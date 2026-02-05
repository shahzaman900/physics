const fs = require('fs');
const pdf = require('pdf-parse');
const path = require('path');

const file = 'public/Physics 3 Motion and Pressure WB.pdf';

async function analyze() {
    const filePath = path.join(process.cwd(), file);
    if (!fs.existsSync(filePath)) {
        console.error('File not found');
        return;
    }

    const dataBuffer = fs.readFileSync(filePath);

    // Custom pagerender to handle page-by-page extraction
    // This function is detected by pdf-parse and called for each page
    function render_page(pageData) {
        // Look for patterns like "3.1", "3.2", or "Topic" in the page text
        const render_options = {
            // standard options
            normalizeWhitespace: true,
            disableCombineTextItems: false
        }
    
        return pageData.getTextContent(render_options)
            .then(function(textContent) {
                let lastY, text = '';
                for (let item of textContent.items) {
                    if (lastY == item.transform[5] || !lastY){
                        text += item.str;
                    }  
                    else{
                        text += '\n' + item.str;
                    }                                   
                    lastY = item.transform[5];
                }
                

                // Just log the first 50 lines to see structure
                if (pageNum === 1 || pageNum === 2) {
                    console.log(`--- Page ${pageNum} Content ---`);
                    console.log(text.substring(0, 1000));
                }

                // Loose search for any number-start line
                lines.forEach(line => {
                    const trimmed = line.trim();
                    if (/^\d+\./.test(trimmed) && trimmed.length < 50) {
                         console.log(`[Page ${pageNum}] Potential subtopic: ${trimmed}`);
                    }
                });
                
                return text;
            });
    }

    let options = {
        pagerender: render_page
    }

    console.log(`Analyzing ${file}...`);
    try {
        const data = await pdf(dataBuffer, options);
        // data.text will be the full text
        // But our console logs inside render_page should show findings per page (if any)
        
        console.log("Analysis Complete.");
        
        // Double check full text if render_page didn't print anything
        if (data.text.trim().length === 0) {
            console.log("WARNING: Extracted text is empty. This PDF is likely an image scan.");
        } else {
             console.log("PDF contains text. Length: " + data.text.length);
        }
        
    } catch (e) {
        console.error("Error analyzing PDF:", e);
    }
}

analyze();
