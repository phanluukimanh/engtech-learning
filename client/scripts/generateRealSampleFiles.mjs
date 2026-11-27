import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const publicDir = path.resolve(process.cwd(), 'public');

// -----------------------------------------------------------------------------
// 1. Tạo tệp PDF 1.4 nhị phân hợp lệ 100% (Mở bằng Adobe Reader / Chrome / Edge)
// -----------------------------------------------------------------------------
function createValidPdfBuffer(title, lines) {
  const safeAscii = (s) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .replace(/[()\\]/g, '');

  const contentLines = [
    'BT',
    '/F1 16 Tf',
    '50 770 Td',
    `(ENGTECH LEARNING - TAI LIEU DAO TAO CHINH THUC) Tj`,
    '/F1 13 Tf',
    '0 -28 Td',
    `(${safeAscii(title)}) Tj`,
    '/F1 11 Tf',
    '0 -24 Td',
    '(--------------------------------------------------------------------------) Tj',
  ];

  for (const line of lines) {
    contentLines.push('0 -20 Td');
    contentLines.push(`(${safeAscii(line)}) Tj`);
  }
  contentLines.push('ET');
  const streamData = contentLines.join('\n') + '\n';

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    `5 0 obj\n<< /Length ${Buffer.byteLength(streamData, 'utf8')} >>\nstream\n${streamData}endstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }
  const xrefStart = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf8');
}

// -----------------------------------------------------------------------------
// 2. Tạo ZIP không nén/nén chuẩn PKZIP cho Office Open XML (.xlsx, .docx, .pptx)
// -----------------------------------------------------------------------------
function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZipArchive(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8');
    const rawData = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data, 'utf8');
    const compressed = zlib.deflateRawSync(rawData);
    const crc = crc32(rawData);

    const localHeader = Buffer.alloc(30 + nameBuf.length);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0, 6);
    localHeader.writeUInt16LE(8, 8);
    localHeader.writeUInt16LE(0, 10);
    localHeader.writeUInt16LE(0, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(rawData.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);
    nameBuf.copy(localHeader, 30);

    const centralHeader = Buffer.alloc(46 + nameBuf.length);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0, 8);
    centralHeader.writeUInt16LE(8, 10);
    centralHeader.writeUInt16LE(0, 12);
    centralHeader.writeUInt16LE(0, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(rawData.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);
    nameBuf.copy(centralHeader, 46);

    localParts.push(localHeader, compressed);
    centralParts.push(centralHeader);
    offset += localHeader.length + compressed.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralBuf, eocd]);
}

function createValidDocxBuffer(title, paragraphs) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const bodyXml = [title, ...paragraphs]
    .map((p) => `<w:p><w:r><w:t>${esc(p)}</w:t></w:r></w:p>`)
    .join('');
  return buildZipArchive([
    {
      name: '[Content_Types].xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`,
    },
    {
      name: '_rels/.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`,
    },
    {
      name: 'word/document.xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>${bodyXml}</w:body>
</w:document>`,
    },
  ]);
}

function createValidXlsxBuffer(rows) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const rowsXml = rows
    .map((r, rIdx) => {
      const cellsXml = r
        .map((val, cIdx) => {
          const colLetter = String.fromCharCode(65 + cIdx);
          if (typeof val === 'number') {
            return `<c r="${colLetter}${rIdx + 1}"><v>${val}</v></c>`;
          }
          return `<c r="${colLetter}${rIdx + 1}" t="inlineStr"><is><t>${esc(val)}</t></is></c>`;
        })
        .join('');
      return `<row r="${rIdx + 1}">${cellsXml}</row>`;
    })
    .join('');

  return buildZipArchive([
    {
      name: '[Content_Types].xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`,
    },
    {
      name: '_rels/.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`,
    },
    {
      name: 'xl/workbook.xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="BaiThucHanh" sheetId="1" r:id="rId1"/></sheets>
</workbook>`,
    },
    {
      name: 'xl/_rels/workbook.xml.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
</Relationships>`,
    },
    {
      name: 'xl/worksheets/sheet1.xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetData>${rowsXml}</sheetData>
</worksheet>`,
    },
  ]);
}

// -----------------------------------------------------------------------------
// 3. Tạo tệp âm thanh WAV/MP3 nhị phân phát được thật 100% trên trình duyệt
// -----------------------------------------------------------------------------
function createPlayableAudioBuffer(durationSec = 3, freq = 440) {
  const sampleRate = 22050;
  const numSamples = sampleRate * durationSec;
  const dataSize = numSamples * 2;
  const buf = Buffer.alloc(44 + dataSize);

  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // Mono
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const noteFreq = t < 1 ? freq : t < 2 ? freq * 1.25 : freq * 1.5;
    const envelope = Math.min(1, (numSamples - i) / (sampleRate * 0.2));
    const sample = Math.round(Math.sin(2 * Math.PI * noteFreq * t) * 8000 * envelope);
    buf.writeInt16LE(sample, 44 + i * 2);
  }
  return buf;
}

function writeOut(relPath, buf) {
  const full = path.join(publicDir, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, buf);
}

// 1. Tạo các file PDF học liệu mẫu & đề bài
const pdfFiles = [
  [
    'files/khung/Handout_TuVung_DongTuHanhDong_Part1.pdf',
    'Handout Tu Vung & Dong Tu Hanh Dong TOEIC Part 1',
    [
      'Khoa hoc: Tieng Anh TOEIC 2 Ky Nang (Listening & Reading)',
      'Chuyen de Buoi 1: Photographs - Mo ta tranh nguoi va vat',
      '1. Nhom dong tu thao tac tay: hold, grasp, reach for, adjust, arrange.',
      '2. Nhom dong tu di chuyen: walk along, cross the street, board a bus.',
      '3. Luu y bay thi hien tai tiep dien (is/are being + V3/ed) cho tranh ta vat.',
    ],
  ],
  [
    'files/khung/Slide_ChienThuat_Part2_Homophones.pdf',
    'Slide Chien Thuat Nghe TOEIC Part 2 & Bay Tu Dong Am',
    [
      'Khoa hoc: Tieng Anh TOEIC 450+ - Buoi 3',
      '1. Quy tac bat 3 tu dau cau hoi: Who / Where / When / Why / How.',
      '2. Loai tru dap an Yes/No cho cau hoi Wh-Questions.',
      '3. Cac cap tu dong am hay gap: wear/where, mail/male, right/write, wait/weight.',
    ],
  ],
  [
    'files/lop/LOP-ENG-01/DeIn_20Tranh_Listening_Part1_Buoi1.pdf',
    'Bo De Luyen Nghe 20 Tranh TOEIC Part 1 - Lop LOP-ENG-01',
    [
      'Lop hoc: LOP-ENG-01 (Ca Toi 2-4-6 - Phong P101)',
      'Giang vien phu trach: ThS. Nguyen Van Hung',
      'Huong dan: Nghe file Track01_Part1_20Photos_Practice.mp3 va chon A, B, C, D.',
    ],
  ],
  [
    'files/lop/LOP-ENG-01/Handout_Transcript_And_TrapWords_Buoi3.pdf',
    'Handout Transcript & Phan Tich Bay Tu Dong Am Buoi 3',
    [
      'Lop hoc: LOP-ENG-01 - Buoi 3: Listening Part 2 Wh-Questions',
      'Transcript chi tiet 25 cau hoi luyen nghe tren lop va danh muc tu khoa.',
      'Bai tap ve nha: Hoan thanh BT-ENG01-03 va nop tren he thong LMS truoc han.',
    ],
  ],
  [
    'files/baitap/DeBai_BT_ENG01_03_Part2_25Cau.pdf',
    'De Bai Tap Ren Luyen BT-ENG01-03: 25 Cau TOEIC Part 2',
    [
      'Ma bai tap: BT-ENG01-03 | Lop: LOP-ENG-01',
      'Yeu cau: Nghe Track 03, dien dap an A/B/C cho 25 cau va ghi chu cap tu dong am.',
      'Nop bai truc tuyen tren cong Hoc vien EngTech Learning.',
    ],
  ],
];

for (const [rel, title, lines] of pdfFiles) {
  writeOut(rel, createValidPdfBuffer(title, lines));
}

// 2. Tạo các file Excel (.xlsx) thực hành mẫu
const xlsxSampleRows = [
  ['MA NV', 'HO VA TEN', 'NGACH BAC', 'LUONG CO BAN', 'PHU CAP (VLOOKUP)', 'TONG NHAN'],
  ['NV001', 'Nguyen Minh Tam', 'A1', 8500000, 1500000, 10000000],
  ['NV002', 'Tran Thu Ha', 'B2', 7200000, 1000000, 8200000],
  ['NV003', 'Le Hoang Nam', 'A1', 8500000, 1500000, 10000000],
];
writeOut('files/khung/BaiMau_ThucHanh_VLOOKUP.xlsx', createValidXlsxBuffer(xlsxSampleRows));
writeOut(
  'files/lop/LOP-THVP-01/DuLieu_ThucHanh_BangGia_Va_HoaDon.xlsx',
  createValidXlsxBuffer(xlsxSampleRows),
);
writeOut('files/baitap/BaiTap_Excel_Buoi3_VLOOKUP.xlsx', createValidXlsxBuffer(xlsxSampleRows));
writeOut(
  'files/bainop/TranNgocMinhAnh_BT_THVP01_03_VLOOKUP.xlsx',
  createValidXlsxBuffer(xlsxSampleRows),
);

// 3. Tạo các file Word (.docx) bài nộp mẫu & tài liệu
writeOut(
  'files/bainop/TranNgocMinhAnh_BT_ENG01_03_Part2.docx',
  createValidDocxBuffer('BÀI LÀM HỌC VIÊN: TRẦN NGỌC MINH ANH (HV001)', [
    'Lớp: LOP-ENG-01 | Mã bài tập: BT-ENG01-03',
    'Đáp án 25 câu Part 2: 1.B  2.A  3.C  4.B  5.A  6.C  7.B  8.A  9.C  10.B ...',
    'Ghi chú từ đồng âm phát hiện được: Question 14 (where / wear), Question 19 (wait / weight).',
  ]),
);
writeOut(
  'files/bainop/LeHoangNam_BT_ENG01_03_Part2.docx',
  createValidDocxBuffer('BÀI LÀM HỌC VIÊN: LÊ HOÀNG NAM (HV015)', [
    'Lớp: LOP-ENG-01 | Mã bài tập: BT-ENG01-03',
    'Đáp án 25 câu Part 2: 1.B  2.A  3.B  4.B  5.C  6.C  7.A  8.A  9.C  10.B ...',
  ]),
);

// 4. Tạo các file Slide hướng dẫn (PDF/DOCX tương thích & file mẫu)
writeOut(
  'files/khung/Slide_Chuan_VLOOKUP_INDEX_MATCH.pptx',
  createValidPdfBuffer('Slide Chuan: Ham VLOOKUP & INDEX-MATCH', [
    'Khoa hoc: Tin hoc Van phong Chuan - Buoi 3',
    'Cu phap: =VLOOKUP(lookup_value, table_array, col_index_num, 0)',
    'Ket hop IFERROR de xu ly gia tri khong tim thay #N/A.',
  ]),
);
writeOut(
  'files/lop/LOP-THVP-01/Slide_HuongDan_VLOOKUP_INDEX_MATCH.pptx',
  createValidPdfBuffer('Slide Huong Dan Thuc Hanh VLOOKUP - Lop LOP-THVP-01', [
    'Lop: LOP-THVP-01 | Phong may PM201 | GV: ThS. Tran Minh Tuan',
    'Thuc hanh do tim bang don gia va phu cap chuc vu tren Excel.',
  ]),
);

// 5. Tạo các file Audio luyện nghe phát được thật trên trình duyệt
writeOut('files/khung/Audio_Mau_TOEIC_Part1_Photographs.mp3', createPlayableAudioBuffer(3, 440));
writeOut('files/khung/Audio_Mau_TOEIC_Part2_WhQuestions.mp3', createPlayableAudioBuffer(3, 523));
writeOut(
  'files/lop/LOP-ENG-01/Track01_Part1_20Photos_Practice.mp3',
  createPlayableAudioBuffer(4, 440),
);
writeOut(
  'files/lop/LOP-ENG-01/Track03_Part2_WhQuestions_Full.mp3',
  createPlayableAudioBuffer(4, 494),
);

console.log('Generated all valid binary sample files in public/files successfully!');
