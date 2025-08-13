const express  = require("express");
const dotenv = require('dotenv');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { GoogleGenerativeAI } = require("@google/generative-ai");
dotenv.config();
const app = express();
app.use(express.json());


// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

const upload = multer({ dest: 'uploads/'});
// Function to call Gemini AI for text analysis
async function analyzeWithGemini(prompt) {
    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Error calling Gemini API", error);
        return null;
    }
}

app.post('/generate-text', async (req, res) => {
    const { prompt } = req.body;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        res.json({ output: response.text()});
    } catch (error) {
        res.status(500).json({ error: error.message});
        }
    });

const imageToGenerativePart = (filePath) => ({
  inlineData: {
    data: fs.readFileSync(filePath).toString('base64'),
    mimeType: 'image/png',
  },
});
app.post('/generate-from-image', upload.single('image'), async(req, res) => {
    const prompt = req.body.prompt || 'Describe the image';
    const image = imageToGenerativePart(req.file.path);
    try{
        const result = await model.generateContent(prompt, image);

        const response = await result.response;
        res.json({ output: response.text()});

    } catch (error) {
        res.status(500).json({error:error.message});
    } finally {
        fs.unlinkSync(req.file.path);
    }
});

app.post('/genereate-from-document', upload.single('document'), async(req,res)=>{
    const filePath = req.file.path;
    const buffer = fs.readFileSync(filePath);
    const base64Data = buffer.toString('base64');
    const mimeType = req.file.mimetype;

    try {
        const documentPart = {
            inlineData : {data: base64Data, mimeType}
        }
        const result = await model.generateContent(['Analyze the document', documentPart]);
        const response = await result.response;
        res.json({ output: response.text()});

    } catch (error) {
        res.status(500).json({error:error.message});
    } finally {
        fs.unlinkSync(req.file.path);
    }
})

// app.post('/generate-from-audio', upload.single('audio'), async(req,res)=>{
//     const filePath = req.file.path;
//     const buffer = fs.readFileSync(filePath);
//     const base64Audio = buffer.toString('base64');
//     const mimeType = req.file.mimetype;
//     const audioPart = {
//             inlineData : {data: base64Audio, mimeType}
//         }

//     try {
        
//         const result = await model.generateContent(['ATranscribe or analyze the following audio', audioPart]);
//         const response = await result.response;
//         res.json({ output: response.text()});

//     } catch (error) {
//         res.status(500).json({error:error.message});
//     } finally {
//         fs.unlinkSync(req.file.path);
//     }
// })

app.post('/generate-from-audio', upload.single('audio'), async(req, res) => {
    const audioBuffer = fs.readFileSync(req.file.path);
    const base64audio = audioBuffer.toString('base64');
    const audioPart = {
        inlineData: {
            data: base64audio,
            mimeType: req.file.mimetype
        }
    };
try {
        const result = await model.generateContent(['Transcribe or analyze the following audio', audioPart]);
        const response = await result.response;
        res.json({ output: response.text()});
    } catch (error){
        res.status(500).json({ error: error.message });
    } finally {
        fs.unlinkSync(req.file.path);
    }
    
})
// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});