import { StudyDocumentMeta } from '../data/curriculum';

export class WorkspaceApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function handleApiResponse(res: Response, fallbackMessage: string) {
  if (!res.ok) {
    let detail = fallbackMessage;
    try {
      const body = await res.json();
      if (body?.error?.message) {
        detail = body.error.message;
      }
    } catch {
      // Ignore JSON parse failures on error responses
    }
    throw new WorkspaceApiError(detail, res.status);
  }
  return res;
}

/**
 * Lists Google Docs created/opened by this app (strictly scoped by drive.file).
 */
export async function listStudyDocs(accessToken: string): Promise<StudyDocumentMeta[]> {
  const params = new URLSearchParams({
    q: "mimeType = 'application/vnd.google-apps.document' and trashed = false",
    orderBy: 'modifiedTime desc',
    pageSize: '25',
    fields: 'files(id,name,modifiedTime,webViewLink)',
  });

  const res = await handleApiResponse(
    await fetch(`https://www.googleapis.com/drive/v3/files?${params.toString()}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
    'Failed to load your Google Docs list.'
  );

  const data = await res.json();
  return (data.files ?? []) as StudyDocumentMeta[];
}

/**
 * Creates a natively formatted Google Doc by uploading semantic HTML with
 * Drive's HTML-to-Google-Docs conversion (headings, tables, bullets, code blocks).
 */
export async function createFormattedGoogleDoc(
  accessToken: string,
  title: string,
  htmlContent: string
): Promise<StudyDocumentMeta> {
  const boundary = `ml_study_boundary_${Date.now()}`;
  const metadata = {
    name: title,
    mimeType: 'application/vnd.google-apps.document',
  };

  const multipartBody = [
    `--${boundary}`,
    'Content-Type: application/json; charset=UTF-8',
    '',
    JSON.stringify(metadata),
    `--${boundary}`,
    'Content-Type: text/html; charset=UTF-8',
    '',
    htmlContent,
    `--${boundary}--`,
  ].join('\r\n');

  const res = await handleApiResponse(
    await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,modifiedTime,webViewLink',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': `multipart/related; boundary=${boundary}`,
        },
        body: multipartBody,
      }
    ),
    'Failed to create Google Doc.'
  );

  return (await res.json()) as StudyDocumentMeta;
}

/**
 * Appends structured study notes text to the end of an existing Google Doc
 * using the Google Docs API v1 batchUpdate endpoint.
 */
export async function appendToGoogleDoc(
  accessToken: string,
  documentId: string,
  textToAppend: string
): Promise<void> {
  await handleApiResponse(
    await fetch(`https://docs.googleapis.com/v1/documents/${encodeURIComponent(documentId)}:batchUpdate`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        requests: [
          {
            insertText: {
              endOfSegmentLocation: {},
              text: textToAppend,
            },
          },
        ],
      }),
    }),
    'Failed to update the selected Google Doc.'
  );
}

/**
 * Deletes an app-created Google Doc via Google Drive API v3.
 */
export async function deleteGoogleDoc(
  accessToken: string,
  documentId: string
): Promise<void> {
  await handleApiResponse(
    await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(documentId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
    'Failed to delete Google Doc.'
  );
}
