import { NextResponse } from 'next/server';
import { getAdmin } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import Feedback from '@/models/Feedback';
import { relationships } from '@/lib/questions';

export const runtime = 'nodejs';

const COLUMNS = [
  ['Submitted At', (row) => (row.createdAt ? new Date(row.createdAt).toISOString() : '')],
  ['Full Name', (row) => row.fullName || ''],
  ['Mobile Number', (row) => row.mobileNumber || ''],
  ['Email', (row) => row.email || ''],
  ['Profession', (row) => row.profession || ''],
  ['Relationship', (row) => row.relationship || ''],
  ['Five Strongest Qualities', (row) => row.positiveQualities || ''],
  ['Most Admired Quality', (row) => row.mostAdmiredQuality || ''],
  ['Unique Personality Traits', (row) => row.uniqueTraits || ''],
  ['Three Weaknesses & Patterns', (row) => row.weaknesses || ''],
  ['Unintentional Negative Behaviours', (row) => row.negativeBehaviours || ''],
  ['Uncomfortable Truth', (row) => row.uncomfortableTruth || ''],
  ['Untapped Potential', (row) => row.untappedPotential || ''],
  ['Three Pieces of Advice', (row) => row.personalAdvice || ''],
  ['Final Message', (row) => row.finalMessage || ''],
];

function sanitizeFormulaCell(value) {
  const str = String(value ?? '');
  return /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
}

function escapeCsvCell(value) {
  const safe = sanitizeFormulaCell(value).replace(/"/g, '""');
  return `"${safe}"`;
}

function escapeXml(value) {
  return sanitizeFormulaCell(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildCsv(rows) {
  const header = COLUMNS.map(([title]) => escapeCsvCell(title)).join(',');
  const lines = rows.map((row) => COLUMNS.map(([, getter]) => escapeCsvCell(getter(row))).join(','));
  return `\uFEFF${[header, ...lines].join('\r\n')}`;
}

function buildExcelXml(rows) {
  const headerRow = `<Row>${COLUMNS.map(
    ([title]) => `<Cell ss:StyleID="Header"><Data ss:Type="String">${escapeXml(title)}</Data></Cell>`
  ).join('')}</Row>`;

  const dataRows = rows
    .map(
      (row) =>
        `<Row>${COLUMNS.map(
          ([, getter]) => `<Cell><Data ss:Type="String">${escapeXml(getter(row))}</Data></Cell>`
        ).join('')}</Row>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal">
   <Alignment ss:Vertical="Top" ss:WrapText="1"/>
  </Style>
  <Style ss:ID="Header">
   <Font ss:Bold="1"/>
   <Interior ss:Color="#F4E7E3" ss:Pattern="Solid"/>
  </Style>
 </Styles>
 <Worksheet ss:Name="Know Khushi Better">
  <Table>
   ${headerRow}
   ${dataRows}
  </Table>
 </Worksheet>
</Workbook>`;
}

export async function GET(request) {
  const session = await getAdmin().catch(() => null);
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get('format') === 'excel' ? 'excel' : 'csv';
  const relationship = searchParams.get('relationship')?.trim() || '';
  const sortParam = searchParams.get('sort') === 'oldest' ? 1 : -1;

  const filter = {};
  if (relationship && relationships.includes(relationship)) {
    filter.relationship = relationship;
  }

  try {
    await connectDB();
    const rows = await Feedback.find(filter)
      .sort({ createdAt: sortParam })
      .select('-__v')
      .lean();

    const dateStamp = new Date().toISOString().slice(0, 10);

    if (format === 'excel') {
      const xml = buildExcelXml(rows);
      return new NextResponse(xml, {
        status: 200,
        headers: {
          'Content-Type': 'application/vnd.ms-excel; charset=utf-8',
          'Content-Disposition': `attachment; filename="know-khushi-better-${dateStamp}.xls"`,
          'Cache-Control': 'no-store',
        },
      });
    }

    const csv = buildCsv(rows);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="know-khushi-better-${dateStamp}.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('Export error:', error);
    return NextResponse.json({ error: 'Failed to export responses.' }, { status: 500 });
  }
}
