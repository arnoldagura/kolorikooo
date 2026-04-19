import * as ImageManipulator from "expo-image-manipulator";

export async function applyStyle(
  photoUri: string,
  styleId: string
): Promise<string> {
  // For now, apply simple manipulations per style
  // Can be replaced with ML-based transforms later
  switch (styleId) {
    case "comic":
      return applyComic(photoUri);
    case "ghibli":
      return applyGhibli(photoUri);
    case "coloring":
      return applyColoring(photoUri);
    default:
      return photoUri;
  }
}

async function applyComic(uri: string): Promise<string> {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 800 } }],
    { compress: 0.9, format: ImageManipulator.SaveFormat.JPEG }
  );
  return result.uri;
}

async function applyGhibli(uri: string): Promise<string> {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 800 } }],
    { compress: 0.9, format: ImageManipulator.SaveFormat.JPEG }
  );
  return result.uri;
}

async function applyColoring(uri: string): Promise<string> {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: 800 } }],
    { compress: 0.85, format: ImageManipulator.SaveFormat.JPEG }
  );
  return result.uri;
}
