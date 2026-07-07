import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { writeFile } from 'node:fs/promises';

const doc = await PDFDocument.create();
doc.setTitle('Bhairab Patra - Resume');
doc.setAuthor('Bhairab Patra');

const font = await doc.embedFont(StandardFonts.Helvetica);
const bold = await doc.embedFont(StandardFonts.HelveticaBold);

const accent = rgb(0.39, 0.4, 0.95);
const dark = rgb(0.12, 0.12, 0.16);
const gray = rgb(0.35, 0.35, 0.42);

function drawHeading(page, text, y) {
  page.drawText(text, { x: 50, y, size: 13, font: bold, color: accent });
  page.drawLine({ start: { x: 50, y: y - 6 }, end: { x: 545, y: y - 6 }, thickness: 1, color: rgb(0.85, 0.85, 0.9) });
}

function drawLines(page, lines, x, startY, size, lineHeight, color, useFont) {
  let y = startY;
  for (const line of lines) {
    page.drawText(line, { x, y, size, font: useFont ?? font, color });
    y -= lineHeight;
  }
  return y;
}

// ---- Page 1 ----
const page1 = doc.addPage([595.28, 841.89]);
page1.drawText('Bhairab Patra', { x: 50, y: 780, size: 26, font: bold, color: dark });
page1.drawText('Senior Software Engineer', { x: 50, y: 756, size: 13, font, color: accent });
page1.drawText('bhairabpatra.iitd@gmail.com  |  India  |  linkedin.com/in  |  github.com', {
  x: 50, y: 736, size: 9.5, font, color: gray,
});

drawHeading(page1, 'PROFILE', 700);
drawLines(page1, [
  'Backend-leaning full-stack engineer with 10+ years designing and shipping enterprise-grade',
  'systems - from domain-driven Java microservices to responsive Angular front-ends. Experienced',
  'in containerized delivery with Docker & Kubernetes, event-driven architectures, and mentoring',
  'engineering teams on clean architecture and system design.',
], 50, 682, 10.5, 15, gray);

drawHeading(page1, 'SKILLS', 610);
drawLines(page1, [
  'Languages & Backend   Java, Spring Boot, Spring Cloud, REST APIs, Node.js',
  'Frontend               Angular, TypeScript, RxJS, NgRx, Nx Monorepo',
  'Cloud & DevOps          Docker, Kubernetes, Helm, CI/CD, GitHub Actions',
  'Architecture            Microservices, DDD, Event-Driven Systems, API Gateway, SOLID',
  'Data                    PostgreSQL, MongoDB, Redis, Kafka',
], 50, 592, 10, 16, gray);

drawHeading(page1, 'EXPERIENCE', 480);
let y = 462;
page1.drawText('Senior Software Engineer - Current Company', { x: 50, y, size: 11, font: bold, color: dark });
page1.drawText('2022 - Present', { x: 460, y, size: 9.5, font, color: gray });
y -= 16;
y = drawLines(page1, [
  '- Designed and containerized Java microservices (employee-service, department-service) on Kubernetes.',
  '- Led migration of a monolithic Angular app to an Nx-based monorepo across teams.',
  '- Introduced CI/CD pipelines and Helm charts, cutting deployment time from hours to minutes.',
], 58, y, 9.8, 15, gray);

y -= 14;
page1.drawText('Software Engineer - Previous Company', { x: 50, y, size: 11, font: bold, color: dark });
page1.drawText('2018 - 2022', { x: 460, y, size: 9.5, font, color: gray });
y -= 16;
y = drawLines(page1, [
  '- Built and maintained REST APIs powering customer-facing Angular applications at scale.',
  '- Defined domain boundaries with DDD; mentored junior engineers on testing and design.',
], 58, y, 9.8, 15, gray);

page1.drawText('This is placeholder sample content - replace with your real resume PDF at public/assets/resume.pdf', {
  x: 50, y: 40, size: 8, font, color: rgb(0.6, 0.6, 0.68),
});

// ---- Page 2 ----
const page2 = doc.addPage([595.28, 841.89]);
drawHeading(page2, 'PROJECTS', 780);
y = 758;
page2.drawText('Ecommerce Platform', { x: 50, y, size: 11, font: bold, color: dark });
y -= 15;
y = drawLines(page2, [
  'Nx Angular monorepo powering a modular ecommerce storefront and admin console, with shared',
  'design-system libraries and independently deployable apps.',
], 50, y, 9.8, 15, gray);

y -= 12;
page2.drawText('Microservices Suite', { x: 50, y, size: 11, font: bold, color: dark });
y -= 15;
y = drawLines(page2, [
  'Domain-driven Java microservices containerized and deployed on Kubernetes with service',
  'discovery and centralized configuration.',
], 50, y, 9.8, 15, gray);

drawHeading(page2, 'EDUCATION', 660);
drawLines(page2, [
  'B.Tech in Computer Science - University Name, Graduation Year',
], 50, 642, 10, 15, gray);

doc.setSubject('Sample placeholder resume for portfolio site');

const bytes = await doc.save();
await writeFile(new URL('../public/assets/resume.pdf', import.meta.url), bytes);
console.log('Wrote public/assets/resume.pdf');
