import sharp from 'sharp';
import { readdirSync, statSync } from 'fs';

const jobs = [
  { file: 'hero.jpg', width: 1600, quality: 68 },
  { file: 'dish1.jpg', width: 700, quality: 70 },
  { file: 'dish2.jpg', width: 700, quality: 70 },
  { file: 'dish3.jpg', width: 700, quality: 70 },
  { file: 'chef.jpg', width: 900, quality: 68 },
];

for (const job of jobs) {
  const input = `before/assets/img/${job.file}`;
  const outName = job.file.replace('.jpg', '.webp');
  const output = `after/assets/img/${outName}`;

  await sharp(input).resize({ width: job.width }).webp({ quality: job.quality }).toFile(output);

  const beforeSize = statSync(input).size;
  const afterSize = statSync(output).size;
  const reduction = (100 - (afterSize / beforeSize) * 100).toFixed(1);
  console.log(
    `${job.file}: ${(beforeSize / 1024 / 1024).toFixed(2)}MB -> ${outName}: ${(afterSize / 1024).toFixed(0)}KB (-${reduction}%)`
  );
}
