const snakeToCamel = (str: string) => {
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
};

const convertToSnakeCase = (input: any): any => {
  if (Array.isArray(input)) {
    return input.map(convertToSnakeCase);
  }

  if (input !== null && typeof input === 'object') {
    return Object.entries(input).reduce(
      (acc, [key, value]) => {
        const camelKey = snakeToCamel(key);
        acc[camelKey] = convertToSnakeCase(value);
        return acc;
      },
      {} as Record<string, any>
    );
  }

  return input;
};

export default convertToSnakeCase;
