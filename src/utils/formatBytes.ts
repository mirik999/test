const formatBytes = (bytes: number, decimals = 1) => {
  if (bytes === 0) return '0 B';

  const k = 1024;
  const sizes = ['b', 'kb', 'mb', 'gb', 'tb'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const dm = decimals < 0 ? 0 : decimals;

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

export default formatBytes;
