export const generatePublicImageUrl = (path: string) => {
  if (!path) return '';
  if (path.startsWith('http')) return path;

  return `${process.env.MINIO_URL}/${process.env.MINIO_BUCKET}/${path}`;
};
