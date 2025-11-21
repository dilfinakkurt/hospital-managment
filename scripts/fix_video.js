const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

const INPUT_WEBP = 'demo_video.webp';
const TEMP_MP4 = 'temp_video.mp4';
const INPUT_AUDIO = 'narration.mp3';
const OUTPUT_FINAL = 'demo_with_sound.mp4';

function runCommand(command) {
    return new Promise((resolve, reject) => {
        console.log(`Running: ${command}`);
        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error(`Error: ${error.message}`);
                reject(error);
                return;
            }
            if (stderr) console.error(`ffmpeg stderr: ${stderr}`);
            resolve(stdout);
        });
    });
}

async function main() {
    try {
        // Step 1: Convert WebP to MP4 (no audio)
        // We loop it 1 time (standard) but since it's animated, we just convert it.
        // If it's too short, we might need to loop it, but let's just convert first.
        console.log('Step 1: Converting WebP to MP4...');
        if (fs.existsSync(TEMP_MP4)) fs.unlinkSync(TEMP_MP4);

        // Simple conversion
        await runCommand(`"${ffmpegPath}" -i ${INPUT_WEBP} -c:v libx264 -pix_fmt yuv420p ${TEMP_MP4}`);

        // Step 2: Merge Audio
        console.log('Step 2: Merging Audio...');
        if (fs.existsSync(OUTPUT_FINAL)) fs.unlinkSync(OUTPUT_FINAL);

        // Merge, stream copy video, re-encode audio if needed (or just copy if mp3 is fine, but aac is better for mp4)
        // -stream_loop -1 for video input might be needed if video is shorter than audio
        // Let's check duration. Usually narration is longer than a quick demo.
        // We will loop the video to match audio duration.

        await runCommand(`"${ffmpegPath}" -stream_loop -1 -i ${TEMP_MP4} -i ${INPUT_AUDIO} -c:v copy -c:a aac -shortest ${OUTPUT_FINAL}`);

        console.log('Success! Video generated at:', OUTPUT_FINAL);

        // Cleanup
        if (fs.existsSync(TEMP_MP4)) fs.unlinkSync(TEMP_MP4);

    } catch (error) {
        console.error('Failed to generate video:', error);
    }
}

main();
