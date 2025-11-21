const fs = require('fs');
const path = require('path');
const googleTTS = require('google-tts-api');
const ffmpeg = require('fluent-ffmpeg');
const ffmpegPath = require('ffmpeg-static');

// Set ffmpeg path
ffmpeg.setFfmpegPath(ffmpegPath);

const OUTPUT_AUDIO = 'narration.mp3';
const INPUT_VIDEO = 'demo_video.webp';
const OUTPUT_VIDEO = 'demo_with_sound.mp4';

const narrationText =
    "Welcome to the Hospital Management System. " +
    "This application is built with Next.js and Tailwind CSS. " +
    "Here on the Dashboard, we can see real-time counters for Patients, Doctors, and Appointments. " +
    "Let's navigate to the Patient Management section. Here we can see a list of all registered patients. " +
    "To register a new patient, we click the Add Patient button. This form includes validation. " +
    "Next, we have the Doctors section, listing our medical staff. " +
    "Finally, the Appointment System allows us to track patient visits. " +
    "Thank you for watching.";

async function generateAudio() {
    console.log('Generating audio...');
    try {
        // Get audio URL (limit 200 chars, so we might need to split or use a different method if long, 
        // but google-tts-api handles splitting usually or we keep it short)
        // Actually google-tts-api has a limit. Let's split manually if needed or use getAllAudioUrls

        const results = await googleTTS.getAllAudioBase64(narrationText, {
            lang: 'en',
            slow: false,
            host: 'https://translate.google.com',
            timeout: 10000,
        });

        // Combine base64 audio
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

function mergeVideo() {
    console.log('Merging video and audio...');
    return new Promise((resolve, reject) => {
        ffmpeg()
            .input(INPUT_VIDEO)
            .inputOptions(['-loop 1']) // Loop the image/video if it's a single frame or short
            .input(OUTPUT_AUDIO)
            .outputOptions([
                '-c:v libx264',
                '-t 30', // Set duration to 30 seconds (approx audio length)
                '-pix_fmt yuv420p',
                '-shortest',
                '-movflags +faststart'
            ])
            .save(OUTPUT_VIDEO)
            .on('end', () => {
                console.log('Video created successfully:', OUTPUT_VIDEO);
                resolve();
            })
            .on('error', (err) => {
                console.error('Error merging video:', err);
                reject(err);
            });
    });
}

async function main() {
    if (!fs.existsSync(INPUT_VIDEO)) {
        console.error('Input video not found:', INPUT_VIDEO);
        return;
    }

    const audioSuccess = await generateAudio();
    if (audioSuccess) {
        await mergeVideo();
    }
}

main();
