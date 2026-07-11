type IFormFile =
  | File
  | {
      uri: string;
      name: string;
      type: string;
    };

export type { IFormFile };

export function isNativeFile(
  file: IFormFile,
): file is { uri: string; name: string; type: string } {
  return "uri" in file;
}
