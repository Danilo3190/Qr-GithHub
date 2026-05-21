import * as QRCode from 'qrcode';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const githubUrl = 'https://github.com/Danilo3190?tab=repositories';
const outputPath = path.join(__dirname, 'github-qrcode.png');

// Configurações do QR Code
const options: QRCode.QRCodeRenderersOptions = {
    width: 300,
    margin: 2,
    color: {
        dark: '#000000',  // Cor do código
        light: '#FFFFFF'  // Cor do fundo
    }
};

// Gera o arquivo PNG
QRCode.toFile(outputPath, githubUrl, options, (err) => {
    if (err) {
        console.error('Erro ao gerar o QR Code:', err);
    } else {
        console.log(` QR Code gerado com sucesso em: ${outputPath}`);
    }
});