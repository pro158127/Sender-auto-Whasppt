const { Client, MessageMedia } = require('whatsapp-web.js');
const fs = require('fs');
const path = require('path');


// 📂 Archivos a enviar (ajusta las rutas)
const imagePath = 'D:\\Users\\WILLIAN SANCHEZ\\Desktop\\ENVIO DE MENSAJES\\kasa2.jpeg';
const pdfPath = 'D:\\Users\\WILLIAN SANCHEZ\\Desktop\\ENVIO DE MENSAJES\\port.pdf';

// 📱 Números en formato internacional con @c.us
const phoneNumbers = [
    '573186460757@c.us'
    // Agrega más números aquí
];

// 🔍 Posibles rutas de Chrome en Windows
const chromePaths = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    path.join(process.env.LOCALAPPDATA || "", "Google\\Chrome\\Application\\chrome.exe")
];

// 📌 Función para encontrar Chrome automáticamente
function findChrome() {
    for (const chromePath of chromePaths) {
        if (fs.existsSync(chromePath)) {
            console.log("✅ Chrome encontrado en:", chromePath);
            return chromePath;
        }
    }
    throw new Error("❌ No se encontró Chrome en las rutas conocidas.");
}

// 🚀 Cliente de WhatsApp con perfil 8
const client = new Client({
    puppeteer: {
        headless: false,
        executablePath: findChrome(),
        userDataDir: 'C:\\Users\\WILLIAN SANCHEZ\\AppData\\Local\\Google\\Chrome\\User Data\\',
        args: [
        
           '--profile-directory=Profile 8',
            '--disable-session-crashed-bubble',
            '--no-sandbox',
            '--app=https://web.whatsapp.com'
       
        ]
    }
});

// 📲 Evento QR (si es la primera vez)
client.on('qr', (qr) => {
    console.log('📷 Escanea este QR con tu WhatsApp si aparece:\n', qr);
});

// ✅ Cuando el cliente está listo
client.on('ready', async () => {
    console.log('✅ Cliente listo!');

    for (const phone of phoneNumbers) {
        try {
            console.log(`📤 Enviando a ${phone}...`);

            // Enviar imagen
            const imageMedia = MessageMedia.fromFilePath(imagePath);
            await client.sendMessage(phone, imageMedia, { caption: 'Mensaje con imagen' });
            console.log(`🖼️ Imagen enviada a ${phone}`);
            await new Promise(r => setTimeout(r, 2000));

            // Enviar PDF
            const pdfMedia = MessageMedia.fromFilePath(pdfPath);
            await client.sendMessage(phone, pdfMedia, { caption: 'Mensaje con PDF' });
            console.log(`📄 PDF enviado a ${phone}`);
            await new Promise(r => setTimeout(r, 2000));

        } catch (error) {
            console.error(`❌ Error enviando a ${phone}:`, error);
        }
    }

    console.log('✅ Todos los mensajes enviados.');
    await client.destroy();
});

// 🚦 Inicializar
client.initialize().catch(error => console.error('❌ Error al iniciar:', error));
