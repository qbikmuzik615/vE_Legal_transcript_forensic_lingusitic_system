export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  owners?: { displayName: string; photoLink?: string }[];
}

/**
 * Lists files from Google Drive. Can filter by folder or name query.
 */
export async function listDriveFiles(
  accessToken: string,
  folderId?: string,
  searchText?: string
): Promise<DriveFile[]> {
  let q = "trashed = false";
  
  if (folderId) {
    q += ` and '${folderId}' in parents`;
  } else {
    // If no specific folder, let's default to root if desired, or general list
    // Let's allow general searching but exclude sub-folders from standard root lists unless requested
  }

  if (searchText) {
    q += ` and name contains '${searchText.replace(/'/g, "\\'")}'`;
  }

  const fields = "files(id, name, mimeType, size, modifiedTime, owners(displayName, photoLink))";
  const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=${encodeURIComponent(fields)}&orderBy=folder,name`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Drive API error listing files: ${res.statusText} (${errText})`);
  }

  const data = await res.json();
  return data.files || [];
}

/**
 * Downloads a text-based file from Google Drive.
 * Expands binary Google Docs assets into readable text format.
 */
export async function downloadFileContent(
  accessToken: string,
  file: DriveFile
): Promise<string> {
  let url = `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`;

  // Google Docs cannot be downloaded directly with ?alt=media, they must be exported
  if (file.mimeType === "application/vnd.google-apps.document") {
    url = `https://www.googleapis.com/drive/v3/files/${file.id}/export?mimeType=text/plain`;
  }

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Drive API error downloading content: ${res.statusText} (${errText})`);
  }

  return await res.text();
}

/**
 * Uploads/Creates a new text file or JSON analysis file in Google Drive.
 */
export async function createDriveFile(
  accessToken: string,
  fileName: string,
  content: string,
  mimeType: string = "text/plain",
  parentId?: string
): Promise<DriveFile> {
  const metadata: any = {
    name: fileName,
    mimeType: mimeType,
  };

  if (parentId) {
    metadata.parents = [parentId];
  }

  // We use multipart/related upload to combine metadata and data in one simple request
  const boundary = "-------314159265358979323846";
  const delimiter = `\r\n--${boundary}\r\n`;
  const closeDelimiter = `\r\n--${boundary}--`;

  const contentType = "multipart/related; boundary=" + boundary;
  
  const body =
    delimiter +
    "Content-Type: application/json; charset=UTF-8\r\n\r\n" +
    JSON.stringify(metadata) +
    delimiter +
    `Content-Type: ${mimeType}; charset=UTF-8\r\n\r\n` +
    content +
    closeDelimiter;

  const res = await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,mimeType,size,modifiedTime", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": contentType,
    },
    body: body,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Drive API error creating file: ${res.statusText} (${errText})`);
  }

  return await res.json();
}

/**
 * Creates a new folder in Google Drive.
 */
export async function createDriveFolder(
  accessToken: string,
  folderName: string,
  parentId?: string
): Promise<DriveFile> {
  const metadata: any = {
    name: folderName,
    mimeType: "application/vnd.google-apps.folder",
  };

  if (parentId) {
    metadata.parents = [parentId];
  }

  const res = await fetch("https://www.googleapis.com/drive/v3/files?fields=id,name,mimeType", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(metadata),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Drive API error creating folder: ${res.statusText} (${errText})`);
  }

  return await res.json();
}

