type AnyObject = {
  [key: string]: any;
};

export function removeEmpty(obj: AnyObject): AnyObject {
  // Create a new object to store the filtered key-value pairs
  const newObj: AnyObject = {};

  // Iterate over the keys of the original object
  for (const key in obj) {
    // Check if the value is not empty, null, or undefined
    if (obj[key] !== "" && obj[key] !== null && obj[key] !== undefined) {
      // Check if the value is an object itself (recursive case)
      if (typeof obj[key] === "object" && !Array.isArray(obj[key])) {
        // Recursively clean the nested object
        const cleanedNestedObj = removeEmpty(obj[key]);
        // Only add the nested object if it's not empty
        if (Object.keys(cleanedNestedObj).length > 0) {
          newObj[key] = cleanedNestedObj;
        }
      } else {
        // For non-object values, directly add to the new object
        newObj[key] = obj[key];
      }
    }
  }

  return newObj;
}

type TransformedData = {
  name: string;
  value: number;
};

export const transformBarData = (barData?: object): TransformedData[] | [] => {
  if (!barData) return [];
  return Object.entries(barData).map(([year, value]) => ({
    name: year,
    value: value,
  }));
};
