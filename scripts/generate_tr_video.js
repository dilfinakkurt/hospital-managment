const fs = require('fs');
const path = require('path');
const googleTTS = require('google-tts-api');
const sharp = require('sharp');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');

ffmpeg.setFfmpegPath(ffmpegPath);

const INPUT_WEBP = 'demo_video_extra_long_retry_1763744102577.webp';
const TEMP_GIF = 'temp_video.gif';
const OUTPUT_AUDIO = 'narration_tr_extra_long.mp3';
const OUTPUT_VIDEO = 'demo_video_tr_extra_long.mp4';

const narrationText =
    "Hastane Yönetim Sistemine hoş geldiniz. Şu an Ana Gösterge Panelindeyiz. Bu panel, hastane yöneticileri için kritik verileri anlık olarak sunar. " +
    "Kartların üzerine geldiğimizde, detaylı istatistiklere hızlıca erişebileceğimizi görüyoruz. Tasarımımız, kullanıcı deneyimini en üst düzeye çıkarmak için modern ve sade tutulmuştur. " +
    "Şimdi sol menüden Hasta Yönetimi sayfasına geçelim. Bu liste, hastanemizdeki tüm kayıtlı hastaları içerir. " +
    "Arama fonksiyonunu test edelim. Örneğin 'Fatma' ismini arıyoruz... Sistem anında filtreleme yaparak sonuçları getiriyor. " +
    "Yeni bir hasta kaydı yapalım. 'Hasta Ekle' butonuna tıklıyoruz. Form alanlarını doldururken, sistemin veri girişini ne kadar kolaylaştırdığını görebilirsiniz. " +
    "Ad soyad, telefon gibi bilgileri girdikten sonra kaydetme işlemi saniyeler içinde gerçekleşir. " +
    "Sırada Doktorlar sayfamız var. Uzman kadromuzu burada, branşlarına göre ayrılmış kartlar halinde görüntülüyoruz. Her kart, doktorun uzmanlık alanını net bir şekilde belirtir. " +
    "Son olarak Randevu Sistemine göz atalım. Burası, hastane işleyişinin kalbidir. " +
    "Randevuların durumunu tek tıkla değiştirebiliriz. Örneğin bir randevuyu tamamlandı olarak işaretleyebilir veya iptal edebiliriz. Renk kodları sayesinde durum takibi çok kolaydır. " +
    "İzlediğiniz için teşekkür ederim.";

async function generateAudio() {
    console.log('Generating Turkish audio...');
    try {
        const results = await googleTTS.getAllAudioBase64(narrationText, {
            lang: 'tr',
            slow: false,
            host: 'https://translate.google.com',
            timeout: 10000,
        });

        const combinedBase64 = results.map(r => r.base64).join('');
        const buffer = Buffer.from(combinedBase64, 'base64');
        fs.writeFileSync(OUTPUT_AUDIO, buffer);
        console.log('Audio generated:', OUTPUT_AUDIO);
        return true;
    } catch (error) {
        console.error('Error generating audio:', error);
        return false;
    }
}

async function convertWebPtoGIF() {
    console.log('Converting WebP to GIF using Sharp...');
    try {
        await sharp(INPUT_WEBP, { animated: true, limitInputPixels: false })
            .toFormat('gif')
            .toFile(TEMP_GIF);
        console.log('Converted to GIF:', TEMP_GIF);
        return true;
    } catch (error) {
        console.error('Error converting WebP to GIF:', error);
        return false;
    }
}

function mergeVideo() {
    console.log('Merging video and audio...');
    return new Promise((resolve, reject) => {
        ffmpeg()
            .input(TEMP_GIF)
            .inputOptions(['-stream_loop -1'])
            .input(OUTPUT_AUDIO)
            .outputOptions([
                '-c:v libx264',
                '-pix_fmt yuv420p',
                '-shortest',
                '-movflags +faststart'
            ])
            .save(OUTPUT_VIDEO)
            .on('end', () => {
                console.log('Success! Video created:', OUTPUT_VIDEO);
                resolve();
            })
            .on('error', (err) => {
                console.error('Error merging video:', err);
                reject(err);
            });
    });
}

async function main() {
    if (!fs.existsSync(INPUT_WEBP)) {
        console.error('Input video not found:', INPUT_WEBP);
        return;
    }

    const audioSuccess = await generateAudio();
    if (!audioSuccess) return;

    const convertSuccess = await convertWebPtoGIF();
    if (!convertSuccess) return;

    await mergeVideo();

    // Cleanup commented out for debugging
    // if (fs.existsSync(TEMP_GIF)) fs.unlinkSync(TEMP_GIF);
}

main();
